using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using System;
using System.Xml.Serialization;
using UnityEditor;
//using Rect = BT.Rect;

namespace BT
{
    #region 组合节点
    [XmlInclude(typeof(RandomNodeDesigner))]
    [XmlInclude(typeof(ParallelNodeDesigner))]
    [XmlInclude(typeof(SequenceNodeDesigner))]
    [XmlInclude(typeof(HitNodeDesigner))]
    [XmlInclude(typeof(SyncRunNodeDesigner))]
    [XmlInclude(typeof(SelectorNodeDesigner))]
    #endregion

    #region 修饰节点
    [XmlInclude(typeof(DelayNodeDesigner))]
    [XmlInclude(typeof(TrueNodeDesigner))]
    #endregion

    #region 行为节点
    [XmlInclude(typeof(PlayActionDesigner))]
    [XmlInclude(typeof(BulletLinearDesigner))]
    [XmlInclude(typeof(BulletImmediatelyDesigner))]
    [XmlInclude(typeof(BulletAimTargetDesigner))]
    
    [XmlInclude(typeof(LookAtTargetDesigner))]
    [XmlInclude(typeof(LookAtCoordDesigner))]
    [XmlInclude(typeof(WaitNodeDesigner))]
    //特效
    [XmlInclude(typeof(PlayEffectDesigner))]
    //移动
    [XmlInclude(typeof(MoveToDesigner))]
    [XmlInclude(typeof(MoveBackDesigner))]
    //相机
    [XmlInclude(typeof(CameraCloseupDesigner))]
    [XmlInclude(typeof(CameraShakeDesigner))]
    [XmlInclude(typeof(CameraAnimationDesigner))]

    //音效
    [XmlInclude(typeof(PlaySoundDesigner))]
    //检测单位死亡
    [XmlInclude(typeof(CheckDieDesigner))]
    //时间
    [XmlInclude(typeof(SetTimeScaleDesigner))]
    //单位显示状态
    [XmlInclude(typeof(SetUnitVisibleDesigner))]
    //聚焦
    [XmlInclude(typeof(FocusEntityDesigner))]

    //说话
    [XmlInclude(typeof(PlayYellSkillDesigner))]
    [XmlInclude(typeof(PlayNextSkillDesigner))]

    //
    [XmlInclude(typeof(CallEntityDesigner))]

    //剧情
    [XmlInclude(typeof(SCreateRoleDesigner))]
    [XmlInclude(typeof(SDialogueDesigner))]
    [XmlInclude(typeof(SMoveDesigner))]
    [XmlInclude(typeof(SOptDesigner))]
    [XmlInclude(typeof(SPlayActionDesigner))]
    [XmlInclude(typeof(SSetVisibleDesigner))]
    [XmlInclude(typeof(STalkDesigner))]
    [XmlInclude(typeof(STurnAroundDesigner))]
    [XmlInclude(typeof(SRemoveRoleDesigner))]
    
    [XmlInclude(typeof(SCameraForceDesigner))]
    [XmlInclude(typeof(SCameraMoveDesigner))]
    [XmlInclude(typeof(SCameraScaleDesigner))]
    [XmlInclude(typeof(SCameraShakeDesigner))]
    [XmlInclude(typeof(SCameraStartFollowDesigner))]
    [XmlInclude(typeof(SCameraStopFollowDesigner))]
    [XmlInclude(typeof(STeleportDesigner))]
    [XmlInclude(typeof(SMoveMajorRoleBtNodeParser))]


    // 冒险
    [XmlInclude(typeof(AdvMoveSequenceDesigner))]
    [XmlInclude(typeof(AdvTalkSequenceDesigner))]
    [XmlInclude(typeof(AdvStopTalkDesigner))]
    [XmlInclude(typeof(AdvNpcMoveDesigner))]

    #endregion

    #region 条件节点
    [XmlInclude(typeof(HasSkillEffectDesigner))]
    #endregion

    #region 新增
    [XmlInclude(typeof(LookAtDirectionDesigner))]
    [XmlInclude(typeof(RecordHitDesigner))]
    [XmlInclude(typeof(ResetEntityDesigner))]
    #endregion
    
    [System.Serializable]
    public abstract class BaseNodeDesigner
    {
        public int Id;
        public string Name;
        public string NameAdds;
        public Rect Position;
        public string Desc;
        [XmlIgnore]
        public BaseNodeDesigner parent;

        private Vector2 m_ScrollPosition;

        public virtual void DrawProperty(Rect rect)
        {
            this.m_ScrollPosition = EditorGUILayout.BeginScrollView(this.m_ScrollPosition);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("节点名称:", GUILayout.Width(60));
            Name = EditorGUILayout.TextField(Name);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("ID:", GUILayout.Width(60));
            EditorGUILayout.LabelField(Id.ToString());
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("节点类型:", GUILayout.Width(60));
            EditorGUILayout.LabelField(this.GetType().Name);
            GUILayout.EndHorizontal();

            EditorGUILayout.LabelField("描述:", GUILayout.Width(60));
            Desc = EditorGUILayout.TextArea(Desc, GUILayout.Height(50), GUILayout.Width(295));

            GUILayout.Space(10);
        }

        public abstract BaseBtNodeVo GetNodeData();
    }
}