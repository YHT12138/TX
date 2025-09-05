import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";


const { ccclass, property } = cc._decorator;


export interface ActView348RewItemCompData {
    rank: number,
    curId: number,
    rew: number[][],
    suffix: string
}


@ccclass
export class ActView348RewItemComp extends BaseComponent implements IListItem {

    @property(cc.Label)
    rank: cc.Label = undefined


    @property(ListView)
    rewList: ListView = undefined

    public index

    private _data: ActView348RewItemCompData = undefined

    get data() {
        return this._data
    }

    set data(value: ActView348RewItemCompData) {
        this._data = value
        this.rank.string = i18n`第${value.rank}${value.suffix}`

        let dataProvider = this.data.rew;
        if (this.rewList.scrollView) {
            if (dataProvider.length < 4) {
                this.rewList.scrollView.enabled = false;
            } else {
                this.rewList.scrollView.enabled = true;
            }
        }
        this.rewList.dataProvider = dataProvider
        UIUtils.setBlack(this.node, value.rank <= value.curId)
    }



}
