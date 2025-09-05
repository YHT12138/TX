using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(35, "角色/移动", "播放音效", (int)EditorType.Story)]
    [Serializable]
    public class SMoveDesigner : BaseActionNodeDesigner
    {
        public SMoveBtNodeVo NodeVo = new SMoveBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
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
