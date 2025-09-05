/**
 * @description: 
 * @author: Zeros
 */
// import { EaseUtils } from "../../../../Framework/view/utils/EaseUtils";
// import { EaseType } from "../../../../Framework/view/types/EaseType";
// import { ResBase } from "../../../../Framework/view/ResBase";
// import { NodeUtils } from "../../../../Framework/utils/NodeUtils";
// import { HeroType } from "../../../../Game/module/HeroModule/types/HeroType";
// import { HeroHeadSkinComponent } from "../../../../Game/view/ChressView/HeadState/HeroHeadSkinComponent";
// import { TimeMgr } from "../../../../time/TimeMgr";
// import { AudioMgr } from "../../../../audio/AudioMgr";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BaseEffect } from "./BaseEffect";

@RefClass
export class SuperYellSkillEffect extends BaseEffect
{
    // private m_Role:Node;
    // private m_HeadSkin:HeroHeadSkinComponent;
    // private m_NameNode:Node;
    // private m_NameLabel:cc.Label;
    // private m_LevelFlagLabel:cc.Label;
    // private m_RoleTween:cc.Tween<Node>;
    // private m_NameTween:cc.Tween<Node>;
    // private m_IsStart:boolean = false;
    // private m_HeroType:HeroType;
    // private m_SkillName:string;
    // private m_Level:number;

    // private m_StayTimerId:number = 0;
    // private m_Phase:number = 0;

    
    // /**
    //  * @description: 开始播放
    //  * @param duration 持续时间
    //  * @param type 英雄类型
    //  * @param skillName 文本
    //  * @param args 参数
    //  */
    // public Play(duration:number = 5, level:number,  ...args:any[])
    // {
    //     this.m_Duration = duration;
    //     this.m_Level = level;
    //     this.m_HeroType = args[0];
    //     this.m_SkillName = args[1];
    //     this.m_Args = args;
    //     this.m_IsStart = true;

        
        
    //     if (this.m_Effect != null)
    //     {
    //         AudioMgr.Ins.PlaySound("Battle_SuperPower");
    //         this.m_HeadSkin.HeroType = this.m_HeroType;
    //         this.m_NameLabel.string = this.m_SkillName;

    //         this.ClearTween();

    //         let startTime = 0.15;
    //         let stayTime = this.m_Duration;
    //         this.m_Phase = 0;

    //         if (this.m_Level > 1)
    //         {
    //             this.m_Particle.node.active = true;
    //             this.m_LevelFlagLabel.string = "无双技";
    //         }
    //         else
    //         {
    //             this.m_Particle.node.active = false;
    //             this.m_LevelFlagLabel.string = "必杀技";
    //         }

    //         this.m_Role.opacity = 0;
    //         this.m_Role.position = new cc.Vec3(-150, 0, 0);
    //         this.m_RoleTween = cc.tween(this.m_Role);
    //         this.m_RoleTween.to(startTime, {position:new cc.Vec3(0, 0, 0), opacity:255}, EaseUtils.GetEaseData(EaseType.OutCirc));
    //         // this.m_RoleTween.delay(stayTime);
    //         // this.m_RoleTween.to(endTime, {position:new cc.Vec3(150, 0, 0), opacity:0}, EaseUtils.GetEaseData(EaseType.OutCirc));
    //         this.m_RoleTween.by(5, {x:100});
    //         this.m_RoleTween.start();

    //         this.m_NameNode.position = new cc.Vec3(-450, 0, 0);
    //         this.m_NameNode.opacity = 0;
    //         this.m_NameTween = cc.tween(this.m_NameNode);
    //         this.m_NameTween.delay(0.1);
    //         this.m_NameTween.to(startTime, {position:new cc.Vec3(0, 0, 0),opacity:255},EaseUtils.GetEaseData(EaseType.OutCirc));
    //         this.m_NameTween.by(5, {x:100});
    //         // this.m_NameTween.delay(stayTime - 0.1);
    //         // this.m_NameTween.to(endTime, {position:new cc.Vec3(100, 0, 0),opacity:0},EaseUtils.GetEaseData(EaseType.OutCirc));
    //         // this.m_NameTween.to(3, {position:new cc.Vec3(50, 0, 0),opacity:255});
    //         // this.m_NameTween.call(this.NameTweenDoneHandler.bind(this));
    //         this.m_NameTween.call(this.NameTweenDoneHandler.bind(this));
    //         this.m_NameTween.start();

    //         // this.StartDuration(this.m_Duration + 0.3);

    //         this.m_StayTimerId = TimeMgr.Ins.CallLater(this.m_Duration, this.PlayEnd.bind(this));
    //     }
    // }

    // public PlayEnd()
    // {
    //     if (this.m_Phase == 1)
    //         return;

    //     this.m_Phase = 1;
        
    //     this.ClearStayTimer();
    //     this.ClearTween();

    //     this.m_RoleTween = cc.tween(this.m_Role);
    //     this.m_RoleTween.to(0.15, {position:new cc.Vec3(150, 0, 0), opacity:0}, EaseUtils.GetEaseData(EaseType.OutCirc));
    //     this.m_RoleTween.call(this.RoleTweenDoneHandler.bind(this));
    //     this.m_RoleTween.start();

    //     this.m_NameTween = cc.tween(this.m_NameNode);
    //     this.m_NameTween.to(0.15, {position:new cc.Vec3(100, 0, 0),opacity:0},EaseUtils.GetEaseData(EaseType.OutCirc));
    //     this.m_NameTween.call(this.NameTweenDoneHandler.bind(this));
    //     this.m_NameTween.start();

    //     this.StartDuration(0.2);
    // }

    // private RoleTweenDoneHandler()
    // {
    //     this.m_RoleTween = null;
    // }
    // private NameTweenDoneHandler()
    // {
    //     this.m_NameTween = null;
    // }

    // private ClearTween()
    // {
    //     if (this.m_RoleTween != null)
    //     {
    //         this.m_RoleTween.stop();
    //         this.m_RoleTween = null;
    //     }

    //     if (this.m_NameTween != null)
    //     {
    //         this.m_NameTween.stop();
    //         this.m_NameTween = null;
    //     }
    // }

    // private ClearStayTimer()
    // {
    //     if (this.m_StayTimerId > 0)
    //     {
    //         TimeMgr.Ins.remove(this.m_StayTimerId);
    //         this.m_StayTimerId = 0;
    //     }
    // }

    // public stop()
    // {
    //     this.m_IsStart = false;
    //     this.ClearTween();
    //     this.ClearStayTimer();

    //     super.stop();
    // }

    // /**
    //  * @description: 发送完成事件
    //  * @param isRecover 是否自动回收
    //  */
    // protected SendCompleteEvent(isRecover:boolean = true)
    // {
    //     if (this.m_Phase == 0)
    //     {
    //         this.PlayEnd();
    //     }
    //     else
    //     {
    //         super.SendCompleteEvent(isRecover);
    //     }
    // }

    // /**
    //  * @description: 更新资源状态
    //  * @param prefab
    //  * @return: 
    //  */
    // protected UpdateResState(prefab:any)
    // {
    //     super.UpdateResState(prefab);
    //     this.m_Root.anchorY = 0;
    //     NodeUtils.AddWidget(this.m_Root, 0, 0, 0, 0);
    //     this.m_Particle = ResBase.getNode(this.m_Effect, "Particle").getComponent(ParticleSystem);
    //     this.m_HeadSkin = ResBase.getNode(this.m_Effect, "Role").getComponent(HeroHeadSkinComponent);
        
    //     this.m_Role = ResBase.getNode(this.m_Effect, "Role");
    //     this.m_NameNode = ResBase.getNode(this.m_Effect, "SkillNameInfo");
    //     this.m_NameLabel = ResBase.getNode(this.m_NameNode, "SkillName").getComponent(cc.Label);
    //     this.m_LevelFlagLabel = ResBase.getNode(this.m_NameNode, "Flag").getComponent(cc.Label);

    //     if (this.m_IsStart)
    //     {
    //         let args = this.m_Args.concat();
    //         args.splice(0, 0, this.m_Duration, this.m_Level);
    //         this.Play.apply(this, args);
    //     }
    // }
}