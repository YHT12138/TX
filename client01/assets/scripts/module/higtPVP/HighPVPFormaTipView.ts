import { ListView } from "../../component/ui/list/ListView";
import { RankingRewardLO } from "../../config/RankingRewardLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";

import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";






@RefClass
export class HighPVPFormaTipView extends BasePanel {
    private _seaSonLb: cc.Label;


    private _gp_rewards1: ListView;

    private _enterBtn: CommonButtonComponent;

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPFormaTipView'
    }
    public init(root: cc.Node) {
        super.init(root)

        this._seaSonLb = this.ResBase.getComponent("seaSonLb", cc.Label);


        this._gp_rewards1 = this.ResBase.getComponent("gp_rewards1", ListView);

        this._enterBtn = this.ResBase.getComponent("enterBtn", CommonButtonComponent);



    }

    public updateView(args: any): void {





        this._seaSonLb.string = EliminationArenaModule.Ins.getPVPSeason() + i18n('赛季')







        let type = RankingType_Ranking_Enum.RankingTypeEliminationArenaEliminate








        let store = RankingRewardLO.store.getValues()

        let minIndex = Number.MAX_VALUE
        let minRew = undefined

        let maxIndex = -1
        let maxRew = undefined

        store.forEach((value) => {
            if (value.type == type) {
                let num = value.rankLower;

                if (num < minIndex) {
                    minIndex = num
                    minRew = value.rewards
                }

                else if (num > maxIndex) {
                    maxIndex = num;
                    maxRew = value.rewards
                }

            }
        })

        if (minRew) {
            let c = []
            JSON.parse(minRew).forEach((value) => {
                let a: IEntityData = {
                    type: value[0],
                    code: value[1],
                    // num: value[2],
                }
                c.push(a);
            })

            this._gp_rewards1.dataProvider = c

        }




    }



    protected addEvents(): void {

        this._enterBtn.addListener(BtnEventType.OnTouchEnd, this.click, this)

    }

    protected removeEvents(): void {
        this._enterBtn.removeListener(BtnEventType.OnTouchEnd, this.click, this)
    }


    private click() {
        this.close()

        EliminationArenaModule.Ins.dispatchEvent(EliminationArenaEventType.openFormationView);

    }



}