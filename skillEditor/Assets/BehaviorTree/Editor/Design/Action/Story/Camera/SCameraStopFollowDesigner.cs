using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(43, "摄像机/停止跟随", "停止跟随", (int)EditorType.Story)]
    [Serializable]
    public class SCameraStopFollowDesigner : BaseActionNodeDesigner
    {
        public SCameraStopFollowBtNodeVo NodeVo = new SCameraStopFollowBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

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
