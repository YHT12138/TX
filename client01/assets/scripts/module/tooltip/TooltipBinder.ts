import { TooltipMgr } from "../../core/tooltip/TooltipMgr";
import { TooltipType } from "./TooltipType";

/**
 * @description: 
 * @author: Zeros
 */
const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("UI/TooltipBinder(物件提示)")
export class TooltipBinder extends cc.Component {
    @property({ type: cc.Enum(TooltipType), serializable: true, displayName: "类型" })
    Type: TooltipType = TooltipType.Text;

    @property(cc.String)
    String: string = "nonono";

    public dynamicFunc?: { (args: any[]): string };

    public args: any[];

    start() {
        this.node.on(cc.Node.EventType.TOUCH_START, this.touchStartHandler.bind(this));
        this.node.on(cc.Node.EventType.TOUCH_END, this.touchEndHandler.bind(this));
    }

    private touchStartHandler() {
        switch (this.Type) {
            case TooltipType.Text:
                TooltipMgr.Ins.show(this.String);

                break;
            case TooltipType.Language:
                // TooltipMgr.Ins.show(LangParser.getco this.String);

                break;

            case TooltipType.Dynamic:
                if (this.dynamicFunc != undefined) {
                    TooltipMgr.Ins.show(this.dynamicFunc(this.args));
                }
                ReadableStream
                break;
        }
    }

    private touchEndHandler() {
        TooltipMgr.Ins.hide();
    }
}