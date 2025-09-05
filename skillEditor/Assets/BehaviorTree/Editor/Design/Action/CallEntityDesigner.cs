using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(21, "召唤", "技能召唤", (int)EditorType.Skill)]
    [Serializable]
    public class CallEntityDesigner : BaseActionNodeDesigner
    {
        public CallEntityBtNodeVo NodeVo = new CallEntityBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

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
