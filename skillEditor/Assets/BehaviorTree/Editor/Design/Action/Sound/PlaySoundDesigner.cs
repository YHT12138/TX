using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(20, "播放音效", "播放音效", (int)EditorType.Skill)]
    [Serializable]
    public class PlaySoundDesigner : BaseActionNodeDesigner
    {
        public PlaySoundBtNodeVo NodeVo = new PlaySoundBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("音效路径:", GUILayout.Width(60));
            this.NodeVo.Sound = EditorGUILayout.TextField(this.NodeVo.Sound);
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
