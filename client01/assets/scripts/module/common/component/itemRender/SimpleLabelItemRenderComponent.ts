/*
 * @Author: jinkyle.li
 * @Date: 2022-11-07 15:28:26
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-09 14:30:44
 */
import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../extension/game/GameLabel";

const { ccclass, property } = cc._decorator;

interface ISimpleLabelItemRenderData {
    /**文本字符串 */
    labelString?: string;
    /**属性数值文本颜色 */
    labelTxtColor?: cc.Color;
    /**属性数值文本大小 */
    labelTxtSize?: number;
}

/**
 * list用到的itemrender通用label组件，实现简单赋值渲染
 */
@ccclass
export class SimpleLabelItemRenderComponent extends BaseComponent implements IListItem {

    @property({ tooltip: "需要读取的属性字段" })
    valueKey: string = "labelString";

    @property({ tooltip: "需要读取的属性字段" })
    labelTxtColorKey: string = "labelTxtColor";

    @property(cc.Label || GameLabel)
    labelItem: cc.Label | GameLabel = undefined;

    public index: number;

    set data(data: ISimpleLabelItemRenderData) {
        this.setData(data);
    }

    public setData(data: ISimpleLabelItemRenderData): void {
        if (!data) return;
        let valueData = data[this.valueKey] || data.labelString
        if (this.labelItem) {
            if (valueData != undefined) {
                this.labelItem.string = valueData

                if (data[this.labelTxtColorKey] || data.labelTxtColor) {
                    this.labelItem.node.color = data[this.labelTxtColorKey] || data.labelTxtColor;
                }
                if (data.labelTxtSize) {
                    this.labelItem.fontSize = data.labelTxtSize;
                }
            } else {
                this.labelItem.string = '';
            }
        }
    }
}
