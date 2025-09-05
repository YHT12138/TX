using System;

[Serializable]
public class CameraShakeBtNodeVo : BaseActionBtNodeVo
{
    //震动幅度
    public float Range = 50;
    //震动次数
    public int Count = 3;
    //衰减系数(值范围 1 - 3，值越大衰减幅度越大)
    public int Decay = 2;
}