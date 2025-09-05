/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-09-06 22:18:31
 * @LastEditors: yf
 * @LastEditTime: 2022-09-06 22:29:47
 */
import { ListView } from "../../../../component/ui/list/ListView";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ActRewardPreviewComponent } from "../../component/ActRewardPreviewComponent";

@RefClass
export class ActRewardPreview extends BasePanel {
    private _list: ListView;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/midAutumn/ActRewardPreview`
    }

    public init(root: cc.Node) {
        super.init(root)
        this._list = this.ResBase.getComponent("list", ListView);

        this._list.setItemComponent(ActRewardPreviewComponent)
    }

    public initRunData(args?: any) {
        if (args) {
            let list = args.list
            this._list.dataProvider = list
        }
    }


    addEvents() {
    }
    removeEvents() {
    }
}