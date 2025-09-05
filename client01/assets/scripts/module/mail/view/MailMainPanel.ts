import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { MailModule } from "../MailModule";
import { EmailEventType } from "../types/EmailEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { MailProxy } from "../../../proxy/proxy/MailProxy";
import { ConstLO } from "../../../config/ConstLO";
import { EMailStatus_Mail_Enum, EMailType_Mail_Enum, EMailValueType_Mail_Enum, MailInfo_Mail_S2C } from "../../../proxy/proto/MailProto";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { ItemList } from "../../../extension/list/ItemList";
import { MailItem2 } from "../MailItem2";
import { TabBarComponent, ITabBarItemData } from "../../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { TabBarItemComponent } from "../../../component/ui/tabbar/TabBarItemComponent";

@RefClass
export class MailMainPanel extends BasePanel {
	private _lb_capacity: cc.RichText;
	private _btn_deleteAll: CommonButtonComponent;
	private _btn_getAll: CommonButtonComponent;
	private _list_item?: ScrollerListComponent<any>;
	private back_btn: CommonButtonComponent;
	private _mailItem: cc.Node;
	private _bottomTabbar: TabBarComponent;

	private list = new ItemList()
	private curSelectIndex: number = 0

	//红点提示
	private _red1: boolean = false
	private _red2: boolean = false


	public constructor() {
		super();
		this.skinName = `mail/prefabs/mailMainPanel`;
	}

	public init(root: cc.Node) {
		super.init(root);

		this._list_item = this.ResBase.getComponent("list_item", ScrollerListComponent);

		this._lb_capacity = this.ResBase.getComponent("lb_capacity", cc.RichText);
		this._btn_deleteAll = this.ResBase.getComponent("btn_deleteAll", CommonButtonComponent);
		this._btn_getAll = this.ResBase.getComponent("btn_getAll", CommonButtonComponent);
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this._mailItem = this.ResBase.getNode("mailItem");
		this._bottomTabbar = this.ResBase.getComponent("bottomTabbar", TabBarComponent);

		this.list.init(this._list_item.scrollerView, this._list_item.content, this._mailItem, MailItem2)
	}

	//在此处初始化界面数据
	public initRunData() {
		super.initRunData();
		this.curSelectIndex = 9999

		this.initTabbar()
	}


	private initTabbar() {
		let data: ITabBarItemData[] = [
			{
				text: "日常邮件",
				background: "friend/ui/renwu_btn1.png",
				backgroundSelected: "friend/ui/renwu_btn1_se.png",
				index: 0
			},

			{
				text: "奴役邮件",
				background: "friend/ui/renwu_btn1.png",
				backgroundSelected: "friend/ui/renwu_btn1_se.png",
				index: 1
			},

		];

		this._bottomTabbar.onItemSelectCallback = this.onTabbarTap.bind(this);
		this._bottomTabbar.setData(data);
		this._bottomTabbar.setIndex(0, this.onTabbarTap.bind(this));
	}


	private onTabbarTap(index: number) {
		if (index == this.curSelectIndex) {
			return;
		}

		this.curSelectIndex = index;
		this.updateViewByIndex()
	}

	//添加监听 在这里添加的监听需要在界面隐藏时候移除
	public addEvents() {
		MailModule.Ins.addListener(EmailEventType.UpdateEmailList, this.updateViewByIndex, this);

		this._btn_deleteAll.addListener(BtnEventType.OnTouchTap, this.onBtnDeleteAllTap, this);
		this._btn_getAll.addListener(BtnEventType.OnTouchTap, this.onBtnGetAllTap, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);

		this.list.onShow()
	}
	//移除监听 界面隐藏时就会调用
	public removeEvents() {
		MailModule.Ins.removeListener(EmailEventType.UpdateEmailList, this.updateViewByIndex, this);
		this._btn_deleteAll.removeListener(BtnEventType.OnTouchTap, this.onBtnDeleteAllTap, this);
		this._btn_getAll.removeListener(BtnEventType.OnTouchTap, this.onBtnGetAllTap, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.list.onHide()
		this.curSelectIndex = 9999
	}

	private onBtnDeleteAllTap() {
		if (this.curSelectIndex == 0) {
			MailProxy.Ins.DelMailRequest({ uuid: "" }, []);
		}
		else {
			MailProxy.Ins.DelMailRequest({ uuid: "FriendPet" }, []);
		}
	}


	private onBtnGetAllTap() {
		if (this.curSelectIndex == 0) {
			if (this._red1) {
				MailProxy.Ins.ReadMailRequest({ uuid: "" }, []);
			}
		}
		else {
			if (this._red2) {
				MailProxy.Ins.ReadMailRequest({ uuid: "FriendPet" }, []);
			}
		}
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	private updateViewByIndex() {
		let key = this.curSelectIndex == 1 ? true : false
		let unReadAndRewardList: MailInfo_Mail_S2C[] = [];
		let unReadAndUnRewardList: MailInfo_Mail_S2C[] = [];
		let readList: MailInfo_Mail_S2C[] = [];
		let list = MailModule.Ins.getMailList().getArray();

		// 区分已阅和未阅
		list.forEach((info: MailInfo_Mail_S2C) => {
			//key为真代表要仆从相关的
			if (key) {
				if (info.key != EMailType_Mail_Enum.EMailTypeFriendPet && info.key != EMailType_Mail_Enum.EMailTypeFriendPetAutoMerge) {
					return
				}
			}
			else {
				if (info.key == EMailType_Mail_Enum.EMailTypeFriendPet || info.key == EMailType_Mail_Enum.EMailTypeFriendPetAutoMerge) {
					return
				}
			}

			if (info.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
				let reward = JSON.parse(info.attachs);
				if (Array.isArray(reward)) {
					unReadAndRewardList.push(info);
				} else {
					unReadAndUnRewardList.push(info);
				}
			} else {
				readList.push(info);
			}


		});

		// 排序
		unReadAndRewardList.sort((m1: MailInfo_Mail_S2C, m2: MailInfo_Mail_S2C) => {
			return m2.sendTime - m1.sendTime;
		});
		unReadAndUnRewardList.sort((m1: MailInfo_Mail_S2C, m2: MailInfo_Mail_S2C) => {
			return m2.sendTime - m1.sendTime;
		});
		readList.sort((m1: MailInfo_Mail_S2C, m2: MailInfo_Mail_S2C) => {
			return m2.sendTime - m1.sendTime;
		});


		let c = unReadAndRewardList.concat(unReadAndUnRewardList.concat(readList));

		this.list.dataProvider = c
		let max = ConstLO.get("maxMailNum").constValue;
		this._lb_capacity.string = i18n`<color=#2a2a36><color=#277671>${c.length}/${max}</color>  邮箱可容纳<color=#277671>${max}</color>封邮件，注意查收</color>`;



		// 按钮显隐
		this._btn_getAll.getComponent(GrayEffect).enabled = false;

		if (unReadAndRewardList.length == 0 && unReadAndUnRewardList.length == 0) {
			this._btn_getAll.getComponent(GrayEffect).enabled = true;
		}

		this.updateRed()
	}


	private updateRed() {
		let list = MailModule.Ins.getMailList().getArray();

		this._red1 = false
		this._red2 = false

		for (let i = 0; i < list.length; i++) {
			if (this._red1 && this._red2) {
				break
			}
			let a = list[i];
			if (a.key == EMailType_Mail_Enum.EMailTypeFriendPet || a.key == EMailType_Mail_Enum.EMailTypeFriendPetAutoMerge) {
				if (this._red2) {
					continue
				}
				if (a.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
					this._red2 = true
				}
			}
			else {
				if (this._red1) {
					continue
				}
				if (a.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
					this._red1 = true
				}
			}
		}

		this._bottomTabbar.node.children.forEach((value, index) => {
			if (index == 0) {
				value.children[2].active = this._red1
			}
			else {
				value.children[2].active = this._red2
			}
		})
	}
}
