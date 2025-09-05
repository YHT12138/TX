using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(42, "摄像机/开始跟随", "开始跟随", (int)EditorType.Story)]
    [Serializable]
    public class SCameraStartFollowDesigner : BaseActionNodeDesigner
    {
        public SCameraStartFollowBtNodeVo NodeVo = new SCameraStartFollowBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("等待时间(秒):", GUILayout.Width(85));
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
