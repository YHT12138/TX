using System;
using UnityEngine;

[Serializable]
public class BaseBulletIBtNodeVo : BaseActionBtNodeVo
{
    //绑定的效果id
    public string AffectId;
    //是否触发伤害计算
    public bool IsTriggerAffect = true;
    //效果计算百分比
    public float AffectPercent = 1;
    //延迟触发伤害
    public float DelayTriggerTime = 0;

    //是否AOE
    public bool IsAoe;

    //分段伤害
    public bool IsTriggerMulti = false;
    //分段次数
    public int TiggerTimes = 2;
    //分段延迟
    public float TriggerInterval = 0.2f;

    //特效路径
    public string EffectPath;
    //特效所在层级
    public EffectLayerBtType EffectLayerType;
    //特效偏移位置
    public Vector3 EffectOffset;
    //旋转角度
    public float Rotate;
    //缩放
    public float Scale = 1;
    //播放速率
    public float SpeedRate = 1;
    //特效翻转
    public bool FlipX = false;
    public bool FlipY = false;

    //音效
    public string Sound;

    //是否触发震动
    public bool IsTriggerShake = false;
    //震动幅度
    public float ShakeRange = 50;
    //震动次数
    public int ShakeCount = 3;
    //衰减系数(值范围 1 - 3，值越大衰减幅度越大)
    public int ShakeDecay = 1;
    //震动持续时间
    public float ShakeDuration = 0.5f;

    //击退
    public bool IsHitback = false;
    //击退时间
    public float HitbackTime = 0.2f;
    //击退延迟时间
    public float HitbackDelayTime = 0.2f;
    //击退回退时间
    public float HitbackBackTime = 0.2f;
    //击退距离
    public int HitbackDistance = 100;
}