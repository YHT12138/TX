import { ListView } from "../../../../component/ui/list/ListView";
import { TimerManager } from "../../../../core/manager/TimerManager";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { IEntityData } from "../../../common/entites/base/IEntityData";

@RefClass
export class ActViewLiveStreamPreview extends BasePanel {
    private _listItem: ListView;
    private _ScrollView: cc.ScrollView;

    private _showTimer: number;
    private _params: any;

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/ActViewLiveStreamPreView'
        this.useDefaultAnimation = false

    }
    public init(root: cc.Node): void {
        super.init(root);
        this._listItem = this.ResBase.getComponent("listItem", ListView);
        this._ScrollView = this.ResBase.getComponent("ScrollView", cc.ScrollView);
    }

    initRunData(args: any) {
        this._params = args;
        let mainList = []
        let other = []
        let list = [];
        for (let i = 0; i < this._params.length; i++) {
            let data = this._params[i].reward;
            let listData: IEntityData = {
                type: data[0][0],
                code: data[0][1]
            }
            list.push(listData);
        }
        let array = list;
        let len = array.length;
        array.sort((a, b) => {
            return a.code - b.code;
        });
        let loop = (index) => {
            if (index >= 1) {
                if (array[index].code === array[index - 1].code) {
                    array.splice(index, 1);
                }
                loop(index - 1);
            }
        }
        loop(len - 1);
        let rewardsList = {
            list: array
        }
        this._listItem.dataProvider = [rewardsList];

        let contentH = Math.ceil(array.length / 4) * 165.78 > 800 ? 800 : Math.ceil(array.length / 4) * 165.78
        this._ScrollView.node.height = contentH
    }



}
