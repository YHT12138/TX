using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(45, "摄像机/聚焦", "聚焦", (int)EditorType.Story)]
    [Serializable]
    public class SCameraForceDesigner : BaseActionNodeDesigner
    {
        public SCameraForceBtNodeVo NodeVo = new SCameraForceBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("事件ID:", GUILayout.Width(60));
            this.NodeVo.EID = EditorGUILayout.TextField(this.NodeVo.EID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("移动时间:", GUILayout.Width(85));
            this.NodeVo.MoveTime = EditorGUILayout.FloatField(this.NodeVo.MoveTime);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("是否缩放镜头:", GUILayout.Width(60));
            this.NodeVo.IsScale = EditorGUILayout.Toggle(this.NodeVo.IsScale);
            GUILayout.EndHorizontal();

            if (this.NodeVo.IsScale)
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("缩放:", GUILayout.Width(85));
                this.NodeVo.Scale = EditorGUILayout.FloatField(this.NodeVo.Scale);
                GUILayout.EndHorizontal();

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("缩放时间:", GUILayout.Width(85));
                this.NodeVo.ScaleTime = EditorGUILayout.FloatField(this.NodeVo.ScaleTime);
                GUILayout.EndHorizontal();
            }

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("节点时间:", GUILayout.Width(85));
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
