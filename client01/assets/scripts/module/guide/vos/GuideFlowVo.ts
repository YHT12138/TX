/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-28 17:34:54
 */
import { GuideFlowLO } from "../../../config/GuideFlowLO";
import { GuideStepLO } from "../../../config/GuideStepLO";
import { ExpressionParser } from "../../../extension/basecore/ExpressionParser";
import { HangUpModule } from "../../hangup/HangUpModule";
import { PlayerModule } from "../../player/PlayerModule";
import { GuideModule } from "../GuideModule";
import { GuideStepVo } from "./GuideStepVo";

export class GuideFlowVo {
    public id: number;
    public config: GuideFlowLO;
    public isForce: boolean;
    public steps: GuideStepVo[];
    public curStepIndex: number = -1;
    private _isFinish: boolean = false;
    private _isValid: boolean; 
    private _triggerStepID: Array<number>; //执行过的指引ID

    public constructor(config: GuideFlowLO) {
        this.id = config.id
        // this.isForce = params.isForce == 1;
        this.config = config;
        this.steps = []
        this.curStepIndex = -1;
        this._isFinish = false;
        this._triggerStepID = new Array<number>();
        this._isValid = false;
        let steps = JSON.parse(config.steps)
        steps.forEach((step) => {        // 先确保个数
            this.steps.push(new GuideStepVo());
        })
        
        steps.forEach((stepId, index) => {
            let stepCfg = GuideStepLO.get(stepId)
            if (!stepCfg) {
                console.log(this.id + "新手配置错误")
                throw (this.id + i18n("新手配置错误"))
            }
            let stepVO = this.steps[index]
            stepVO.index = index
            stepVO.update(config.id, stepCfg)
        })
    }

    public check(expressionParser: ExpressionParser){
        
        let pass = HangUpModule.Ins.challengeInfo != null ? HangUpModule.Ins.challengeInfo.sectionId : 0;
        if (pass > this.config.levelLimit.max) {
            //已通关
            this._isFinish = true;
            return;
        }
        
        // let playerLevel = PlayerModule.Ins.playerInfo.level;
        // if (playerLevel > this.config.levelLimit.max) {
        //     //超过最大等级，标记为完成
        //     this._isFinish = true;
        //     return;
        // }

        if (pass >= this.config.levelLimit.min && this.isGuideRecorded(this.config.pre)) {
            //目标检测
            if(!expressionParser.run(this.config.target)) {
                this._isValid = expressionParser.run(this.config.condition);
            }else{
                this._isValid = true;
                if(this._triggerStepID.length <= 0){
                    //没有执行过，则标记为完成
                    this._isFinish = true;
                }else{
                    if(this.steps.length > 0){
                        let lastStep = this.steps[this.steps.length - 1];
                        if(this._triggerStepID.indexOf(lastStep.id) >= 0 && expressionParser.run(lastStep.target)){
                            this._isFinish = true;
                        }
                    }
                }
            }
        }
    }
    
    private isGuideRecorded(id:number):boolean{
        if (id <= 0)
            return true;

        let ret = GuideModule.Ins.serverGuideInfo[id];
        return ret != undefined && ret == 1;
    }

    public checkStep(expressionParser: ExpressionParser):number {
        this.curStepIndex = -1;
        let allDone = true;
        for (let j = 0; j < this.steps.length; j++) {
            let step = this.steps[j];
            if(expressionParser.run(step.target)){
                //关键步骤满足
            }else{
                allDone = false;
                if(expressionParser.run(step.condition)){
                    this.curStepIndex = j;
                }
                break; //一旦不满足则停止
            }
        }
        if(allDone){
            this._isFinish = true;
        }
        return this.curStepIndex;
    }

    public markStepID(stepID: number){
        if(this._triggerStepID.indexOf(stepID) < 0){
            this._triggerStepID.push(stepID);
        }
    }

    public get isFinish(): boolean{
        return this._isFinish
    }

    public get isValid():boolean{
        return this._isValid;
    }



    public getCurStep():GuideStepVo {
        if(this.curStepIndex >= 0 && this.curStepIndex < this.steps.length){
            return this.steps[this.curStepIndex];
        }else{
            return undefined;
        }
    }
}