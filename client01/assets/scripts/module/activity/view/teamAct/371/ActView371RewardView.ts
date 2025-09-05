import { ScrollerListComponent } from "../../../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { ActView371RewardItemComp, ActView371RewardItemCompData } from "./ActView371RewardItemComp";

/**
 * 通用显示奖励界面，传入列表数据显示
 */
@RefClass
export class ActView371RewardView extends BasePanel {
    private _content: ScrollerListComponent<ActView371RewardItemCompData>;


    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/teamAct/371/ActView371RewardView'
    }

    public init(root: cc.Node) {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(ActView371RewardItemComp)

    }


    public updateView(args: ActView371RewardItemCompData[]) {
        this._content.dataProvider = args

        this._content.scrollerView.node.height = (147 * args.length) > 920 ? 920 : (147 * args.length)
        this.root.height=   this._content.scrollerView.node.height

    }


}
