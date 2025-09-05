using System;
using UnityEngine;

[Serializable]
public class PlayEffectBtNodeVo : BaseActionBtNodeVo
{
    //��Ч·��
    public string EffectPath;
    //��Ч���ڲ㼶
    public EffectLayerBtType EffectLayerType;
    //��Чƫ��λ��
    public Vector3 EffectOffset;
    //λ������
    public EffectPositionBtType PositionType;
    //特效翻转
    public bool FlipX = false;
    public bool FlipY = false;
    //��ת
    public float Rotate;
    //����
    public float Scale = 1;
    //��������
    public float SpeedRate = 1;
    //��Ч
    public string Sound;
}