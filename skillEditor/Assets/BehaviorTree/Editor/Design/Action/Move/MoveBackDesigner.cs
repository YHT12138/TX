using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(1, "移动/回到位置", "查找技能效果对应的目标，并移动到指定的目标", (int)EditorType.Skill)]
    [Serializable]
    public class MoveBackDesigner : BaseActionNodeDesigner
    {
        public MoveBackBtNodeVo NodeVo = new MoveBackBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("移动速度:", GUILayout.Width(80));
            this.NodeVo.Speed = EditorGUILayout.FloatField(this.NodeVo.Speed);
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
