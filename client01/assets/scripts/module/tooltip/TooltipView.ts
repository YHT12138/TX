import { UIMgr } from "../../core/manager/UIMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { BaseView } from "../../core/view/compoment/BaseView";
import { BaseTooltipView } from "../../core/tooltip/BaseTooltipView";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class TooltipView extends BaseTooltipView {
    private _text!: cc.Label;
    private _info ?: string;
    private _active: boolean = false;

    public constructor() {
        super();
        this.skinName = 'tooltipView';
    }

    public init(root: cc.Node) {
        super.init(root);
        this._text = this.ResBase.getComponent("Text", cc.Label);
        this.root.active = false;
    }

    public open(args: any[]) {
        if (this._active && this._info != undefined) {
            this.showTip(this._info);
        }
    }

    public showTip(info: string) {
        if (this._text == undefined) {
            this._info = info;
            this._active = true;
            return;
        }

        if (info == undefined || info.length <= 0) {
            this._active = false;
            this.root.active = false;
            return;
        }

        this._info = info;
        this._text.string = this._info;
        this._active = true;
        this.root.active = this._active;

        UIMgr.Ins.addListener(UIEventType.Open, this.viewUpdateHandler, this);
        UIMgr.Ins.addListener(UIEventType.Close, this.viewUpdateHandler, this);
    }

    public hideTip() {
        UIMgr.Ins.removeListener(UIEventType.Open, this.viewUpdateHandler, this);
        UIMgr.Ins.removeListener(UIEventType.Close, this.viewUpdateHandler, this);

        this._active = false;
        this.root.active = this._active;
    }

    private viewUpdateHandler(target: BaseView, args: any[]) {
        let name: string = args[0];
        if (this.name != name) {
            this.hideTip();
        }
    }
}