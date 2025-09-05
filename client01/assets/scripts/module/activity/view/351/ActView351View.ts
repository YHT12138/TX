import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonRankItem_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { GetCommonRankR_Ranking_S2C, GetCommonRank_Ranking_C2S, RankingSubType_Ranking_Enum, RankingType_Ranking_Enum } from "../../../../proxy/proto/RankingProto";
import { RankingProxy } from "../../../../proxy/proxy/RankingProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../../hero/HeroModule";
import { RankModule } from "../../../rank/RankModule";
import { RankEventType } from "../../../rank/types/RankEventType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView351Comp, ActView351CompData } from "./ActView351Comp";


@RefClass
export class ActView351 extends ActivityBaseView {
    private _rankList: ScrollerListComponent<ActView351CompData>;
    private _firstNode: ActView351Comp;
    private _secondNode: ActView351Comp;
    private _thirdNode: ActView351Comp;
    private _btn_help: CommonButtonComponent;

    public init(root: cc.Node): void {
        super.init(root)
        this._firstNode = this.ResBase.getComponent("firstNode", ActView351Comp);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._secondNode = this.ResBase.getComponent("secondNode", ActView351Comp);
        this._thirdNode = this.ResBase.getComponent("thirdNode", ActView351Comp);
        this._rankList.setItemComponent(ActView351Comp)
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/ActView351'
    }

    updateHeight() {
        let baseH = 1040;
        let curH = 430
        let rootH = this.root.height;
        let some = (rootH - baseH) / 2;
        this._rankList.node.parent.parent.height = curH + some
    }

    public updateView(params?: any): void {
        super.updateView(params);
        let info = this.info;
        let data = this.data;
        if (!info || !data) return;
        this.updateHeight()
        let list: ActView351CompData[] = []
        RankingProxy.Ins.GetCommonRankRequest({ rankType: RankingType_Ranking_Enum.RankingTypeValentineSendFlowers, rankSubType: RankingSubType_Ranking_Enum.Zero }, [{ rankType: RankingType_Ranking_Enum.RankingTypeValentineSendFlowers, rankSubType: RankingSubType_Ranking_Enum.Zero }])
        //直接排序
        HeroModule.Ins.getHandBookAllConfig().forEach((value, index) => {
            let herolader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: value.code }) as HeroDataLoader
            let data: ActView351CompData = {
                rank: 0,
                num: 0,
                heroCode: value.code,
                name_use: herolader.name
            }
            list.push(data)
        })
        list.sort((a, b) => {
            return a.name_use.localeCompare(b.name_use)
        })
        let newList = []
        list.forEach((value, index) => {
            let rank = index + 1;
            value.rank = rank
            if (rank == 1) {
                this._firstNode.data = value
            }
            else if (rank == 2) {
                this._secondNode.data = value

            }
            else if (rank == 3) {
                this._thirdNode.data = value
            }
            else {
                newList.push(value)
            }
        })
        this._rankList.replaceAll(newList)
    }

    private _onGetRankListHandler(target: RankModule, args: [GetCommonRank_Ranking_C2S, GetCommonRankR_Ranking_S2C]) {
        let c2s: GetCommonRank_Ranking_C2S = args[0];
        let s2c: GetCommonRankR_Ranking_S2C = args[1];
        if (c2s.rankType != RankingType_Ranking_Enum.RankingTypeValentineSendFlowers) {
            return;
        }
        //有数据的排序
        let data_code = []
        let data_list: ActView351CompData[] = []
        if (s2c && s2c.ranks && s2c.ranks.length > 0) {
            s2c.ranks.forEach((value) => {
                let heroCode = JSON.parse(value.additionInfo)
                let data: ActView351CompData = {
                    rank: value.rank,
                    num: value.key,
                    heroCode: heroCode,
                    name_use: ''
                }
                data_code.push(heroCode);
                data_list.push(data);
            })
        }
        data_list.sort((a, b) => {
            return a.rank - b.rank
        })
        //没有数据的排序
        let noDataList: ActView351CompData[] = []
        HeroModule.Ins.getHandBookAllConfig().forEach((value, index) => {
            if (data_code.includes(value.code)) {
                return
            }
            let herolader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: value.code }) as HeroDataLoader
            let data: ActView351CompData = {
                rank: 0,
                num: 0,
                heroCode: value.code,
                name_use: herolader.name
            }
            noDataList.push(data)
        })
        noDataList.sort((a, b) => {
            return a.name_use.localeCompare(b.name_use)
        })
        let baseRank = data_list.length
        noDataList.forEach((value, index) => {
            value.rank = baseRank + index + 1;
        })
        //这样子才不会改变服务端传过来的排名
        let endList = data_list.concat(noDataList);
        let scroList = []
        endList.forEach((value, index) => {
            let rank = index + 1;
            value.rank = rank
            if (rank == 1) {
                this._firstNode.data = value
            }
            else if (rank == 2) {
                this._secondNode.data = value

            }
            else if (rank == 3) {
                this._thirdNode.data = value
            }
            else {
                scroList.push(value)
            }
        })
        this._rankList.replaceAll(scroList)
    }

    protected addEvents(): void {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        RankModule.Ins.addListener(RankEventType.GetRankList, this._onGetRankListHandler, this)
        this.root.on(cc.Node.EventType.SIZE_CHANGED, this.updateHeight, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)

    }

    protected removeEvents(): void {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        RankModule.Ins.removeListener(RankEventType.GetRankList, this._onGetRankListHandler, this)
        this.root.off(cc.Node.EventType.SIZE_CHANGED, this.updateHeight, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)

    }
    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

}