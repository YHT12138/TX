using System;

[Serializable]
public class CameraCloseupVo : BaseBtNodeVo
{
    public String cameraCloseupName;
    public PlayRuleType playRuleType;
    public CameraCloseupType cameraEffectType;
    public VisibleType darkSceneVisibleType;
    public String skillEffect;
    public Int32 virtualCameraIndex;
    public Boolean needChangeLayer;
}