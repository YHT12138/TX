using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(32, "角色/播放动作", "播放动作", (int)EditorType.Story)]
    [Serializable]
    public class SPlayActionDesigner : BaseActionNodeDesigner
    {
        public SPlayActionBtNodeVo NodeVo = new SPlayActionBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("动作:", GUILayout.Width(80));
            this.NodeVo.Action = EditorGUILayout.TextField(this.NodeVo.Action);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("速率:", GUILayout.Width(85));
            this.NodeVo.TimeScale = EditorGUILayout.FloatField(this.NodeVo.TimeScale);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("是否循环:", GUILayout.Width(85));
            this.NodeVo.IsLoop = EditorGUILayout.Toggle(this.NodeVo.IsLoop);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("是否重置:", GUILayout.Width(85));
            this.NodeVo.IsReset = EditorGUILayout.Toggle(this.NodeVo.IsReset);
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
