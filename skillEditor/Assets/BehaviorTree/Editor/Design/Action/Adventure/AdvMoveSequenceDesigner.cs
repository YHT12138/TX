using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(39, "角色/按顺序移动", "角色按事件id顺序移动", (int)EditorType.Story)]
    [Serializable]
    public class AdvMoveSequenceDesigner : BaseActionNodeDesigner
    {
        public AdvMoveSequenceBtNodeVo NodeVo = new AdvMoveSequenceBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("事件ID:", GUILayout.Width(60));
            this.NodeVo.EventID = EditorGUILayout.TextField(this.NodeVo.EventID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("停止位置:", GUILayout.Width(60));
            this.NodeVo.Pos = EditorGUILayout.TextField(this.NodeVo.Pos);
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
