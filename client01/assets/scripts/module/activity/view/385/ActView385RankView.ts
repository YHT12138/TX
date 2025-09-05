import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ActView348RewItemCompData, ActView348RewItemComp } from "../348/ActView348RewItemComp";







@RefClass
export class ActView385RankView extends BasePanel {
    private _content: ScrollerListComponent<ActView348RewItemCompData>;


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/385/ActView385RankView';
    }

    public init(root: cc.Node) {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(ActView348RewItemComp)

    }


    public updateView(info: []) {
        this._content.dataProvider = info;
    }

}
