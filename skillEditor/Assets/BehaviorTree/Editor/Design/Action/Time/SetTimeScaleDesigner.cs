using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(10, "时间/设置TimeScale", "设置TimeScale，达到动作变慢的效果", (int)EditorType.Skill)]
    [Serializable]
    public class SetTimeScaleDesigner : BaseActionNodeDesigner
    {
        public SetTimeScaleBtNodeVo NodeVo = new SetTimeScaleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("持续时间(秒):", GUILayout.Width(80));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            GUILayout.Space(10);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("Scale:", GUILayout.Width(80));
            this.NodeVo.TimeScale = EditorGUILayout.Slider(this.NodeVo.TimeScale, 0.3f, 2f);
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
