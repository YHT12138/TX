/*
 * @Author: yg
 * @Date: 2022/08/09
 * @Description: 仆从广播节目item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BroadcastLO } from "../../../config/BroadcastLO";
import { FriendPetInteractLO } from "../../../config/FriendPetInteractLO";
import { TimerManager } from "../../../core/manager/TimerManager";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BroadcastRecord_FriendPet_S2C } from "../../../proxy/proto/FriendPetProto";
import { FriendPetIdentity_Friend_Enum } from "../../../proxy/proto/FriendProto";
import { FriendPetProxy } from "../../../proxy/proxy/FriendPetProxy";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { FriendPetModule } from "../FriendPetModule";
import { FriendPetUtil } from "../utils/FriendPetUtil";

const { ccclass, property } = cc._decorator;

export interface IFriendPetBroadcastRecordPanelItemData {
    info: BroadcastRecord_FriendPet_S2C;
}

@ccclass
export class FriendPetBroadcastRecordPanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHead: cc.Node = undefined;
    @property(GameSprite)
    public identityImg: GameSprite = undefined;
    @property(GameButton)
    public commendBtn: GameButton = undefined;
    @property(GameSprite)
    public commendImg: GameSprite = undefined;
    @property(cc.Label)
    public commendTImes: cc.Label = undefined;
    @property(cc.Label)
    public itemName: cc.Label = undefined;
    @property(cc.RichText)
    public recordTxt: cc.RichText = undefined;
    @property(cc.Label)
    public timeTxt: cc.Label = undefined;
    @property(cc.Node)
    public gapNode: cc.Node = undefined;
    @property(cc.Node)
    public commendInfoGroup: cc.Node = undefined;
    @property(cc.RichText)
    public commendTxt: cc.RichText = undefined;


    public index: number;
    private _data: IFriendPetBroadcastRecordPanelItemData;

    private _headComponent: PlayerHeadDataComponent;

    public get data(): IFriendPetBroadcastRecordPanelItemData {
        return this._data;
    }

    public set data(data: IFriendPetBroadcastRecordPanelItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetBroadcastRecordPanelItemData): void {
        if (!data) return;
        this._data = data;

        let info = data.info;
        if (!this._headComponent) {
            this._headComponent = this.playerHead.getComponent(PlayerHeadDataComponent);
        }
        this._headComponent.data = { baseInfo: info.interactor };
        this.itemName.string = info.interactor.name;
        let isLiked = FriendPetModule.Ins.isBroadcastLiked(info.id);
        this.commendImg.source = `friendPet/ui/auto/${isLiked ? 'mengchong_icon_zan1' : 'mengchong_icon_zan2'}`;
        this.commendTImes.string = info.likeNum.toString();
        this.timeTxt.string = TimerManager.Ins.getFormatBySecond4(info.dt);
        let showCommendtxt = (info.names?.length ?? 0) > 0;
        this.commendInfoGroup.active = showCommendtxt;
        this.gapNode.active = showCommendtxt;
        if (showCommendtxt) {
            let namesStr = '';
            info.names.forEach((name) => {
                namesStr += `${name}，`;
            })
            namesStr = namesStr.substring(0, namesStr.length - 1);
            this.commendTxt.string = FriendPetUtil.addColor(namesStr, 'fff4dc') + FriendPetUtil.addColor(i18n`等${info.likeNum}人赞了`, '784e4e');
        }

        let interactCfg = FriendPetInteractLO.get(info.interactId);
        this.identityImg.source = `friendPet/ui/auto/${interactCfg.type == FriendPetIdentity_Friend_Enum.Master ? 'mengchong_img_bqzr' : 'mengchong_img_bqmc'}`;
        let broadcastCfg = BroadcastLO.get(interactCfg.broadcastType);
        this.recordTxt.string = this._decorateTxt(broadcastCfg.content, JSON.parse(info.content));
    }

    private _decorateTxt(tips: string, param: any[]): string {
        let index = 0;
        let result = tips.replace(/%s/g, (subStr, ...args) => {
            if (!param[index] || !param[index][0]) {
                return '';
            }
            let name: string = param[index][0];
            index++;
            return FriendPetUtil.addColor(name, '2878b1');
        });
        return FriendPetUtil.addColor(result, '573131');
    }

    public onEnable(): void {
        this.commendBtn.addListener(BtnEventType.OnTouchTap, this._onCommendBtnClick, this);
    }

    public onDisable(): void {
        this.commendBtn.removeListener(BtnEventType.OnTouchTap, this._onCommendBtnClick, this);
    }

    private _onCommendBtnClick(): void {
        let isLiked = FriendPetModule.Ins.isBroadcastLiked(this.data.info.id);
        if (!isLiked) {
            FriendPetProxy.Ins.LikeRequest({ id: this.data.info.id }, [() => {
                PopMgr.Ins.show(i18n('点赞成功'));
            }]);
        } else {
            PopMgr.Ins.show(i18n('你已点赞过该信息'));
        }
    }
}