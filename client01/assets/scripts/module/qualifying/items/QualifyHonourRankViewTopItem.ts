/*
 * @Author: yg
 * @Date: 2023/02/17
 * @Description: 荣耀殿堂界面顶部英雄item
 */

import { JumpMgr } from "../../../core/manager/JumpMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { SummonerUtils } from "../../summoner/utils/SummonerUtils";
import { QualifyingBlockArrestTips } from "../types/QualifyingEnum";
import { QualifyingUtils } from "../utils/QualifyingUtils";

const { ccclass, property } = cc._decorator;

export interface IQualifyHonourRankViewTopItemData {
    rankData?: CommonRankItem_GameDef_S2C;
    /**是否被点赞过 */
    isAdd?: boolean,
    /**点击函数 */
    clickFun?(data: IQualifyHonourRankViewTopItemData): void,
    /**点赞次数 */
    addNum?: number
}

@ccclass
export class QualifyHonourRankViewTopItem extends BaseComponent {
    @property(GameSpine)
    public playerModel: GameSpine = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public playerStageName: cc.Label = undefined;
    @property(cc.Node)
    public touchNode: cc.Node = undefined;

    @property(GameLabel)
    public addLb: GameLabel = undefined;

    @property(GameSprite)
    public addImg: GameSprite = undefined;


    private _data: IQualifyHonourRankViewTopItemData;

    public get data(): IQualifyHonourRankViewTopItemData {
        return this._data;
    }

    public set data(data: IQualifyHonourRankViewTopItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyHonourRankViewTopItemData): void {
        if (!data) return;
        this._data = data;

        let rankData = data.rankData;
        if (rankData?.playerBaseInfo) {
            this.playerModel.qualityLevel = SummonerUtils.getSummonerModelQuality();
            this.playerModel.play(ROLE_ACTION.DJ, true);
            let dermaCode = rankData.playerBaseInfo.dermaCode ?? 0;
            this.playerModel.source = SummonerUtils.getSummonerSkinPath(dermaCode);
            this.playerName.string = rankData.playerBaseInfo.name;
            this.playerStageName.node.active = true;
            this.addImg.node.parent.active = true
        } else {
            this.playerModel.source = '';
            this.playerName.string = '虚位以待';
            this.playerStageName.node.active = false;
            this.addImg.node.parent.active = false
        }
        let qualifyingLevel = rankData?.key ?? 1;
        this.playerStageName.string = QualifyingUtils.getLevelName(qualifyingLevel);

        if (this._data.isAdd) {
            this.addImg.source = 'qualifying/ui/honourRank/pw_img_dianzan1'
        }
        else {
            this.addImg.source = 'qualifying/ui/honourRank/pw_img_dianzan2'
        }

        this.addLb.string = String(this._data.addNum)
    }

    public onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.addLb.node.parent.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    public onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
        this.addLb.node.parent.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    private _onClick(): void {
        let id = this.data?.rankData?.playerBaseInfo?.playerId ?? 0;
        if (id) {
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: true, blockArrestTips: QualifyingBlockArrestTips });
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel);
            }
        }
    }


    private clickFun() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data)
        }
    }

}