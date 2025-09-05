import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView88 } from "./ActView88";

/*
 * @Descripttion:  商店
 * @version: 
 * @Author: yf
 * @Date: 2021-09-16 10:53:13
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:37:24
 */
@RefClass
export class ActView122 extends ActView88 {


    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView122`
    }

    public init(root: cc.Node): void {
        super.init(root);
    }

    public addEvents() {
        super.addEvents()
       // ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.Purple)
    }

    removeEvents() {
        super.removeEvents()
    }

    public updateView(params?: any): void {
        super.updateView(params);

        // if(this.info && this.info.config){
        //     let cost = this.info.config[0][2][0];
        //     let costLoader = EntityDataLoader.Ins.getDataLoader({type: cost[0], code: cost[1], num: cost[2]});
        //     this.sp_cost_icon.source = costLoader.icon;
        //     this.lb_cost_num.string = `${costLoader.hasNum}`;
        // }else{
        //     this.sp_cost_icon.source = ""
        //     this.lb_cost_num.string = ""
        // }
    }
}