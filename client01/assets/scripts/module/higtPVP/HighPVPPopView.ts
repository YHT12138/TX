import { ListView } from "../../component/ui/list/ListView";
import { RankingRewardLO } from "../../config/RankingRewardLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";

import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { CommonModule } from "../common/CommonModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EliminationArenaModule } from "./EliminationArenaModule";
import { HighPVPEntranceView } from "./HighPVPEntranceView";
import { HighPVPMainView } from "./HighPVPMainView";






@RefClass
export class HighPVPPopView extends BasePanel {
    private _seaSonLb: cc.Label;
    private _stageLb: cc.Label;
    private _dateLb: cc.Label;
    // private _desc1: GameRichText;
    // private _desc2: GameRichText;
    private _gp_rewards1: ListView;
    // private _gp_rewards2: ListView;
    private _enterBtn: CommonButtonComponent;
    private _toggle_skip: cc.Toggle;

    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPPopView'
    }
    public init(root: cc.Node) {
        super.init(root)

        this._seaSonLb = this.ResBase.getComponent("seaSonLb", cc.Label);

        this._stageLb = this.ResBase.getComponent("stageLb", cc.Label);
        this._dateLb = this.ResBase.getComponent("dateLb", cc.Label);
        // this._desc1 = this.ResBase.getComponent("desc1", GameRichText);
        // this._desc2 = this.ResBase.getComponent("desc2", GameRichText);
        this._gp_rewards1 = this.ResBase.getComponent("gp_rewards1", ListView);
        // this._gp_rewards2 = this.ResBase.getComponent("gp_rewards2", ListView);

        this._enterBtn = this.ResBase.getComponent("enterBtn", CommonButtonComponent);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);


    }

    public updateView(args: any): void {

        this._enterBtn.string = i18n('前往参与')
        let pop = UserCacheMgr.Ins.getTodayData('HighPVPPopView2');
        //@ts-ignore
        if (pop && pop.isChecked) {
            this._toggle_skip.isChecked = true
        }
        else {
            this._toggle_skip.isChecked = false
        }


        this._seaSonLb.string = EliminationArenaModule.Ins.getPVPSeason() + i18n('赛季')
        this._stageLb.string = i18n('武神大会进行中')

        let openTime = EliminationArenaModule.Ins.getPVPOpenTime();

        let endTime = openTime + 7 * 60 * 60 * 24;


        let date1 = new Date(openTime * 1000);
        let m1 = `${date1.getMonth() + 1}月`;
        let d1 = `${date1.getDate()}日`;


        let date2 = new Date(endTime * 1000);
        let m2 = `${date2.getMonth() + 1}月`;
        let d2 = `${date2.getDate()}日`;



        this._dateLb.string = `${m1}${d1}~${m2}${d2}`

        let type = RankingType_Ranking_Enum.RankingTypeEliminationArenaEliminate
        // let curStage = EliminationArenaModule.Ins.getPVPCurStage()
        // if (curStage == EEliminationArenaStage_Common_Enum.GroupStage) {
        //     type = RankingType_Ranking_Enum.RankingTypeEliminationArenaGroup
        // }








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


        // if (maxRew) {
        //     let c = []
        //     JSON.parse(maxRew).forEach((value) => {
        //         let a: IEntityData = {
        //             type: value[0],
        //             code: value[1],
        //             num: value[2],
        //         }
        //         c.push(a);
        //     })
        //     // this._gp_rewards2.dataProvider = c

        // }



        // let lb1 = EliminationArenaModule.Ins.getPVPStageNameByConst()
        // let lb2 = '巅峰席位'

        // this._desc1.string = i18n(`<color=#fffefe><outline color=#000000  width=2>参与奖励</color></outline><color=#a1f6ab><outline color=#000000  width=2>(${lb1})</color></outline>`)
        // this._desc2.string = i18n(`<color=#fffefe><outline color=#000000  width=2>排名奖励</color></outline><color=#a1f6ab><outline color=#000000  width=2>(${lb2})</color></outline>`)
    }
    private toggleCallBack() {
        if (this._toggle_skip.isChecked) {
            UserCacheMgr.Ins.saveTodayData('HighPVPPopView2', { isChecked: true })
        }
        else {
            UserCacheMgr.Ins.saveTodayData('HighPVPPopView2', { isChecked: false })
        }

    }


    protected addEvents(): void {

        this._enterBtn.addListener(BtnEventType.OnTouchEnd, this.click, this)
        this._toggle_skip.node.on('toggle', this.toggleCallBack, this)


    }

    protected removeEvents(): void {
        this._enterBtn.removeListener(BtnEventType.OnTouchEnd, this.click, this)
        this._toggle_skip.node.off('toggle', this.toggleCallBack, this)
    }


    private click() {
        this.close()

        if (UIMgr.Ins.isOpen(HighPVPMainView) || UIMgr.Ins.isOpen(HighPVPMainView)) {
            return
        }
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        UIMgr.Ins.open(HighPVPEntranceView, UILayerType.FullScreen);
    }



}