/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-02-03 15:10:37
 * @LastEditors: yf
 * @LastEditTime: 2023-07-11 14:24:32
 */
import { ListView } from "../../component/ui/list/ListView";
import { MailLO } from "../../config/MailLO";
import { GameMgr } from "../../core/manager/GameMgr";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSprite } from "../../extension/game/GameSprite";
import { BaseItemRender } from "../../extension/list/BaseItemRender";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EMailStatus_Mail_Enum, MailInfo_Mail_S2C } from "../../proxy/proto/MailProto";
import { MailProxy } from "../../proxy/proxy/MailProxy";
import { IEntityData } from "../common/entites/base/IEntityData";
import { MailItem } from "./MailItem";
import { MailModule } from "./MailModule";
import { MailDetailPanel } from "./view/MailDetailPanel";

const { ccclass } = cc._decorator;

@ccclass
export class MailItem2 extends BaseItemRender<MailInfo_Mail_S2C> {
	private _img_bg: GameSprite;
	private _icon: GameSprite;
	private _lb_title: GameLabel;
	private _lb_status: GameLabel;
	private _lb_time: GameLabel;
	private _lb_content: GameRichText;
	private _reward_gp: ListView;


	init(root: cc.Node) {
		super.init(root)
		this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
		this._icon = this.ResBase.getComponent("icon", GameSprite);
		this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
		this._lb_status = this.ResBase.getComponent("lb_status", GameLabel);
		this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
		this._lb_content = this.ResBase.getComponent("lb_content", GameRichText);
		this._reward_gp = this.ResBase.getComponent("reward_gp", ListView);
	}

	public onDataChanged() {
		super.onDataChanged();

		this._lb_time.string = this.lb_time().string
		this._lb_title.string = this.lb_title().string
		let stateInfo = this.update_status_lb()
		this._lb_status.string = stateInfo.string
		this._lb_status.node.color = stateInfo.color
		// this._img_bg.node.color = stateInfo.itemBgColor
		this._lb_content.string = this.lb_content().string
		this._icon.source = this.img_iocn().source
		this._reward_gp.dataProvider = this.gp_rewards().dataProvider

		this.root.getComponent(MailItem).data = this.data

	}

	lb_time() {
		if (!this.data) return { string: "" };
		let serverTime = Math.floor(new Date().getTime() / 1000);
		let endDt = this.data.expireTime || 0;
		let ret = "";
		if (endDt > serverTime) ret = i18n`剩余${Math.floor((endDt - serverTime) / (3600 * 24))}天`;
		else ret = i18n("无限期");

		return {
			string: ret,
		};
	}

	lb_time2() {
		let date = new Date(GameMgr.Ins.changeLocalTime(this.data.sendTime) * 1000);
		let month = date.getMonth() + 1;
		let mStr: string;
		let day = date.getDate();
		let dayStr: string;
		if (month < 10) {
			mStr = "0" + month;
		} else {
			mStr = "" + month;
		}
		if (day < 10) {
			dayStr = "0" + day;
		} else {
			dayStr = "" + day;
		}

		let sendTimeText = i18n`${mStr}月${dayStr}日`;
		let leftTime = this.data.expireTime - TimerManager.Ins.getServerTime();
		let leftTimeText = i18n("已过期");
		if (leftTime > 0) {
			leftTimeText = i18n`剩余${Math.floor(leftTime / (3600 * 24))}天`;
		}

		return { string: i18n`系统管理员\n${sendTimeText}  <color=#557753>${leftTimeText}</color>` };
	}

	lb_title(all = 1) {
		if (!this.data) return {};
		let config = MailLO.get(this.data.key || 0);
		if (!config) return {};
		let date = new Date((GameMgr.Ins.changeLocalTime(this.data.sendTime) || 0) * 1000);
		let sendTimeText = i18n`${date.getMonth() + 1}月${date.getDate()}日`;
		if (all == 1) {
			return { string: `${sendTimeText}  ${i18n(this.data.theme) || (config && config.theme) || ""}` };
		} else {
			return { string: `${i18n(this.data.theme) || (config && config.theme) || ""}` };
		}
	}

	update_status_lb() {
		if (!this.data) return;
		let ret = {
			itemBgColor: ColorUtils.hexToCCColor(0xffffff),
			color: ColorUtils.hexToCCColor(0x816338),
			string: "",
		};

		if (this.data.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
			//ret.itemBgColor = ColorUtils.hexToCCColor(0xffffff);
			ret.color = ColorUtils.hexToCCColor(0x9a2400);
			ret.string = i18n("邮件未读");
			this._img_bg.source = "mail/ui/yj_img_zhongjiandi.png"
		} else {
			//ret.itemBgColor = ColorUtils.hexToCCColor(0xe8e6e6);
			ret.color = ColorUtils.hexToCCColor(0x81ff7b);
			ret.string = i18n("邮件已读");
			this._img_bg.source = "mail/ui/yj_img_zhongjiandi2.png"
		}
		return ret;
	}

	lb_content(all = 0) {
		let ret = {
			string: "",
			active: false,
		};
		if (!this.data) return ret;

		let rewards = JSON.parse(this.data.attachs);
		if (rewards.length) {
			return { string: "", active: false };
		}

		let contentText = MailModule.Ins.getContentText(this.data.key || 0, this.data.propertys || "", this.data.content);
		if (all > 0) {
			contentText = contentText;
		} else {
			let reg = new RegExp("<color=.*?>|</color>", "g");
			contentText = contentText.replace(reg, "");
			// if (contentText.length > 30) {
			// 	contentText = contentText.substring(0, 30) + "...";
			// }
		}
		ret.string = contentText.trim();
		ret.active = true;
		return ret;
	}

	img_iocn() {
		if (!this.data) return
		if (this.data.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
			return {
				source: "mail/ui/yj_img_xinfeng2"
			}
		} else {
			return {
				source: "mail/ui/yj_img_xinfeng"
			}
		}
	}

	gp_rewards() {
		if (!this.data) {
			return { active: false };
		}

		let rewards = JSON.parse(this.data.attachs);
		if (!rewards.length) {
			return { dataProvider: [], active: false };
		}

		let dataList: IEntityData[] = [];
		if (this.data.attachs) {
			let attachs = JSON.parse(this.data.attachs);
			if (attachs)
				attachs.forEach((e: any) => {
					dataList.push({
						type: e[0],
						code: e[1],
						num: e[2],
					});
				});
		}
		return { dataProvider: dataList, active: true };
	}

	openDetailPanel() {
		UIMgr.Ins.open(MailDetailPanel, UILayerType.View, { uuid: this.data?.uuid });
	}

	sendReadRequest() {
		if (this.data?.status == EMailStatus_Mail_Enum.EMailStatusUnread) MailProxy.Ins.ReadMailRequest({ uuid: this.data?.uuid }, []);
	}
}
