import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EightDiagramModule } from "./EightDiagramModule";
import { EightDOriAttributeViewData, EightDOriAttributeItemComp } from "./comp/EightDOriAttributeItemComp";




@RefClass
export class EightDOriAttView extends BasePanel {

    private _runeScrollView: ScrollerListComponent<EightDOriAttributeViewData>;

    public constructor() {
        super();
        this.skinName = 'EightDiagram/prefab/eightDOriAttributeView';

    }


    public init(root: cc.Node) {
        super.init(root);

        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(EightDOriAttributeItemComp)

    }

    public updateView(args: any): void {
        this._runeScrollView.dataProvider = EightDiagramModule.Ins.oriAttrDataList;
    }
}
