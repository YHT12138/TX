using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(36, "角色/冒泡对话", "冒泡对话，内容ID对应配置表 t_story_sub 中的 id", (int)EditorType.Story)]
    [Serializable]
    public class STalkDesigner : BaseActionNodeDesigner
    {
        public STalkBtNodeVo NodeVo = new STalkBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("冒泡时间:", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("内容ID:", GUILayout.Width(80));
            this.NodeVo.ContentID = int.Parse(EditorGUILayout.TextField(this.NodeVo.ContentID.ToString()));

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
