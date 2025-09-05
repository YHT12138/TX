/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2020-04-20 11:06:53
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-06 10:13:24
 */

import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { LogMgr } from "../../extension/log/LogMgr";
import { EaseType } from "../../extension/view/types/EaseType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { StoryMgrEventType } from "../story/behavior_extends/types/StoryMgrEventType";
import { StoryMgr } from "../story/StoryMgr";
import { GuideModule } from "./GuideModule";
import { GuideTouchAreaRect, IGuideTouchArea } from "./GuideTouchArea";
import { GuideStepVo } from "./vos/GuideStepVo";

const GUIDE_MOVE_TIME = 0.2;
// const GUIDE_REPLACE_TIME = 0.6;


interface IGuideEffectData{
    flowID : number,
    stepID : number,
    passTime: number,
    stepVo ?: GuideStepVo,
    touchArea: IGuideTouchArea,
    touchFaildCount: number,
}

/**
 * 新手
 */
@RefClass
export class GuideView extends BaseView {

    public guideEffect :IGuideEffectData;

    private node_showzhi_template : cc.Node;
    private node_guangquan_template : cc.Node;
    private node: cc.Node;
    private shellNode: cc.Node;
    private skip_btn: GameButton;

    private tip1_root: cc.Node;
    private tip1_lb: cc.Label;
    // private tip2_template: cc.Node;
    private _deleyHandle = undefined;

    private _debugRender: cc.Graphics;
    private _needStep : boolean = false;

    private _isDebug : boolean = false;
    private _node_guangquan_2 : cc.Node;

    constructor() {
        super();
        this.skinName = "guide/prefabs/guide_view"
        this.guideEffect = undefined
        this.isBlockInputEvents = false;
        this.alwaysCache = true;
        this.isPlayDefaultCloseSound = false;
    }

    public init(root: cc.Node) {
        super.init(root);

        let widget = this.root.getComponent(cc.Widget);
        if (widget) {
            widget.top = 0;
            widget.bottom = 0;
        }

        this.node_showzhi_template = this.ResBase.getNode("node_shouzhi")
        this.node_guangquan_template = this.ResBase.getNode("node_guangquan")
        this.skip_btn = this.ResBase.getComponent("skip_btn", GameButton);
        this.node = this.ResBase.getNode("guide_view")
        this.shellNode = this.ResBase.getNode("shell")
        this.tip1_root = this.ResBase.getNode("tips1")
        this.tip1_lb = this.ResBase.getComponent("lb_tip1", cc.Label);
        this._debugRender = this.ResBase.getComponent("node_touch_debug", cc.Graphics)
        // this._node_guangquan_2 = cc.instantiate(this.node_guangquan_template);
        this._node_guangquan_2 = this.ResBase.getNode("node_guangquan2")
        
    }

    public setV(x:number, y:number) {
        let stepVo = this.getStepVo();
        let guideEffect: IGuideEffectData = this.getEffect(stepVo);
        this.updateGuideEffect(guideEffect);
        guideEffect.touchArea = new GuideTouchAreaRect(cc.v2(x, y), 0, 0);

        this.updateGuideEffect(guideEffect);
    }

    public addEvents(){

        this.node.on(cc.Node.EventType.TOUCH_START, this.onClick, this);
        //TODO 另类方式实现触摸劫持
        var _touchStartHandler = function (touch, event) {
            // console.log("点击了");
            if(this.guideEffect){
                var pos = this.node.convertTouchToNodeSpaceAR(touch)
                if(this.guideEffect.touchArea.touchIn(pos)){
                    //点中
                    this.onClick();
                    return false;
                }else{
                    this.guideEffect.touchFaildCount++;
                    if(this.guideEffect.isFource && this.guideEffect.touchFaildCount > 10){
                        this.skip_btn.node.active = true
                    }

                    let stepVo = this.getStepVo();
                    if (this.guideEffect.stepVo != stepVo) {
                        this.updateGuideEffect(this.getEffect(stepVo));
                    } else {
                        let area = this.getTouchArea(stepVo);
                        if (cc.Vec2.distance(this.guideEffect.touchArea.orginPos(), area.orginPos()) > 0) {
                            this.updateGuideEffect(this.getEffect(stepVo));
                        }
                    }
                    this.touchOutEffect();
                }
            }
            return true;
        };
        (<any>this.node)._touchListener.onTouchBegan = _touchStartHandler.bind(this);

       

        // var _touchEndHandler = function (touch, event) {
        //     let tunshi = true;
        //     if(this.guideEffect){
        //         var pos = this.node.convertTouchToNodeSpaceAR(touch)
        //         if(this.guideEffect.touchArea.touchIn(pos)){
        //             //点中
        //             this.onClick();
        //             // tunshi = false;
        //             // UIMgr.Ins.root.dispatchEvent(event);
        //         }
        //         if(tunshi){
        //             event.stopPropagationImmediate();
        //         }
        //     }
        // };
        // (<any>this.node)._touchListener.onTouchCancelled = _touchEndHandler.bind(this);

        this.skip_btn.addListener(BtnEventType.OnTouchTap, this.onSkip, this);
        StoryMgr.Ins.addListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);
    }

    public removeEvents(){
        this.node.off(cc.Node.EventType.TOUCH_START, this.onClick, this);
        this.skip_btn.removeListener(BtnEventType.OnTouchTap, this.onSkip, this);
        StoryMgr.Ins.removeListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);
    }

    public onClick(){
        if(this.guideEffect){
            GuideModule.Ins.markStep(this.guideEffect.flowID,  this.guideEffect.stepID);
            this._needStep = false;
        }
    }

    public show(){
        super.show();
    }

    public onStoryEnd(target, args: any[]){
        let storyID = args[0];
        if(storyID && this.guideEffect){
            GuideModule.Ins.markStep(this.guideEffect.flowID,  this.guideEffect.stepID);
            this._needStep = false;
            // this.close();
        }
    }

    public initRunData(){

        let size = cc.view.getDesignResolutionSize()
        // let frame = cc.view.getDesignResolutionSize();
        // console.log("窗口大小", size.width, size.height, frame.width, frame.height);
        this.node.setContentSize(size);
        this.updateWidget();
        
        // let flowLst = GuideModule.Ins.doingFlow;
        this.skip_btn.node.active = false;
        if(this._deleyHandle){
            clearTimeout(this._deleyHandle)
            this._deleyHandle = undefined
        }

        if(!this.node.parent){
            setTimeout(()=>{
                this.initRunData()
            }, 200);
        }else{
            let stepVo = this.getStepVo();
            let guideEffect: IGuideEffectData = this.getEffect(stepVo);
            this.updateGuideEffect(guideEffect);
        }
    }

    private updateGuideEffect(guideEffect:IGuideEffectData) {
        this.updateGuideMask(guideEffect);
        this.updateFinger(guideEffect);
        // this.updateCircle(guideEffect);
        this.updateTips(guideEffect);
        // this.updateTips2(guideEffect);
        // this.updateStory(guideEffect);
        this.doOperation(guideEffect);

        this.guideEffect = guideEffect;

        this._node_guangquan_2.active = false;
        
        if(this.guideEffect){
            this._needStep = true;
            if(this._isDebug)
                this.guideEffect.touchArea.debug(this._debugRender);
        }else{
            this._needStep = false;
            this._debugRender.clear();
        }
    }

    private getStepVo():GuideStepVo {
        let flowLst = GuideModule.Ins.doingFlow;
        for (let i = 0; i < flowLst.length; i++) {
            let flowVo = flowLst[i];
            let step = flowVo.getCurStep();
            if(step){
                //只处理一个step
                return step;
            }
        }

        return null;
    }

    public getEffect(step: GuideStepVo): IGuideEffectData {
        return {
            flowID: step.flowId,
            stepID: step.id,
            passTime: new Date().getTime() + GUIDE_MOVE_TIME * 1000,
            stepVo: step,
            touchArea: this.getTouchArea(step),
            touchFaildCount: 0,
        }
    }

    private getTouchArea(step: GuideStepVo):IGuideTouchArea {
        let area :IGuideTouchArea;
        if(step.toucharea == ""){
            // let oldPos = cc.v2(0,0)
            if(this.guideEffect?.touchArea){
                // oldPos = this.guideEffect.touchArea.orginPos();
                area = new GuideTouchAreaRect(this.guideEffect.touchArea.orginPos(),0,0);
            } else {
                let size = cc.view.getVisibleSize();
                area = new GuideTouchAreaRect(cc.v2(-size.width*0.5,-size.height*0.5), size.width, size.height);
            }
            // area = new GuideTouchAreaRect(oldPos,0,0);
            area.valid = false;
        }else{
            area = GuideModule.Ins.runOperation(step.toucharea) as IGuideTouchArea ;
        }
        
        if (area != null) {
            area.transform(this.node, step.offset);
            LogMgr.log("指引位置 ==>", this.node.getContentSize(), area.toString());
        }
        
        return area;
    }

    /**显示强指引遮罩 */
    public updateGuideMask(data :IGuideEffectData) {
        // if(show){
            // let r = data.touchCircle.radius
            // this.shellNode.active = true;
            // this.shellNode.position = cc.v3(data.touchCircle.pos);
            // this.shellNode.scale = r/22;
        // }else{
            this.shellNode.active = false;
        // }
    }

    public doOperation(data: IGuideEffectData){
        if(data && data.stepVo && data.stepVo.operation != ""){
            GuideModule.Ins.runOperation(data.stepVo.operation);
        }
    }


   /** 加指引控件 */
    private updateFinger(data: IGuideEffectData){
        let node_circle = this.node_guangquan_template;
        let node = this.node_showzhi_template;
        if (data == null || data.stepVo == null || data.touchArea == null || data.touchArea.valid == null) {
            cc.Tween.stopAllByTarget(node);
            node.active = false;
            node_circle.active = false;
            return;
        }

        let step = data.stepVo;
        let pos =  cc.v3(data.touchArea.getCenter());
        let angle = 335;

        if (pos.y <= -250) {
            angle = 200;

            if (pos.x > 600) {
                angle = 150;
            }
        }
        
        let radians = angle * Math.PI / 180;
        let offsetRate = -30;
        let offset = cc.v3(Math.sin(radians) * offsetRate, Math.cos(radians) * offsetRate)
        // LogMgr.logWarning("上次位置 node position", node.x, node.y);
        
        let speed = 2000;
        let distance = cc.Vec3.distance(node.position, pos);
        let time = distance / speed;

        switch (step.guideType) {
            case 1:
            case 2:
            case 3:
                node.active = true;
                cc.Tween.stopAllByTarget(node);
                // cc.tween(node).to(time, {position:pos, angle:angle}, EaseUtils.GetEaseData(EaseType.OutCirc))
                cc.tween(node).to(time, {position:pos, angle:-angle}, EaseUtils.GetEaseData(EaseType.OutCirc))
                .call(()=>{
                    node_circle.position = pos;
                    node_circle.active = true;

                    cc.Tween.stopAllByTarget(node);

                    cc.tween(node).repeatForever(cc.tween(node).to(0.4, {position:pos.add(offset)}, EaseUtils.GetEaseData(EaseType.OutCirc)).to(0.1, {position:pos}, EaseUtils.GetEaseData(EaseType.InCirc)))
                    .start();

                }, this)
                .start();

                break;
            default:
                //默认不显示
                node.stopAllActions();
                node.active = false;
                node_circle.active = false;

                break;
        }
    }

    /** 加指引控件 */
    // private updateCircle(data: IGuideEffectData){
    //     let show = false;
    //     let node = this.node_guangquan_template;
    //     if(data && data.stepVo){
    //         let step = data.stepVo;
    //         if(step.guideType == 2){
    //             show = true;
    //             let pos =  cc.v3(data.touchArea.getCenter());
    //             node.position = pos;
    //         }
    //     }
    //     if(!show){
    //         node.position = cc.v3(-3000, -3000,0);
    //     }
    // }

    /**为控件添加提示框效果 */
    public updateTips(data: IGuideEffectData){
        let pos : cc.Vec3 = cc.v3(-3333,-3333,0);
        let node = this.tip1_root;
        if(data && data.stepVo){
            let step = data.stepVo;
            if(step.tips[0] != undefined){
                pos =  cc.v3(data.touchArea.getCenter());
                if (step.tips[2]) {
                    pos.addSelf(cc.v3(step.tips[2][0], step.tips[2][1], 0));
                }
                this.tip1_lb.string = step.tips[1];
                // let cmp = node.getComponent(GuideTips1)
                // if(cmp){
                //     cmp.tip_str = step.tips[1];
                //     cmp.dir = step.tips[0];
                //     cmp.updateTips();
                // }
            }
        }
        node.position = pos;
    }

    /**有女人的提示框 */
    // public updateTips2(params) {
    // }
        
    // public updateStory(data: IGuideEffectData):boolean {
    //     if(data && data.stepVo && data.stepVo.storyID>0){
    //         if(!this.guideEffect || this.guideEffect.stepVo.storyID != data.stepVo.storyID){
    //             StoryMgr.Ins.playStory(data.stepVo.storyID);
    //         }
    //     }
    // }

    private touchOutEffect(){
        if(this.guideEffect?.touchArea.valid){
            if (this.shellNode.active) {
                return;
            }
            let pos = this.guideEffect.touchArea.getCenter()
            this.shellNode.position = cc.v3(pos);
            this.shellNode.active = true;
            this.shellNode.opacity = 0;
            this._node_guangquan_2.active = true;
            this._node_guangquan_2.position = cc.v3(pos);
            this._node_guangquan_2.getComponent(GameSpine).play("common_zhiyinquan", false, true);
            this.shellNode.stopAllActions();
            cc.tween(this.shellNode)
            .to(0.3, { opacity : 255})
            // .delay(0.6)
            // .to(0.1, { opacity : 0})
            // .call(()=>{
            //     this.shellNode.active = false;
            // })
            .start();
            // this._node_guangquan_2.stopAllActions();
            // cc.tween(this._node_guangquan_2)
            // .delay(0.8)
            // .call(()=>{
            //     this._node_guangquan_2.active = false;
            // })
            // .start();
        }
    }

    public onSkip(){
        let flowLst = GuideModule.Ins.doingFlow;
        for (let i = 0; i < flowLst.length; i++) {
            let flowVo = flowLst[i];
            GuideModule.Ins.setGuideInfo(flowVo.id);
        }
        this.close();
    }


    private doStep(){
        if(this._needStep && this.guideEffect){
            GuideModule.Ins.markStep(this.guideEffect.flowID,  this.guideEffect.stepID);
            this._needStep = false;
        }
    }


    public onClose(){
        if(this._deleyHandle){
            clearTimeout(this._deleyHandle)
            this._deleyHandle = undefined
        }

        if(this._needStep && this.guideEffect){
            GuideModule.Ins.markStep(this.guideEffect.flowID,  this.guideEffect.stepID);
            this._needStep = false;
        }

        if(this.shellNode){
            this.shellNode.stopAllActions();
        }

        if(this._node_guangquan_2){
            this._node_guangquan_2.stopAllActions();
        }

        if (this.node_showzhi_template != null) {
            cc.Tween.stopAllByTarget(this.node_showzhi_template);
        }
        

        this.doStep();
        this.guideEffect = undefined;
        super.onClose();
    }
}
