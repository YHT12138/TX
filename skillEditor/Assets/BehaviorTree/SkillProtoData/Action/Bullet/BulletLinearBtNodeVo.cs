using System;
using UnityEngine;

[Serializable]
public class BulletLinearBtNodeVo : BaseBulletIBtNodeVo
{
    //子弹路径
    public string BulletEffectPath;
    //子弹层级
    public EffectLayerBtType BulletEffectLayerType;
    //子弹速度
    public float Speed = 500;
    //子弹开始偏移
    public Vector3 BulletStartOffset;
    //子弹开始朝向
    public BulletFaceTargetBtType BulletStartFaceTargetType = BulletFaceTargetBtType.Self;
    //子弹结束偏移
    public Vector3 BulletEndOffset;
    //子弹结束朝向
    public BulletFaceTargetBtType BulletEndFaceTargetType = BulletFaceTargetBtType.Target;
    //子弹缩放比例
    public float BulletEffectScale = 1;
    //子弹长度
    public float BulletEffectLenth = 0;
    //子弹特效速率
    public float BulletSpeedRate = 1;

    //子弹飞行缓动
    public EaseType Ease = EaseType.Linear;
    //是否抛物线
    public bool IsParabola;
    //抛物线高度
    public float ParabolaHeight;
    //是否贝尔塞曲线
    public bool IsBezier = false;
    //贝尔塞曲线偏移值
    public Vector3 BezierOffset = Vector3.zero;
    //是否随机贝尔塞曲线
    public bool IsRandomBezier = false;
    //随机贝尔塞曲线偏移值
    public Vector3 BezierRandomOffset = Vector3.zero;
    //子弹音效
    public string BulletSound;
}