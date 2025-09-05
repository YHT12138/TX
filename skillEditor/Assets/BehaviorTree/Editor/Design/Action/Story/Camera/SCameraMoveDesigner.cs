using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(45, "摄像机/镜头移动", "镜头移动", (int)EditorType.Story)]
    [Serializable]
    public class SCameraMoveDesigner : BaseActionNodeDesigner
    {
        public SCameraMoveBtNodeVo NodeVo = new SCameraMoveBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间:", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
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
