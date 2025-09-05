using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(45, "摄像机/镜头缩放", "镜头缩放", (int)EditorType.Story)]
    [Serializable]
    public class SCameraScaleDesigner : BaseActionNodeDesigner
    {
        public SCameraScaleBtNodeVo NodeVo = new SCameraScaleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("缩放:", GUILayout.Width(80));
            this.NodeVo.Scale = EditorGUILayout.FloatField("", this.NodeVo.Scale);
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
