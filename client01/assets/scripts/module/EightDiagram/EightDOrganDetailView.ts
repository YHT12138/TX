
import { EightDiagramBuildingLO } from "../../config/EightDiagramBuildingLO";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { EightDiagramBuildingType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EightDiagramProxy } from "../../proxy/proxy/EightDiagramProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EightDArrowType, EightDiagramEventType } from "./EightDiagramEventType";
import { EightDiagramModule } from "./EightDiagramModule";
import { EightDItemCompData } from "./comp/EightDItemComp";



/**机关详情界面 */
@RefClass
export class EightDOrganDetailView extends BasePanel {

    private _icon: GameSprite;

    private _ColorBtn: CommonButtonComponent;

    private _desc: GameLabel;

    private _tag: boolean = false;
    private _data: EightDItemCompData = undefined;
    protected init(root: cc.Node): void {
        super.init(root)
        this._desc = this.ResBase.getComponent("desc", GameLabel);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._icon = this.ResBase.getComponent("icon", GameSprite);

    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDOrganDetailView';
    }


    public updateView(viewD: EightDItemCompData): void {
        let info = EightDiagramBuildingLO.get(viewD.eventCode);
        this._data = viewD;
        this._desc.string = info.desc;
        this._icon.source = EightDiagramModule.Ins.getEightDAuto2Source(info.img);

        let buildLocalInfo = EightDiagramModule.Ins.getBuildInfo(viewD.eventCode);
        this._tag = false;
        if (buildLocalInfo && buildLocalInfo.buildCondition == 1) {

            this._ColorBtn.string = '使用';
        }
        else if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Beckon) {

            this._ColorBtn.string = '摧毁';
        }
        else {
            this._tag = true;
            this._ColorBtn.string = '确认';
        }
        this._ColorBtn.node.active = true;
    }

    private _click() {
        this.close();
        if (this._tag) {
            return;
        }
        //如果是弩箭，需要判断有没有对象
        let buildLocalInfo = EightDiagramModule.Ins.getBuildInfo(this._data.eventCode);
        if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Normal) {
            let type = EightDiagramModule.Ins.isCrossbowArrowCanProxy(this._data);
            if (type == EightDArrowType.emptyShot) {
                EightDiagramModule.Ins.dispatchEvent(EightDiagramEventType.arrowEmpty, this._data);
            }
            else if (type == EightDArrowType.forbitShot) {
                PopMgr.Ins.show('无可使用对象');
            }
            else if (type == EightDArrowType.canShot) {
                EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
            }
        }
        else if (buildLocalInfo.buildType == EightDiagramBuildingType_Common_Enum.Asentry) {
            //十字炮台
            let type = EightDiagramModule.Ins.isCrossFortCanShot(this._data);
            if (type == EightDArrowType.emptyShot) {
                EightDiagramModule.Ins.dispatchEvent(EightDiagramEventType.crossEmpty, this._data.posProxy);
            }
            else if (type == EightDArrowType.forbitShot) {
                PopMgr.Ins.show('无可使用对象');
            }
            else if (type == EightDArrowType.canShot) {
                EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
            }
        }
        else {
            EightDiagramProxy.Ins.InteractRequest({ pos: this._data.posProxy }, [this._data]);
        }
    }

    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._click, this);
    }

    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._click, this);

    }

}