/*
 * @Author: yg
 * @Date: 2022/08/10
 * @Description: 仆从相关工具
 */

import { FriendPetInteractLO } from "../../../config/FriendPetInteractLO";
import { FriendPetMailLO } from "../../../config/FriendPetMailLO";
import { FriendPetRecordLO } from "../../../config/FriendPetRecordLO";
import { UnlockLO } from "../../../config/UnlockLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { MODULE_Common_Enum, UnlockType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { MailEntityInfo_FriendPet_S2C, PetMailInfo_FriendPet_S2C, PetReocrd_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum, FriendPetMailType_Friend_Enum, FriendPetRecordType_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { PlayerModule } from "../../player/PlayerModule";
import { HelpNameDecorateType, LootNameDecorateType, MasterNameDecorateType, PetNameDecorateType, RecordWatchIdentity } from "../types/FriendPetEnum";

export class FriendPetUtil {
    /**互动记录文本缓存 type: 互动类型, id: 对应文本id, identity: 查看互动玩家身份 */
    private static recordTipsMap: { [type: number]: { [id: number]: { [identity: number]: string } } } = {};
    /**邮件文本缓存 type: 互动类型, ret: 战斗结果, identity: 查看互动玩家身份 */
    private static mailTipsMap: { [type: number]: { [ret: number]: { [identity: number]: { title: string, desc: string } } } } = {};
    /**邮件配置缓存 type: 互动类型, [失败，胜利] */
    private static mailCfgMap: { [type: number]: FriendPetMailLO[] } = {};

    /**获取查看记录相关信息 */
    public static getRecordIdentity(recordInfo: PetReocrd_FriendPet_S2C): RecordWatchIdentity {
        let myId = PlayerModule.Ins.playerInfo.playerId;
        if (recordInfo.master && recordInfo.master.playerId == myId) return RecordWatchIdentity.Master;
        if (recordInfo.pet && recordInfo.pet.playerId == myId) return RecordWatchIdentity.Pet;
        if (recordInfo.other && recordInfo.other.playerId == myId) return RecordWatchIdentity.Other;
    }

    /**获取记录可点击文本 */
    public static getRecordClickTxt(info: PetReocrd_FriendPet_S2C): string {
        if (info.result == EBattleResult_Battle_Enum.EBattleResultWin) {
            let identity = this.getRecordIdentity(info);
            if (identity == RecordWatchIdentity.Master) {
                switch (info.type) {
                    case FriendPetRecordType_Friend_Enum.CatchPet1:
                    case FriendPetRecordType_Friend_Enum.CatchPet2:
                    case FriendPetRecordType_Friend_Enum.Rebel:
                        return i18n('再次抓捕>>');
                    case FriendPetRecordType_Friend_Enum.AskHelp:
                        return i18n('立即复仇>>');
                }
            }
        }
        return '';
    }

    /**获取记录文本 */
    public static getRecordTxt(type: FriendPetRecordType_Friend_Enum, id: number, watchIdentity: RecordWatchIdentity): string {
        if (!this.recordTipsMap[type]) this.recordTipsMap[type] = {};
        if (!this.recordTipsMap[type][id]) {
            this.recordTipsMap[type][id] = {};
            if (type == FriendPetRecordType_Friend_Enum.Interact) {
                let cfg = FriendPetInteractLO.get(id);
                let prefix = `<color=#9d4526>[${cfg.name}]</c>`;
                this.recordTipsMap[type][id][RecordWatchIdentity.Master] = prefix + cfg.desc1;
                this.recordTipsMap[type][id][RecordWatchIdentity.Pet] = prefix + cfg.desc2;
                this.recordTipsMap[type][id][RecordWatchIdentity.Other] = '';
            } else {
                for (let i = 0; i < FriendPetRecordLO.store.length; ++i) {
                    let cfg = FriendPetRecordLO.store.getValueByIndex(i);
                    if (cfg.type == type) {
                        let match = false;
                        // id代表胜利失败
                        if (cfg.result == 1 && id == EBattleResult_Battle_Enum.EBattleResultWin) match = true;
                        if (cfg.result == 0 && id == EBattleResult_Battle_Enum.EBattleResultLose) match = true;
                        if (match) {
                            this.recordTipsMap[type][id][RecordWatchIdentity.Master] = cfg.desc1;
                            this.recordTipsMap[type][id][RecordWatchIdentity.Pet] = cfg.desc2;
                            this.recordTipsMap[type][id][RecordWatchIdentity.Other] = cfg.desc3;
                            break;
                        }
                    }
                }
            }
        }
        return this.recordTipsMap[type][id][watchIdentity];
    }

    /**获取邮件配置 */
    public static getMailCfg(type: FriendPetMailType_Friend_Enum, ret: EBattleResult_Battle_Enum): FriendPetMailLO | undefined {
        if (Object.keys(this.mailCfgMap).length == 0) {
            FriendPetMailLO.store.foreach((index, cfg) => {
                if (!this.mailCfgMap[cfg.type]) this.mailCfgMap[cfg.type] = [];
                this.mailCfgMap[cfg.type][cfg.result ? 1 : 0] = cfg;
            })
        }
        return this.mailCfgMap[type]?.[ret == EBattleResult_Battle_Enum.EBattleResultLose ? 0 : 1];
    }

    /**获取查看记录相关信息 */
    public static getMailIdentity(mailInfo: PetMailInfo_FriendPet_S2C): RecordWatchIdentity {
        let myId = PlayerModule.Ins.playerInfo.playerId;
        if (mailInfo.master && mailInfo.master.playerId == myId) return RecordWatchIdentity.Master;
        if (mailInfo.pet && mailInfo.pet.playerId == myId) return RecordWatchIdentity.Pet;
        if (mailInfo.otherMaster && mailInfo.otherMaster.playerId == myId) return RecordWatchIdentity.Other;
    }

    /**获取邮件文本 */
    public static getMailTxt(type: FriendPetMailType_Friend_Enum, ret: EBattleResult_Battle_Enum, watchIdentity: RecordWatchIdentity) {
        if (!this.mailTipsMap[type]) this.mailTipsMap[type] = {};
        if (!this.mailTipsMap[type][ret]) {
            this.mailTipsMap[type][ret] = {};
            let cfg = this.getMailCfg(type, ret);
            this.mailTipsMap[type][ret][RecordWatchIdentity.Master] = { title: cfg?.title ?? '未知标题', desc: cfg?.desc1 ?? '' };
            this.mailTipsMap[type][ret][RecordWatchIdentity.Pet] = { title: cfg?.title ?? '未知标题', desc: cfg?.desc2 ?? '' };
            this.mailTipsMap[type][ret][RecordWatchIdentity.Other] = { title: cfg?.title ?? '未知标题', desc: cfg?.desc3 ?? '' };
        }
        return this.mailTipsMap[type][ret][watchIdentity];
    }

    /**获取邮件详情页面要展示的英雄类型 */
    public static getMailShowPlayerType(mailInfo: PetMailInfo_FriendPet_S2C): number {
        let cfg = this.getMailCfg(mailInfo.type, mailInfo?.result ?? EBattleResult_Battle_Enum.EBattleResultWin);
        if (cfg) {
            let identity = FriendPetUtil.getMailIdentity(mailInfo);
            switch (identity) {
                case RecordWatchIdentity.Master:
                    return cfg.array1;
                case RecordWatchIdentity.Pet:
                    return cfg.array2;
                case RecordWatchIdentity.Other:
                    return cfg.array3;
            }
        }
        return 0;
    }

    /**获取邮件详情要显示的英雄信息 */
    public static getMailShowPlayerInfo(mailInfo: PetMailInfo_FriendPet_S2C, type: number): MailEntityInfo_FriendPet_S2C | undefined {
        if (mailInfo && type) {
            switch (type) {
                case MasterNameDecorateType:
                    return mailInfo.master;
                case PetNameDecorateType:
                    return mailInfo.pet;
                case LootNameDecorateType:
                case HelpNameDecorateType:
                    return mailInfo.otherMaster;
            }
        }
        return undefined;
    }

    /**
     * 记录文本替换
     * @param tips 全部文本
     * @param spaceNum 空格个数
     * @param petName 仆从名字
     * @param masterName 主人名字
     * @param otherName 第三方名字
     * @param nameColor 名字文本颜色
     * @param txtColor 整体文本颜色
     * @param outLineColor 描边颜色
     * @param outLineWidth 描边宽度
     * @param clickTxt 点击文本
     * @param clickTxtColor 点击文本颜色
     * @param clickFuncName 点击响应函数
     * @param clickFuncParam 点击响应函数参数
     * @returns 替换后的富文本内容
     */
    public static decorateTips(tips: string, spaceNum = 0, petName = '', masterName = '', otherName = '', nameColor = '83d5a2', txtColor?: string, outLineColor?: string, outLineWidth?: number, clickTxt?: string, clickTxtColor?: string, clickFuncName?: string, clickFuncParam?: any): string {
        let result = tips.replace(/{.}/g, (subStr, ...args) => {
            let type = +subStr[1];
            let name = '';
            if (type == MasterNameDecorateType) {
                name = masterName;
            } else if (type == PetNameDecorateType) {
                name = petName;
            } else if (type == LootNameDecorateType) {
                name = otherName;
            } else if (type == HelpNameDecorateType) {
                name = otherName;
            }
            return this.addColor(name, nameColor);
        });
        if (spaceNum) {
            for (let i = 0; i < spaceNum; ++i) {
                result = ' ' + result;
            }
        }
        if (txtColor) {
            result = this.addColor(result, txtColor);
        }
        if (outLineColor) {
            result = this.addOutline(result, outLineColor, outLineWidth);
        }
        if (clickFuncName && clickTxt) {
            let clickTips = clickTxt;
            if (clickTxtColor) clickTips = this.addColor(clickTips, clickTxtColor);
            clickTips = `<on click='${clickFuncName}'${clickFuncParam ? ` param='${JSON.stringify(clickFuncParam)}'` : ''}>` + clickTips + '</on>';
            result += `<u>${clickTips}</u>`;
        }
        return result;
    }

    /**添加颜色标签 */
    public static addColor(tips: string, color: string): string {
        if (color) {
            return `<color=#${color}>` + tips + '</c>';
        } else {
            return tips;
        }
    }

    /**添加描边标签 */
    public static addOutline(tips: string, color: string, width?: number): string {
        return `<outline color=#${color}${width ? ` width=${width}` : ''}>` + tips + '</outline>';
    }

    /**清理缓存 */
    public static clearCache(): void {
        this.recordTipsMap = {};
        this.mailTipsMap = {};
        this.mailCfgMap = {};
    }

    /**判断玩家是否开启仆从功能 */
    public static isFriendPetOpen(player: PublicPlayerInfo_PlayerInfo_S2C): boolean {
        let riskLayer = player?.baseInfo?.riskLayer ?? 0;
        if (riskLayer) {
            let unlockCfg = UnlockLO.get(MODULE_Common_Enum.FriendPet);
            if (unlockCfg) {
                let condition = JSON.parse(unlockCfg.condition);
                if (condition && condition[0] == UnlockType_Common_Enum.HangUpSection && riskLayer > condition[1]) {
                    return true;
                }
            } else {
                return true;
            }
        }
        return false;
    }

    /**获取身份 */
    public static getIdentity(master: BaseInfo_GameDef_S2C, petNum: number): FriendPetIdentity_Friend_Enum {
        if (master) {
            return FriendPetIdentity_Friend_Enum.Pet;
        } else if (petNum > 0) {
            return FriendPetIdentity_Friend_Enum.Master;
        } else {
            return FriendPetIdentity_Friend_Enum.Tourist;
        }
    }

    /**富文本换行 */
    public static richTxtChangeLine(txt: string, changeLineNum: number): string {
        let result: string = '';
        let curNum = 0;
        let isTag = false;
        for (let i = 0; i < txt.length; ++i) {
            let add = true;
            let char = txt[i];
            if (char == '<') {
                isTag = true;
                add = false;
            } else if (char == '>') {
                isTag = false;
                add = false;
            }
            if (add && !isTag) {
                curNum += this._getRichTxtWeight(char);
                if (Math.ceil(curNum) >= changeLineNum) {
                    char += '\n';
                    curNum = 0;
                }
            }
            result += char;
        }
        // 去掉最后一个文本后的换行符
        let endChar = result[result.length - 1];
        if (endChar == '\n') {
            result = result.slice(0, result.length - 1);
        } else if (endChar == '>') {
            isTag = true;
            for (let i = result.length - 2; i >= 0; --i) {
                let char = result[i];
                if (char == '>') {
                    isTag = true;
                }
                if (!isTag) {
                    if (char == '\n') {
                        result = result.slice(0, i) + result.slice(i + 1, result.length);
                    }
                    break;
                }
                if (char == '<') {
                    isTag = false;
                }
            }
        }
        return result;
    }

    private static _getRichTxtWeight(char: string): number {
        let unicode = char.charCodeAt(0);
        if (unicode >= 48 && unicode <= 57) {
            // 0-9
            return 0.61;
        } else if (unicode >= 65 && unicode <= 90) {
            // 大写字母
            return 0.66;
        } else if (unicode >= 97 && unicode <= 122) {
            // 小写字母
            return 0.51;
        }
        switch (char[0]) {
            case ' ':
            case '[':
            case ']':
            case ':':
                return 0.35;
            default:
                return 1;
        }
    }

    /**获取邮件剩余时间 */
    public static getMailSurplusTimeTxt(mail: PetMailInfo_FriendPet_S2C): string {
        let serverTime = TimerManager.Ins.getServerTime(true);
		let endDt = mail.expireTime || 0;
		if (endDt > serverTime) {
            let min = 60;
            let hour = min * 60;
            let day = hour * 24;
            let surplus = endDt - serverTime;
            if (surplus > day) {
                return i18n`剩余${Math.floor(surplus / day)}天`;
            } else if (surplus > hour) {
                return i18n`剩余${Math.floor(surplus / hour)}时`;
            } else {
                return i18n`剩余${Math.floor(surplus / min)}分`;
            }
        } else {
            return i18n("已过期");
        }
    }
}