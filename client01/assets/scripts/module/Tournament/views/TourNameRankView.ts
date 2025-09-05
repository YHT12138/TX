import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { RankingType_Ranking_Enum, GetCommonRankR_Ranking_S2C } from "../../../proxy/proto/RankingProto";
import { RankModule } from "../../rank/RankModule";
import { TourNameRankItemData, TourNameRankItem } from "../items/TourNameRankItem";


@RefClass
export class TourNameRankView extends BasePanel {

    private _content: ScrollerListComponent<TourNameRankItemData>;
    private _selfRank: TourNameRankItem;


    public constructor() {
        super();
        this.skinName = 'Tournament/prefabs/views/tourNameRankView';
    }

    public init(root: cc.Node) {
        super.init(root);

        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(TourNameRankItem);
        this._selfRank = this.ResBase.getComponent("selfRank", TourNameRankItem);

    }



    public updateView() {


        RankModule.Ins.getRankList(RankingType_Ranking_Enum.RankingTypeHangUpCompetition, undefined, 60, this.onCommonRankDataGet.bind(this));

    }

    private onCommonRankDataGet(info: GetCommonRankR_Ranking_S2C) {
        if (info.err) {
            return
        }
        let cData: TourNameRankItemData = {
            info: info.selfRank
        }
        this._selfRank.data = cData;
        let c: TourNameRankItemData[] = []
        info.ranks.forEach((value) => {
            let info = {
                info: value
            }
            c.push(info);
        })
        this._content.dataProvider = c;
    }


}
