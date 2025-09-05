using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(1, "移动/移动到->", "查找技能效果对应的目标，并移动到指定的目标", (int)EditorType.Skill)]
    [Serializable]
    public class MoveToDesigner : BaseActionNodeDesigner
    {
        public MoveToBtNodeVo NodeVo = new MoveToBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("移动速度:", GUILayout.Width(80));
            this.NodeVo.Speed = EditorGUILayout.FloatField(this.NodeVo.Speed);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("目标类型:", GUILayout.Width(80));
            this.NodeVo.Type = (MoveToBtType)EditorGUILayout.EnumPopup(this.NodeVo.Type);
            GUILayout.EndHorizontal();

            if (this.NodeVo.Type == MoveToBtType.Target)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("目标效果:", GUILayout.Width(80));
                this.NodeVo.TargetAffectId = EditorGUILayout.TextField(this.NodeVo.TargetAffectId);
                GUILayout.EndHorizontal();
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("偏移:", GUILayout.Width(80));
            this.NodeVo.Offset = EditorGUILayout.Vector3Field("", this.NodeVo.Offset);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("小于偏移时跳过:", GUILayout.Width(120));
            this.NodeVo.IsSkipWhenLessOffset = EditorGUILayout.Toggle("", this.NodeVo.IsSkipWhenLessOffset);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();

        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}
