import { BaseActionBtNodeVo } from "../../base/BaseActionBtNodeVo";
import { EffectLayerBtType } from "../../../types/EffectLayerBtType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { List } from "../../../../../extension/basecore/List";
import { BattlePathUtils } from "../../../../../module/battle/utils/BattlePathUtils";

/**
 * @description: 
 * @author: Zeros
 */
 @RefClass
export class BaseBulletBtNodeVo extends BaseActionBtNodeVo
{
    //绑定的效果id
    public AffectId:string;
    //是否触发伤害计算
    public IsTriggerAffect:boolean;
    //效果计算百分比
    public AffectPercent:number;
    //延迟触发伤害
    public DelayTriggerTime:number;
    
    //AOE技能
    public IsAoe: boolean;

    //分段伤害
    public IsTriggerMulti : Boolean;
    //分段次数
    public TiggerTimes : number;
    //分段延迟
    public TriggerInterval : number;

    //特效路径
    public EffectPath:string;

    public EffectName:string;
    
    public IsRandomAnimation: boolean;
    //特效所在层级
    public EffectLayerType:EffectLayerBtType;
    //特效偏移位置
    public EffectOffset:cc.Vec3;
    //旋转角度
    public Rotate:number;
    //缩放
    public Scale:number;
    //特效翻转
    public FlipX : boolean;
    public FlipY : boolean;
    //忽略朝向
    public IgnoreFaceTo: boolean;
    //播放速率
    public SpeedRate:number;

    //音效
    public Sound:string;

    //是否触发震动
    public IsTriggerShake:boolean;
    //震动幅度
    public ShakeRange:number;
    //震动次数
    public ShakeCount:number;
    //衰减系数(值范围 1 - 3，值越大衰减幅度越大)
    public ShakeDecay:number;
    //震动持续时间
    public ShakeDuration:number;

    //击退
    public IsHitback : boolean;
    //击退时间
    public HitbackTime : number;
    //击退延迟时间
    public HitbackDelayTime : number;
    //击退回退时间
    public HitbackBackTime : number;
    //击退距离
    public HitbackDistance : number;

    //击飞
    public IsHitfly : number;
    //击飞时间
    public HitflyTime : number;
    //击飞延迟时间
    public HitflyDelayTime : number;
    //击飞回退时间
    public HitflyBackTime : number;
    //击飞距离
    public HitflyDistance : number;

    public collectRes(outlist : List<string>){
        if(this.EffectPath && this.EffectPath != ""){
            outlist.push(BattlePathUtils.getSkillEffectPath(this.EffectPath));
        }
    };
}