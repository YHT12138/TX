import { RefClass } from "../../../extension/basecore/RefDecorator";
import { ListView } from "../../../component/ui/list/ListView";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";



@RefClass
export class HeroSoulJadeAttrDetailView extends BaseView {

    private _touchNode: cc.Node;
    private _basicAttrList: ListView;

    public constructor() {
        super()
        this.skinName = 'soulJade/prefabs/heroSoulJadeAttrDetailView'
    }



    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);

        this._touchNode = this.ResBase.getNode("touchNode");
    }


    initRunData(args: []) {

        this._basicAttrList.dataProvider = args


    }

    addEvents() {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
    }

    removeEvents() {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
    }

}