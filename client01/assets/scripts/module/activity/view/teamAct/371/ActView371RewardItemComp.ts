import { IListItem, ListView } from "../../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { IEntityData } from "../../../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;

export interface ActView371RewardItemCompData {
    rank: string,
    dataList: IEntityData[],
    afterStr?: string
}

@ccclass
export class ActView371RewardItemComp extends BaseComponent implements IListItem {


    @property(cc.Label)
    rankLb: cc.Label = null;

    @property(cc.Label)
    afterStr: cc.Label = null;

    @property(ListView)
    rewList: ListView = null

    index: number;

    set data(value: ActView371RewardItemCompData) {

        this.rankLb.string = value.rank
        this.rewList.dataProvider = value.dataList

        if (this.afterStr && value.afterStr) {
            if (value.afterStr) {
                this.afterStr.string = value.afterStr
            }
            else {
                this.afterStr.string = ''
            }
        }
    }



}
