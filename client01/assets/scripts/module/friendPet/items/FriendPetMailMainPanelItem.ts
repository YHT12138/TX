/*
 * @Author: yg
 * @Date: 2023/03/10
 * @Description: 仆从邮件主界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { PetMailInfo_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetMailStatus_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetUtil } from "../utils/FriendPetUtil";
import { FriendPetMailDetailPanel, IFriendPetMailDetailPanelData } from "../views/FriendPetMailDetailPanel";

const { ccclass, property } = cc._decorator;

export interface IFriendPetMailMainPanelItemData {
    mail: PetMailInfo_FriendPet_S2C;
}

@ccclass
export class FriendPetMailMainPanelItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public mailTitle: cc.Label = undefined;
    @property(cc.Label)
    public mailState: cc.Label = undefined;
    @property(cc.Label)
    public mailTime: cc.Label = undefined;
    @property(cc.Label)
    public mailContent: cc.Label = undefined;
    @property(GameSprite)
    public mailReadImg: GameSprite = undefined;
    @property(GameButton)
    public mailButton: GameButton = undefined;


    public index: number;
    private _data: IFriendPetMailMainPanelItemData;

    public get data(): IFriendPetMailMainPanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetMailMainPanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetMailMainPanelItemData): void {
        if (!data) return;
        this._data = data;

        let mail = data.mail;

        let identity = FriendPetUtil.getMailIdentity(mail);
        let tips = FriendPetUtil.getMailTxt(mail.type, mail?.result ?? EBattleResult_Battle_Enum.EBattleResultWin, identity);
        this.mailTitle.string = tips?.title ?? '未知标题';
        let desc = FriendPetUtil.decorateTips(tips?.desc ?? '', 0, mail.pet?.name, mail.master?.name, mail.otherMaster?.name);
        this.mailContent.string = '    ' + this._cutRichTxtElement(desc);

        if (mail.status == FriendPetMailStatus_Friend_Enum.Unread) {
			this.mailState.node.color = ColorUtils.hexToCCColor(0x218D8E);
			this.mailState.string = i18n("未读");
            this.mailReadImg.source = 'friendPet/ui/auto/yj_img_xinfeng2';
		} else {
			this.mailState.node.color = ColorUtils.hexToCCColor(0x2a2a36);
			this.mailState.string = i18n("已读");
            this.mailReadImg.source = 'friendPet/ui/auto/yj_img_xinfeng';
		}

        this.mailTime.string = FriendPetUtil.getMailSurplusTimeTxt(mail);
    }

    private _cutRichTxtElement(tips: string): string {
        let result = tips.replace(/(<.+?>)|(<\/.+?>)/g, (subStr, ...args) => {
            return '';
        });
        return result;
    }

    public onEnable(): void {
        this.mailButton.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.mailButton.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        let mail = this.data?.mail;
        if (mail?.uuid) {
            let serverTime = TimerManager.Ins.getServerTime(true);
            let endDt = mail.expireTime || 0;
            if (endDt <= serverTime) {
                PopMgr.Ins.show('邮件已过期');
            } else {
                let param: IFriendPetMailDetailPanelData = {
                    uuid: mail.uuid
                }
                UIMgr.Ins.open(FriendPetMailDetailPanel, UILayerType.View, param);   
            }
        }
    }
}