import { FriendCansLO } from "../../config/FriendCansLO";
import { HeroLO } from "../../config/HeroLO";
import { ItemLO } from "../../config/ItemLO";
import { MailLO } from "../../config/MailLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { EncodeUtils } from "../../core/utils/EncodeUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { LogMgr } from "../../extension/log/LogMgr";
import { BaseModule } from "../../extension/module/BaseModule";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EMailStatus_Mail_Enum, EMailType_Mail_Enum, EMailValueType_Mail_Enum, MailInfo_Mail_S2C } from "../../proxy/proto/MailProto";
import { MailProxy } from "../../proxy/proxy/MailProxy";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { EmailEventType } from "./types/EmailEventType";

@MVCRegister
@RefClass
export class MailModule extends BaseModule<EmailEventType> {


	private static _ins: MailModule;
	public static get Ins(): MailModule {
		if (!this._ins) {
			this._ins = new MailModule();
		}
		return this._ins;
	}

	private m_MailList: List<MailInfo_Mail_S2C> = new List();
	private _blackList: List<number> = undefined

	onLoad(): void {
	}

	public onEnterGame() {
		MailProxy.Ins.GetMailListRequest([]);

		NoticeMgr.Ins.registerCB(NoticeType.MailMain, MailModule.Ins._checkMailTaskRp, MailModule.Ins);

		HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onHangUpInfoUpdate, this)
	}
	onExitGame() {
		this.m_MailList.clear();

		if (this._blackList) {
			this._blackList.clear();
		}
		this._blackList = undefined

		HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._onHangUpInfoUpdate, this)
		NoticeMgr.Ins.removeCB(NoticeType.MailMain);
	}

	onUpdateData(): void {
		// MailProxy.Ins.GetMailListRequest([]);
		//这玩意跨天不会变
		// MailProxy.Ins.GetMailBlackListRequest([]);
	}

	private _onHangUpInfoUpdate() {
		if (!this._blackList) {
			this._blackList = new List()
			if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.PersonalMail, false).allow) {
				MailProxy.Ins.GetMailBlackListRequest([]);
			}
		}
	}

	public loadCacheData() { }

	public saveCacheData() {
		// UserCacheMgr.Ins.saveData(this.moduleName, this.m_ModuleVo)
	}

	public setMailList(mailList: List<MailInfo_Mail_S2C>) {
		if (!mailList) return;
		this.m_MailList = mailList;
		NoticeMgr.Ins.updateNotice(NoticeType.MailMain);
		this.dispatchEvent(EmailEventType.UpdateEmailList);
	}

	public updateMailList(mailList: List<MailInfo_Mail_S2C>) {
		if (!mailList) return;
		mailList.forEach((item) => {
			let index = this.m_MailList.getIndexByFunc((e) => {
				return e.uuid == item.uuid;
			});

			if (index >= 0) {
				this.m_MailList.set(index, item);
			} else {
				this.m_MailList.push(item);
			}
		});

		NoticeMgr.Ins.updateNotice(NoticeType.MailMain);
		this.dispatchEvent(EmailEventType.UpdateEmailList);
	}

	public getMailList() {
		return this.m_MailList;
	}

	public AddEmail(newEmail: MailInfo_Mail_S2C) {
		if (!newEmail) return;
		this.m_MailList.add(newEmail);
		NoticeMgr.Ins.updateNotice(NoticeType.MailMain);
		this.dispatchEvent(EmailEventType.UpdateEmailList);
	}

	public trimLeadingSpaces(str: string, count: number = 1): string {
		let spacesToRemove = Math.max(0, count);
		let result = str;
	
		while (spacesToRemove > 0 && result.startsWith(' ')) {
			result = result.substring(1);
			spacesToRemove--;
		}
	
		return result;
	}
	/**
	 * 获取邮件文本内容
	 */
	public getContentText(key: number, propertys: string, replaceContent: string) {
		let config = MailLO.store.getValue(key);
		if (!config) {
			LogMgr.logError("未找到 key=" + key + " 邮件配置");
			return "";
		}
		if (!propertys) {
			LogMgr.logError("propertys解析错误： " + propertys);
			return "";
		}

		let contentTbl = [];
		try {
			//人工配置  容易报错
			if (config.key == EMailType_Mail_Enum.EMailTypeReward || config.key == EMailType_Mail_Enum.EMailTypeSystem
				|| config.key == EMailType_Mail_Enum.EMailTypePersonalMessage) {
				contentTbl = JSON.parse(EncodeUtils.decodePhpDatabaseEncode(EncodeUtils.decodeWebStr(replaceContent)));
			} else {
				contentTbl = JSON.parse(config.content);
			}
		} catch (e) {
			contentTbl.push({ text: config.content });
		}
		let propertysTbl = JSON.parse(propertys);

		let keyN = 0;
		let ret = [];
		for (let value of contentTbl) {
			ret.push({ text: i18n(value) });
			if (propertysTbl[keyN]) {
				let mailValueType = propertysTbl[keyN][0];
				if (EMailValueType_Mail_Enum.EMailValueTypeText == mailValueType) {
					ret.push({ text: " " + propertysTbl[keyN][1] });
				} else if (EMailValueType_Mail_Enum.EMailValueTypeCode == mailValueType) {
					let rewardTbl = propertysTbl[keyN][1];
					for (let reward of rewardTbl) {
						let configReward = GeneralConfig.getEntityConfigByCode(reward[0], reward[1]);
						let color = GeneralConfig.getColorByColor(configReward.color);
						ret.push({ text: " " + configReward.name, color: color });
						ret.push({ text: " x" + reward[2] });
					}
				} else if (EMailValueType_Mail_Enum.EMailValueTypeCommon == mailValueType) {
					let name = propertysTbl[keyN][1][0]
					let id = propertysTbl[keyN][1][1]
					let type = propertysTbl[keyN][1][2]
					switch (type) {
						case EEntityType_Common_Enum.EEntityTypePlayer:
							ret.push({ text: " " + name });
							break
						case EEntityType_Common_Enum.EEntityTypeCan: {
							let config = FriendCansLO.get(id)
							ret.push({ text: " " + (config?.name || "") });
							break
						}
						case EEntityType_Common_Enum.EEntityTypeHero: {
							let heroName = HeroModule.Ins.getHeroNameFromCode(id) || ""
							ret.push({ text: " " + heroName });
							break
						}
						case EEntityType_Common_Enum.EEntityTypeItem:
							let config = ItemLO.get(id)
							ret.push({ text: " " + (config?.name || "") });
							break
					}
				} else {
					//TODO
				}
			}
			keyN++;
		}

		let textFlow = "";
		ret.forEach((e) => {
			if (e.color) {
				textFlow += `<color=${e.color}>${e.text}</color>`;
			} else {
				textFlow += e.text;
			}
		});
		textFlow = this.trimLeadingSpaces(textFlow, 4);
		return textFlow;
	}

	/**
	 * 领取邮件后
	 * @param mailList 领取的邮件(一键领取是可多个邮件)
	 */
	public readMailSuccess(mailList: List<MailInfo_Mail_S2C>) {
		if (!mailList) return;
		this.updateMailList(mailList);
		this.dispatchEvent(EmailEventType.ReadMailSuccess);
	}

	/**
	 * 删除邮件成功
	 * @param theDeletedUuidsOfEmail 所删除的邮件的uuid(一键删除时可多个uuid)
	 */
	public delEmailSuccess(theDeletedUuidsOfEmail: List<string>) {
		if (!theDeletedUuidsOfEmail) return;
		for (let i = 0, len = theDeletedUuidsOfEmail.length; i < len; i++) {
			for (let j = 0, len = this.m_MailList.length; j < len; j++) {
				if (theDeletedUuidsOfEmail.get(i) === this.m_MailList.get(j).uuid) {
					this.m_MailList.removeAt(j);
					break;
				}
			}
		}
		NoticeMgr.Ins.updateNotice(NoticeType.MailMain);
		this.dispatchEvent(EmailEventType.DelMailSuccess);
		this.dispatchEvent(EmailEventType.UpdateEmailList);
	}

	public isInBlackList(playerId: number) {
		return this._blackList.indexOf(playerId) >= 0
	}

	public updateBlackList(list: List<number>) {
		if (list) {
			this._blackList = list
		} else {
			this._blackList.clear()
		}
		this.dispatchEvent(EmailEventType.BlackListUpdate)
	}


	/////////////////////////红点检测////////////////////////////////
	private _checkMailTaskRp(): boolean {
		if (!this.m_MailList?.length) {
			return false;
		}

		let res = false;
		for (let i = 0, len = this.m_MailList.length; i < len; i++) {
			let mailInfo = this.m_MailList.get(i);
			if (mailInfo.status == EMailStatus_Mail_Enum.EMailStatusUnread) {
				res = true;
				break;
			}
		}

		return res;
	}
}
