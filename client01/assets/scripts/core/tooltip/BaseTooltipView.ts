import { View } from "../../extension/view/compoment/View";

/**
 * @description: 
 * @author: Zeros
 */
export abstract class BaseTooltipView extends View {
    public abstract showTip(info: string);
    public abstract hideTip();
}