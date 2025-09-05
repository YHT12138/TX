/*
 * @Author: yg
 * @Date: 2023/07/12
 * @Description: 职业塔通关信息界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SBattleResultP_Battle_S2C } from "../../../proxy/proto/BattleProto";
import { PassInfo_ProfPagoda_S2C } from "../../../proxy/proto/ProfPagodaProto";
import { BattleStatisticsView, IBattleStatisticsViewData } from "../../battle/view/BattleStatisticsView";
import { BattleVo } from "../../battle/vos/BattleVo";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

export interface IProfTowerPassInfoItemCompData {
    passInfo: PassInfo_ProfPagoda_S2C;
	rank: number;
}

const rankMap2Img = {
	[1]: "rank/ui/rank/phb_img_diyiming",
	[2]: "rank/ui/rank/phb_img_dierming",
	[3]: "rank/ui/rank/phb_img_disanming",
};

@ccclass
export class ProfTowerPassInfoItemComp extends BaseComponent implements IListItem {
    @property(cc.Label)
	public nameLb: cc.Label = undefined;
	@property(cc.Node)
	public playerHead_node: cc.Node = undefined;
	@property(cc.Label)
	public fightCapLb: cc.Label = undefined;
	@property(CommonButtonComponent)
	public statistics_btn: CommonButtonComponent = undefined;
	@property(GameSprite)
	public rank_img: GameSprite = undefined;
	@property(cc.Label)
	public rank_lb: cc.Label = undefined;


    public index: number;
    private _data: IProfTowerPassInfoItemCompData;

    private playerHead: PlayerHeadDataComponent;

    public get data(): IProfTowerPassInfoItemCompData {
        return this._data;
    }

    public set data(data: IProfTowerPassInfoItemCompData) {
        this.setData(data);
    }

    public setData(data: IProfTowerPassInfoItemCompData): void {
        if (!data) return;
        this._data = data;

        let baseInfo = data.passInfo.battleRecord.teams.get(0).baseInfo;
        this.nameLb.string = baseInfo.name;
        if (!this.playerHead) {
            this.playerHead = this.playerHead_node.getComponent(PlayerHeadDataComponent);
        }
        this.playerHead.data = baseInfo;
        this.fightCapLb.string = i18n`战力：${NumberFormatUtils.formatNumStyle1(baseInfo.fightCap)}`;

        if (data.rank > 3) {
            this.rank_img.node.active = false;
            this.rank_lb.node.active = true;
            this.rank_lb.string = data.rank + "";
        } else {
            this.rank_img.node.active = true;
            this.rank_lb.node.active = false;
            this.rank_img.source = rankMap2Img[data.rank];
        }
    }

    public onEnable(): void {
        this.statistics_btn.addListener(BtnEventType.OnTouchEnd, this._onStatisticsBtnTouchEndHandler, this);
    }

    public onDisable(): void {
        this.statistics_btn.removeListener(BtnEventType.OnTouchEnd, this._onStatisticsBtnTouchEndHandler, this);
    }

    private _onStatisticsBtnTouchEndHandler(): void {
        let s2c: SBattleResultP_Battle_S2C = {
			teams: this._data.passInfo.battleRecord.teams,
			entityResults: this._data.passInfo.battleRecord.entityResults,
			normalRewards: undefined,
			extRewards: undefined,
			battleType: this._data.passInfo.battleRecord.battleType,
			result: this._data.passInfo.battleRecord.result,
		};

		let battleVo: BattleVo = new BattleVo(s2c);
		let viewData: IBattleStatisticsViewData = {
			battleVo: battleVo,
		};
		UIMgr.Ins.open(BattleStatisticsView, UILayerType.View, viewData);
    }
}