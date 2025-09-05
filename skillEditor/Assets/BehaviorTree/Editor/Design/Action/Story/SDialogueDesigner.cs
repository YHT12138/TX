using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(37, "对白", "对白，内容ID对应配置表 t_story_sub 中的 id", (int)EditorType.Story)]
    [Serializable]
    public class SDialogueDesigner : BaseActionNodeDesigner
    {
        public SDialogueBtNodeVo NodeVo = new SDialogueBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("内容ID:", GUILayout.Width(85));
            this.NodeVo.ContentId = int.Parse(EditorGUILayout.TextField(this.NodeVo.ContentId.ToString())) ;
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("首句对话:", GUILayout.Width(85));
            this.NodeVo.IsFirst = EditorGUILayout.Toggle(this.NodeVo.IsFirst);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("末句对话:", GUILayout.Width(85));
            this.NodeVo.IsLast = EditorGUILayout.Toggle(this.NodeVo.IsLast);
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
