import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { MailModule } from "../MailModule";
import { MailItem } from "../MailItem";
import { EmailEventType } from "../types/EmailEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { MailProxy } from "../../../proxy/proxy/MailProxy";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { MailInfo_Mail_S2C, EMailStatus_Mail_Enum, EMailType_Mail_Enum } from "../../../proxy/proto/MailProto";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { MailLO } from "../../../config/MailLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MailPrivateSendPanel } from "./MailPrivateSendPanel";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { GameHttp } from "../../../core/http/GameHttp";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { HostType } from "../../../AgentConfig";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { PlayerModule } from "../../player/PlayerModule";
import { CHAT_JUBAO_TYPE } from "../../../core/constant/ClientEnum";
import { GameMgr } from "../../../core/manager/GameMgr";

@RefClass
export class MailDetailPanel extends BasePanel {
	private rt_content: cc.RichText;
	private lb_title: cc.Label;
	private lb_time: cc.RichText;
	private lb_date: cc.RichText;
	private accessory_lb: cc.Node;
	private list_item: ScrollerListComponent<IEntityData>;
	private ScrollListView: cc.Node;
	private btn_ope: CommonButtonComponent;
	private achieveImg: cc.Node;
	private back_btn: CommonButtonComponent;
	private _lb_theme: cc.Label;
	private _lb_tip: cc.Label;
	private _btn_reply: CommonButtonComponent;
	private _ScrollListView_content: cc.ScrollView;
	private _btn_jubao: CommonButtonComponent;

	private uuid = "";
	private data?: MailInfo_Mail_S2C;
	public constructor() {
		super();
		this.skinName = `mail/prefabs/mailDetailPanel`;
	}

	public init(root: cc.Node) {
		super.init(root);
		this.rt_content = this.ResBase.getComponent("rt_content", cc.RichText);
		this.lb_title = this.ResBase.getComponent("lb_title", cc.Label);
		this.lb_time = this.ResBase.getComponent("lb_time", cc.RichText);
		this.lb_date = this.ResBase.getComponent("lb_date", cc.RichText);
		this.accessory_lb = this.ResBase.getNode("accessory_lb");
		this.list_item = this.ResBase.getComponent("list_item", ScrollerListComponent);
		this.list_item.setItemComponent(BaseItem);
		this.list_item.item.getComponent(BaseItem).touchEnable = true;
		this.list_item.item.getComponent(BaseItem).actionType = EntityActionType.Detial;
		this.ScrollListView = this.ResBase.getNode("ScrollListView");
		this.btn_ope = this.ResBase.getComponent("btn_ope", CommonButtonComponent);
		this.achieveImg = this.ResBase.getNode("achieveImg");
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this._lb_theme = this.ResBase.getComponent("lb_theme", cc.Label);
		this._lb_tip = this.ResBase.getComponent("lb_tip", cc.Label);
		this._btn_reply = this.ResBase.getComponent("btn_reply", CommonButtonComponent);
		this._btn_jubao = this.ResBase.getComponent("btn_jubao", CommonButtonComponent);

		this._ScrollListView_content = this.ResBase.getComponent("ScrollListView_content", cc.ScrollView);
	}

	public initRunData(args?: any): void {
		super.initRunData(args);
		this._isClose = false;
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		this.close();
	}

	public updateView(params: { uuid: string }) {
		this.uuid = (params && params.uuid) || this.uuid;
		let mailList = MailModule.Ins.getMailList();
		mailList.forEach((e) => {
			if (e.uuid == this.uuid) {
				this.data = e;
			}
		});
		if (!this.data) return;

		this._lb_tip.string = i18n("亲爱的玩家：")
		this._lb_tip.node.active = this.data.key != EMailType_Mail_Enum.EMailTypePersonalMessage
		this.lb_title.node.active = this.data.key != EMailType_Mail_Enum.EMailTypePersonalMessage
		this._ScrollListView_content.node.y = this.data.key == EMailType_Mail_Enum.EMailTypePersonalMessage ? 293 : 256

		let mailItem = this.ResBase.getComponent("mailDetailPanel", MailItem) as MailItem;
		if (mailItem) {
			mailItem.data = this.data;
		}

		// 奖励
		this.btn_ope.node.active = false;
		this.ScrollListView.active = false;
		this.accessory_lb.active = false;
		this.achieveImg.active = false;
		let rewards = JSON.parse(this.data.attachs);
		if (rewards.length) {
			if (this.data?.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
				this.btn_ope.node.active = true;
			} else {
				this.achieveImg.active = true;
			}
			this.ScrollListView.active = true;
			this.accessory_lb.active = true;

			let dataList: IEntityData[] = [];
			rewards.forEach((e: any) => {
				dataList.push({
					type: e[0],
					code: e[1],
					num: e[2],
				});
			});
			this.list_item.dataProvider = dataList;
			this._ScrollListView_content.node.height = 210
			this._ScrollListView_content.node.children[0].getComponent(cc.Widget).updateAlignment()
		} else {
			this._ScrollListView_content.node.height = 440
			this._ScrollListView_content.node.children[0].getComponent(cc.Widget).updateAlignment()
		}

		// 剩余时间/发送日期
		let date = new Date(GameMgr.Ins.changeLocalTime(this.data.sendTime) * 1000);
		let serverTime = TimerManager.Ins.getServerTime();
		let endDt = this.data.expireTime || 0;
		if (endDt > serverTime) {
			this.lb_time.string = i18n`剩余${Math.floor((endDt - serverTime) / (3600 * 24))}天`;
		} else {
			this.lb_time.string = i18n("无限期");
		}
		this.lb_date.string = date.toLocaleDateString();

		// 标题
		let config = MailLO.get(this.data.key || 0);
		this.lb_title.string = i18n(this.data.theme) || (config && config.theme) || "";
		this._lb_theme.string = i18n(this.data.theme) || (config && config.theme) || "";
		// 内容
		let contentText = MailModule.Ins.getContentText(this.data.key || 0, this.data.propertys || "", this.data.content);
		this.rt_content.string = contentText;

		this._btn_reply.node.active = (this.data.key == EMailType_Mail_Enum.EMailTypePersonalMessage)
		this._btn_jubao.node.active = (this.data.key == EMailType_Mail_Enum.EMailTypePersonalMessage)
	}

	onBtnOpeTap() {
		if (this.data?.status == EMailStatus_Mail_Enum.EMailStatusUnread) MailProxy.Ins.ReadMailRequest({ uuid: this.data?.uuid }, []);
	}

	public addEvents() {
		this._btn_reply.addListener(BtnEventType.OnTouchTap, this._onBtnReplyTap, this)
		this._btn_jubao.addListener(BtnEventType.OnTouchTap, this._onJubao, this)
		MailModule.Ins.addListener(EmailEventType.ReadMailSuccess, this.close, this);
		this.btn_ope.addListener(BtnEventType.OnTouchTap, this.onBtnOpeTap, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	public removeEvents() {
		this._btn_reply.removeListener(BtnEventType.OnTouchTap, this._onBtnReplyTap, this)
		this._btn_jubao.removeListener(BtnEventType.OnTouchTap, this._onJubao, this)
		MailModule.Ins.removeListener(EmailEventType.ReadMailSuccess, this.close, this);
		this.btn_ope.removeListener(BtnEventType.OnTouchTap, this.onBtnOpeTap, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
	}

	private _isClose: boolean = false;

	protected onClose(): void {
		super.onClose();

		if (!this._isClose && this.data && this.data.attachs == "{}") {
			this._isClose = true;
			this.onBtnOpeTap();
		}
	}

	private _onBtnReplyTap() {
		let ext = JSON.parse(this.data.ext)
		let playerId = ext.fromPlayer
		if (!playerId) {
			PopMgr.Ins.show(i18n`旧版本邮件不支持直接回复`)
		} else {
			UIMgr.Ins.open(MailPrivateSendPanel, UILayerType.View, {
				playerId: playerId
			})
		}
	}

	private _onJubao(){

		if(!this.data || this.data.key != EMailType_Mail_Enum.EMailTypePersonalMessage){
			return 
		}
		
		let ext = JSON.parse(this.data.ext);
		let argsDic = new Dictionary<string, string>();
		argsDic.add("action", "set_reportMsgApi");
		argsDic.add("from_id", `${ext.fromPlayer}`);
		argsDic.add("from_name", `${ext.fromPlayerName || this.data.theme}`);
		argsDic.add("type", CHAT_JUBAO_TYPE.Mail);
		argsDic.add("from_content", `${this.data.content}`);
		argsDic.add("report_id", `${PlayerModule.Ins.playerInfo.playerId}`);
		argsDic.add("report_name", `${PlayerModule.Ins.playerInfo.name}`);
		GameHttp.get(HostType.GameCenter, argsDic, this._jubaoCallback.bind(this));
	}

	private _jubaoCallback(error, context, b){
		if(!error){
			MsgUtils.Ins.addMidMsg(i18n("举报成功"));
		}else{
			MsgUtils.Ins.addMidMsg(i18n("举报失败"));
		}
	}
}
