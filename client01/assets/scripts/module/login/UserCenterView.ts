import { AgentEventType } from "../../core/agent/AgentEventType";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameMgr } from "../../core/manager/GameMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { LoginView } from "./LoginView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { UserCenterViewAccountItem, UserCenterViewAccountItemData } from "./component/UserCenterViewAccountItem";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { SettingModule } from "../setting/SettingModule";
import { SettingModuleEventType } from "../setting/types/SettingModuleEventType";
import { GameButton } from "../../extension/game/GameButton";

@RefClass
export class UserCenterView extends BasePanel {
	private _lastLoginAccount: string = "";

	private _loginBtnNode!: cc.Node;
	private _accountEdt!: cc.EditBox;
	private _pwEdt!: cc.EditBox;

	private _list_account: ScrollerListComponent<UserCenterViewAccountItemData>;
	private _btn_history: CommonButtonComponent;
	private _img_cover: GameButton;

	public constructor() {
		super();
		this.skinName = `login/prefabs/view/login/userCenterView`;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._loginBtnNode = this.ResBase.getNode("login_btn");
		this._accountEdt = this.ResBase.getComponent("account_edt", cc.EditBox);
		this._pwEdt = this.ResBase.getComponent("pw_edt", cc.EditBox);

		this._list_account = this.ResBase.getComponent("list_account", ScrollerListComponent);
		this._list_account.setItemComponent(UserCenterViewAccountItem)

		this._btn_history = this.ResBase.getComponent("btn_history", CommonButtonComponent);
		this._img_cover = this.ResBase.getComponent("img_cover", GameButton);

	}

	public initRunData(args?: any): void {
		this._list_account.scrollerView.node.active = false
		this._img_cover.node.active = false
	}


	public updateView(args: any[]) {
		super.updateView(args);

		let account = AgentMgr.Ins.getLastLoginAccount();
		if (account) {
			this._accountEdt.string = account;
			this._pwEdt.string = account;
		} else {
			this._accountEdt.string = new Date().getTime().toString();
			this._pwEdt.string = this._accountEdt.string;
		}
	}

	/**
	 * @description: 注册失败
	 */
	private registerFailHandler(target: AgentMgr, args: any[]) {
		let errorMsg: string = args[0];
		PopMgr.Ins.show(i18n("注册失败:") + errorMsg);
	}

	/**
	 * @description: 注册成功
	 */
	private _registerSuccessHandler(target: AgentMgr, args: any[]) {
		PopMgr.Ins.show(i18n("注册成功"));
		//注册的时候把账号缓存了 直接重登
		GameMgr.Ins.restart();
	}

	/**
	 * @description: 登录成功
	 */
	private _loginSuccessHandler(target: AgentMgr, args: any[]) {
		this.close();

		if (UIMgr.Ins.isOpen(LoginView)) {
			// 处于登录界面，不restart
		} else {
			GameMgr.Ins.restart();
		}
	}

	/**
	 * @description: 登录失败
	 */
	private _loginFailHandler(target: AgentMgr, args: any[]) {
		if (this._lastLoginAccount === args[1]) {
			PopMgr.Ins.show(i18n("未知错误，登录失败"));
			return;
		}

		AgentMgr.Ins.register(args[1]);
	}

	protected addEvents() {
		AgentMgr.Ins.addListener(AgentEventType.RegisterFaild, this.registerFailHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.RegisterSuccess, this._registerSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginPhpFaild, this._loginFailHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.LoginPhpSuccess, this._loginSuccessHandler, this);
		AgentMgr.Ins.addListener(AgentEventType.WaitServerOpen, this.close, this);

		this._loginBtnNode.on(cc.Node.EventType.TOUCH_END, this._onClickLoginBtnHandler, this);

		this._btn_history.addListener(BtnEventType.OnTouchTap, this._onBtnHistoryTap, this)
		this._img_cover.addListener(BtnEventType.OnTouchTap, this._onBtnHistoryTap, this)

		SettingModule.Ins.addListener(SettingModuleEventType.RemoveAccountRecord, this._updateAccountList, this)
	}

	protected removeEvents() {
		AgentMgr.Ins.removeListener(AgentEventType.RegisterFaild, this.registerFailHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.RegisterSuccess, this._registerSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginPhpFaild, this._loginFailHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.LoginPhpSuccess, this._loginSuccessHandler, this);
		AgentMgr.Ins.removeListener(AgentEventType.WaitServerOpen, this.close, this);

		this._loginBtnNode.off(cc.Node.EventType.TOUCH_END, this._onClickLoginBtnHandler, this);

		this._btn_history.removeListener(BtnEventType.OnTouchTap, this._onBtnHistoryTap, this)
		this._img_cover.removeListener(BtnEventType.OnTouchTap, this._onBtnHistoryTap, this)

		SettingModule.Ins.removeListener(SettingModuleEventType.RemoveAccountRecord, this._updateAccountList, this)
	}

	/**
	 * 点击登陆
	 */
	private _onClickLoginBtnHandler() {
		if (this._accountEdt.string.length <= 0) {
			PopMgr.Ins.show(i18n("帐号不能为空"));
			return;
		}
		AgentMgr.Ins.login(this._accountEdt.string);
	}

	private _onBtnHistoryTap() {
		this._list_account.scrollerView.node.active = !this._list_account.scrollerView.node.active
		this._img_cover.node.active = this._list_account.scrollerView.node.active
		this._updateAccountList()
	}

	private _onSelectAccount(account: string) {
		this._accountEdt.string = account;
		this._onBtnHistoryTap()
	}

	private _updateAccountList() {
		if (this._list_account.scrollerView.node.active) {
			let store = SettingModule.Ins.userStore
			let datas: UserCenterViewAccountItemData[] = []
			store.forEach(e => {
				datas.push({
					account: e,
					onAccountSelected: this._onSelectAccount,
					thisObj: this,
				})
			})
			this._list_account.dataProvider = datas
		}
	}
}
