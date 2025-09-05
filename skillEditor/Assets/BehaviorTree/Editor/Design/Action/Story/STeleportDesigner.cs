using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(47, "角色/瞬时移动", "使角色瞬间移动", (int)EditorType.Story)]
    [Serializable]
    public class STeleportDesigner : BaseActionNodeDesigner
    {
        public STeleportBtNodeVo NodeVo = new STeleportBtNodeVo();
    
        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("事件/NPC ID:", GUILayout.Width(80));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间:", GUILayout.Width(80));
            this.NodeVo.Duration = EditorGUILayout.FloatField("", this.NodeVo.Duration);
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
