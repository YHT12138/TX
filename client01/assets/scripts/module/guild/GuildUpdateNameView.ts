import { ConstLO } from "../../config/ConstLO";
import { GuildRandomNameLO } from "../../config/GuildRandomNameLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { ChangeName_Guild_C2S } from "../../proxy/proto/GuildProto";
import { GuildProxy } from "../../proxy/proxy/GuildProxy";
import { ChatModule } from "../chat/ChatModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { PlayerModule } from "../player/PlayerModule";
import { GuildBasePanel } from "./GuildBasePanel";
import { GuildModule } from "./GuildModule";
import { GuildModuleEventType } from "./types/GuildModuleEventType";

@RefClass
export class GuildUpdateNameView extends GuildBasePanel {
	private _nameEdt: cc.EditBox;
	private _confirmBtn: CommonButtonComponent;
	private _btn_close: CommonButtonComponent;
	private _costIcon: GameSprite;
	private _costLb: cc.Label;
	private _random_name_btn: CommonButtonComponent;

	// 蝶屋名前缀库
	private _guildAdjective: List<string> = new List<string>();
	// 蝶屋名后缀库
	private _guildNoun: List<string> = new List<string>();

	private _module: GuildModule = GuildModule.Ins;

	constructor() {
		super();
		this.skinName = "guild/prefabs/view/guildUpdateNameView";
	}

	public init(root: cc.Node) {
		super.init(root);
		this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
		this._nameEdt = this.ResBase.getComponent("nameEdt", cc.EditBox);
		this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
		this._costIcon = this.ResBase.getComponent("costIcon", GameSprite);
		this._costLb = this.ResBase.getComponent("costLb", cc.Label);
		this._random_name_btn = this.ResBase.getComponent("random_name_btn", CommonButtonComponent);
	}

	public initRunData() {
		super.initRunData();
		// 预处理蝶屋名称字库
		GuildRandomNameLO.store.getValues().forEach((cfg: GuildRandomNameLO) => {
			if (null != cfg.adjective && "" != cfg.adjective) {
				this._guildAdjective.add(cfg.adjective);
			}
			if (null != cfg.noun && "" != cfg.noun) {
				this._guildNoun.add(cfg.noun);
			}
		});
	}

	protected addEvents() {
		super.addEvents();
		this._btn_close.addListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.addListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._random_name_btn.addListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);

		this._module.addListener(GuildModuleEventType.ChangeNameRResponse, this._onChangeNameRResponseHandle, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this._btn_close.removeListener(BtnEventType.OnTouchEnd, this._onCloseBtnTouchEndHandle, this);
		this._confirmBtn.removeListener(BtnEventType.OnTouchEnd, this._onConfirmBtnTouchEndHandle, this);
		this._random_name_btn.removeListener(BtnEventType.OnTouchEnd, this._onRandomNameBtnTouchEndHandle, this);

		this._module.removeListener(GuildModuleEventType.ChangeNameRResponse, this._onChangeNameRResponseHandle, this);
	}

	/**关闭界面 */
	private _onCloseBtnTouchEndHandle() {
		this.close();
	}

	private _onConfirmBtnTouchEndHandle() {
		if (!EntityDataLoader.Ins.checkEnough(this._costInfo, false)) {
			PopMgr.Ins.show(i18n("材料不足"));
			return;
		}

		if ("" == this._nameEdt.string) {
			PopMgr.Ins.show(i18n("请输入蝶屋名称"));
			return;
		}

		// 设置名字
		let c2s: ChangeName_Guild_C2S = new ChangeName_Guild_C2S();
		c2s.name = this._nameEdt.string;

		PlayerModule.Ins.checkTextVaild(c2s.name, () => {
			if (SDKMgr.Ins.getPerformConfig(PerformType.ChatDetect, false)) {
				ChatModule.Ins.sensitiveCheck(c2s.name, this._checkComplete.bind(this), [c2s]);
			} else {
				GuildProxy.Ins.ChangeNameRequest(c2s, []);
			}
		}, PerformType.CheckTextValid)
	}

	/**
	 * 敏感词检测回调
	 * @param err
	 * @param context
	 * @param args
	 * @returns
	 */
	private _checkComplete(err: Error, context: string, args?: [ChangeName_Guild_C2S]) {
		if (err) {
			PopMgr.Ins.show(i18n("请求失败，请重试"));
			return;
		}

		let info: { code: number; msg: string; data: { content: string; evil_type: number; app_ext: string } } = JSON.parse(context);
		if (info?.code == 200 && info?.data?.evil_type == 100) {
			let c2s: ChangeName_Guild_C2S = args[0];
			GuildProxy.Ins.ChangeNameRequest(c2s, []);
		} else {
			PopMgr.Ins.show(i18n("存在敏感词汇，修改失败"));
		}
	}

	/**随机名字 */
	private _onRandomNameBtnTouchEndHandle() {
		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;
	}

	/**
	 * 设置名字回调
	 */
	private _onChangeNameRResponseHandle() {
		PopMgr.Ins.show(i18n`修改成功`);
		this.close();
	}

	private _costInfo: any;

	public updateView(args?: any) {
		super.updateView(args);
		this._nameEdt.string = "";

		let costConf = JSON.parse(ConstLO.get("ModiyGuildNameCosts").constValue);
		this._costInfo = costConf[0];
		let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._costInfo[0][0], this._costInfo[0][1]);
		if (!EntityDataLoader.Ins.checkEnough(this._costInfo, false)) {
			this._costInfo = costConf[1];
			loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._costInfo[0][0], this._costInfo[0][1]);
		}

		this._costIcon.source = loader.icon;
		this._costLb.string = this._costInfo[0][2];

		this._nameEdt.string = `${this._guildAdjective.getRandom()}${this._guildNoun.getRandom()}`;
	}
}
