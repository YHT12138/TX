import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";

@RefClass
export class ToutiaoAddShortcutPanel extends BasePanel {
    private _btn_add: CommonButtonComponent;
    private _btn_close: CommonButtonComponent;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/ToutiaoAddShortcutPanel`
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._btn_add = this.ResBase.getComponent("btn_add", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

    }

    protected addEvents(): void {
        this._btn_add.addListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
    }
    
    
    protected removeEvents(): void {
        this._btn_add.removeListener(BtnEventType.OnTouchTap, this._onBtnAddTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

    }


    private _onBtnAddTap() {
        SDKMgr.Ins.sdk.cmd({
            type: "addShortcut"
        })
    }
}