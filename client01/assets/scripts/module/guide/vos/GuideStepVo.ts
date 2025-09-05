import { GuideStepLO } from "../../../config/GuideStepLO";
import { Vector2 } from "../../common/baselo/Vector2";

/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-03 16:10:36
 */
export class GuideStepVo {
    public flowId:number;
    public id: number;
    public condition: string;
    public target: string;
    public toucharea: string;
    public operation: string;
    public guideType: number;
    public offset:Vector2;

    public storyID: number;
    public figDir: number;

    public lockID: number;

    public tips: any[];
    
    public index: number                  // index

    public constructor() {

    }

    public update(flowId:number, lo: GuideStepLO) {
        this.flowId = flowId;
        this.id = lo.id;
        this.guideType = lo.guideType;
        this.storyID = lo.storyID;
        this.condition = lo.condition;
        this.target = lo.target;
        this.offset = lo.offset;
        this.toucharea = lo.toucharea;
        this.operation = lo.operation;
        this.lockID = lo.lockID;
        this.tips = JSON.parse(lo.tips)
    }
}