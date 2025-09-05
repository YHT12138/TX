using System;
using UnityEngine;

[Serializable]
public class BulletAimTargetBtNodeVo : BaseBulletIBtNodeVo
{
    
    //特效偏移位置
    public Vector3 BulletStartOffset;
    //旋转角度
    public BulletFaceTargetBtType BulletStartFaceTargetType = BulletFaceTargetBtType.Self;
    //缩放
    public Vector3 BulletEndOffset;
    //播放速率
    public BulletFaceTargetBtType BulletEndFaceTargetType = BulletFaceTargetBtType.Target;

}