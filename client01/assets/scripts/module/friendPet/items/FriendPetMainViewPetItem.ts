/*
 * @Author: yg
 * @Date: 2022/08/02
 * @Description: 仆从主界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { FriendPetModule } from "../FriendPetModule";

const { ccclass, property } = cc._decorator;

export interface IFriendPetMainViewPetItemData {
    /**下标 */
    index: number;
    /**玩家id */
    playerInfo?: BaseInfo_GameDef_S2C;
    /**是否选中 */
    selected: boolean;
    /**是否已解锁 */
    unlock: boolean;
    /**解锁关卡数 */
    unlockId?: number;
    /**点击回调 */
    onClick: (data: IFriendPetMainViewPetItemData) => any;
}

@ccclass
export class FriendPetMainViewPetItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerGroup: cc.Node = undefined;
    @property(cc.Node)
    public playerHeadCompNode: cc.Node = undefined;
    @property(GameSprite)
    public tipsImg: GameSprite = undefined;
    @property(GameSprite)
    public identityImg: GameSprite = undefined;
    @property(GameSprite)
    public arrowImg: GameSprite = undefined;
    @property(cc.Label)
    public unlockTxt: cc.Label = undefined;
    @property(GameSprite)
    public redImg: GameSprite = undefined;


    public index: number;
    private _data: IFriendPetMainViewPetItemData;

    private _playerHeadComp: PlayerHeadDataComponent;

    public get data(): IFriendPetMainViewPetItemData {
        return this._data;
    }

    public set data(data: IFriendPetMainViewPetItemData) {
        this.setData(data);
    }

    public setData(data: IFriendPetMainViewPetItemData): void {
        if (!data) return;
        this._data = data;

        let unlock = data.unlock;
        let havePlayer = !!data.playerInfo;
        this.unlockTxt.node.active = !unlock;
        this.playerGroup.active = havePlayer;
        this.tipsImg.node.active = !havePlayer;
        this.identityImg.node.active = havePlayer;
        this.arrowImg.node.active = data.selected;
        if (unlock) {
            if (data.playerInfo) {
                if (!this._playerHeadComp) {
                    this._playerHeadComp = this.playerHeadCompNode.getComponent(PlayerHeadDataComponent);
                    this.playerHeadCompNode.getComponent(GameButton).enabled = false;
                }
                this._playerHeadComp.data = { baseInfo: data.playerInfo };
                let source = FriendPetModule.Ins.master?.baseInfo?.playerId == data.playerInfo.playerId ? 'mengchong_img_bqzr' : 'mengchong_img_bqmc';
                this.identityImg.source = `friendPet/ui/auto/${source}`;
            } else {
                this.tipsImg.source = 'friendPet/ui/auto/mengchong_img_txzhuabu';
            }
        } else {
            this.tipsImg.source = 'friendPet/ui/auto/mengchong_img_txweizhi';
            this.unlockTxt.string = i18n`${data.unlockId}关\n解锁`;
        }

        this.updateRed();
    }

    public updateRed(): void {
        let showRed = false;
        if (this.data.unlock) {
            if (!this.data.playerInfo) {
                showRed = FriendPetModule.Ins.isCanArrest();
            } else {
                // let pet = FriendPetModule.Ins.petInfos.get(this.data.index);
                // showRed = FriendPetModule.Ins.isPetCanInteract(pet) || FriendPetModule.Ins.isPetWorkTimeMax(pet);
            }
        }
        this.redImg.node.active = showRed;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data);
    }
}