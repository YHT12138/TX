using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(33, "角色/设置可见状态", "设置可见状态", (int)EditorType.Story)]
    [Serializable]
    public class SSetVisibleDesigner : BaseActionNodeDesigner
    {
        public SSetVisibleBtNodeVo NodeVo = new SSetVisibleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色/事件ID(逗号分割):", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间:", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("是否可见:", GUILayout.Width(85));
            this.NodeVo.Value = EditorGUILayout.Toggle(this.NodeVo.Value);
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
