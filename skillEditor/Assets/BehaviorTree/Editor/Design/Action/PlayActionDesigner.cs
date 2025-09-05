using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(3, "播放动作", "播放动作编辑器的动作", (int)EditorType.Skill)]
    [Serializable]
    public class PlayActionDesigner : BaseActionNodeDesigner
    {
        public PlayActionBtNodeVo NodeVo = new PlayActionBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("动作:", GUILayout.Width(80));
            this.NodeVo.Action = EditorGUILayout.TextField(this.NodeVo.Action);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("速率:", GUILayout.Width(80));
            this.NodeVo.TimeScale = EditorGUILayout.FloatField(this.NodeVo.TimeScale);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("混合系数:", GUILayout.Width(80));
            this.NodeVo.Mix = EditorGUILayout.FloatField(this.NodeVo.Mix);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("循环播放:", GUILayout.Width(80));
            this.NodeVo.IsLoop = EditorGUILayout.Toggle("", this.NodeVo.IsLoop);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("结束后重置:", GUILayout.Width(80));
            this.NodeVo.IsReset = EditorGUILayout.Toggle("", this.NodeVo.IsReset);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("持续时间(秒)", GUILayout.Width(80));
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
