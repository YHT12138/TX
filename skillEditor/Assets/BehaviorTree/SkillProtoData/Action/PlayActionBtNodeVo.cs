using System;

[Serializable]
public class PlayActionBtNodeVo : BaseActionBtNodeVo
{
    //��������
    public string Action;
    //��������
    public float TimeScale = 1;
    //混合系数
    public float Mix = 0;
    //�Ƿ�ѭ��
    public bool IsLoop = false;
    //����������
    public bool IsReset;
}