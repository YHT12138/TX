/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 17:08:47
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

export interface IFishBreakThroughTaskItemData {
    name: string,
    value: string,
    done: boolean,
    index: number,
}

@ccclass
export class FishBreakThroughTaskItem extends BaseComponent {
    @property(cc.Label)
    public label_name: cc.Label = undefined;
    @property(cc.Label)
    public label_desc: cc.Label = undefined;
    @property(cc.Node)
    public img_done: cc.Node = undefined;
    @property(cc.Node)
    public img_bg: cc.Node = undefined;


    set data(data: IFishBreakThroughTaskItemData) {
        this.setData(data);
    }

    public setData(data: IFishBreakThroughTaskItemData): void {
        if (!data) return;

        if (data.index) {
            this.img_bg.active = data.index % 2 == 0 ? false : true;
        }

        this.label_desc.string = data.value;
        this.label_name.string = data.name;
        if(data.done){
            this.label_desc.string = "";
        }else{
            this.label_desc.string = data.value;
        }
        this.img_done.active = data.done;
    }
}