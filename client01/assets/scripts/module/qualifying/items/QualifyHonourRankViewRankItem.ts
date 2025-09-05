/*
 * @Author: yg
 * @Date: 2023/02/17
 * @Description: 荣耀殿堂排行item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { QualifyingBlockArrestTips } from "../types/QualifyingEnum";
import { QualifyingUtils } from "../utils/QualifyingUtils";

const { ccclass, property } = cc._decorator;

export interface IQualifyHonourRankViewRankItemData {
    rankData: CommonRankItem_GameDef_S2C;
    /**是否被点赞过 */
    isAdd?: boolean,
    /**点击函数 */
    clickFun?(data: IQualifyHonourRankViewRankItemData): void,
    /**点赞次数 */
    addNum?: number
}

@ccclass
export class QualifyHonourRankViewRankItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    @property(cc.Label)
    public playerStageName: cc.Label = undefined;
    @property(cc.Label)
    public playerRank: cc.Label = undefined;
    @property(GameLabel)
    public addLb: GameLabel = undefined;
    private _playerHead: PlayerHeadDataComponent;
    @property(GameSprite)
    public addImg: GameSprite = undefined;

    public index: number;
    private _data: IQualifyHonourRankViewRankItemData;

    public get data(): IQualifyHonourRankViewRankItemData {
        return this._data;
    }

    public set data(data: IQualifyHonourRankViewRankItemData) {
        this.setData(data);
    }

    public setData(data: IQualifyHonourRankViewRankItemData): void {
        if (!data) return;
        this._data = data;

        let rankData = data.rankData;
        let rank = rankData?.rank ?? 0;
        this.playerRank.string = rank > 200 ? '200+' : rank.toString();
        if (rankData?.playerBaseInfo) {
            if (!this._playerHead) {
                this._playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
                this._playerHead.blockArrest = true;
                this._playerHead.blockArrestTips = QualifyingBlockArrestTips;
            }
            this._playerHead.data = { baseInfo: rankData.playerBaseInfo };
            this.playerName.string = rankData.playerBaseInfo.name;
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


    protected onEnable(): void {
        this.addLb.node.parent.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    protected onDisable(): void {
        this.addLb.node.parent.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    private clickFun() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data)
        }
    }
}