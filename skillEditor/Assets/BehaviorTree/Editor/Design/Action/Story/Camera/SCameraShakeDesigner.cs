using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(44, "摄像机/震动", "震动", (int)EditorType.Story)]
    [Serializable]
    public class SCameraShakeDesigner : BaseActionNodeDesigner
    {
        public SCameraShakeBtNodeVo NodeVo = new SCameraShakeBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动幅度(px):", GUILayout.Width(85));
            this.NodeVo.Range = EditorGUILayout.FloatField(this.NodeVo.Range);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动次数:", GUILayout.Width(85));
            this.NodeVo.Count = EditorGUILayout.IntField(this.NodeVo.Count);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动衰减:", GUILayout.Width(60));
            this.NodeVo.Decay = (int)EditorGUILayout.Slider((int)this.NodeVo.Decay, 1, 3);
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
