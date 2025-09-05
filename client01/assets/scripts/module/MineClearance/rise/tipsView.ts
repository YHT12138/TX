/**
 * 锁定阵容的提升界面
 */
import { UIMgr } from "../../../core/manager/UIMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { AbyssMazeProxy } from "../../../proxy/proxy/AbyssMazeProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonEntranceView } from "../../entrance/CommonEntranceView";
import { MineClearanceModule, MineClearanceModuleEventType } from "../MineClearanceModule";
import { MineClearanceView } from "../MineClearanceView";
import { MineFormationView } from "../MineFormationView";



@RefClass
export class TipsView extends BasePanel {

    private _noBtn: CommonButtonComponent;

    private _yesBtn: CommonButtonComponent;

    private _formationData = undefined

    public init(root: cc.Node): void {
        super.init(root)

        this._noBtn = this.ResBase.getComponent("noBtn", CommonButtonComponent);

        this._yesBtn = this.ResBase.getComponent("yesBtn", CommonButtonComponent);

    }

    constructor() {
        super()
        this.skinName = 'MineClearance/prefabs/rise/tipsView'

    }

    public initRunData(args?: any): void {
        this._yesBtn.string = i18n('确定')
        this._formationData = args
    }


    addEvents() {
        this._noBtn.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._yesBtn.addListener(BtnEventType.OnTouchTap, this.enterGame, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.enterSuccsee, this.enterSuccess, this)

    }

    removeEvents() {
        this._noBtn.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._yesBtn.removeListener(BtnEventType.OnTouchTap, this.enterGame, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.enterSuccsee, this.enterSuccess, this)

    }


    enterGame() {
        let data = this._formationData
        AbyssMazeProxy.Ins.StartGameRequest({ formation: data })
    }

    enterSuccess() {
        UIMgr.Ins.close(MineFormationView)
        // UIMgr.Ins.close(CommonEntranceView);
        this.close()
        UIMgr.Ins.open(MineClearanceView, UILayerType.FullScreen)
    }




}