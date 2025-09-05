import { AttributeDescLO } from "../../config/AttributeDescLO";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ListView } from "../../component/ui/list/ListView";
import { ATTR_CONFIG } from "../../core/constant/ClientEnum";
import { BaseView } from "../../core/view/compoment/BaseView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { PopMsgView } from "../popMessage/PopMsgView";


@RefClass
export class HeroRuneAttrDetailView extends BaseView {

    private _touchNode: cc.Node;
    private _basicAttrList: ListView;

    public constructor() {
        super()
        this.skinName = 'rune/prefabs/heroRuneAttrDetailView'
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