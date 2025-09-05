using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(100, "看向方向", "看向方向", (int)EditorType.Skill)]
    [Serializable]
    public class LookAtDirectionDesigner : BaseActionNodeDesigner
    {

        public LookAtDirectionVo NodeVo = new LookAtDirectionVo();
        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);
            
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("类型:", GUILayout.Width(60));
            NodeVo.Direction = (DirectionType)EditorGUILayout.EnumPopup(NodeVo.Direction);
            EditorGUILayout.EndHorizontal();

            
            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
            
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return NodeVo;
        }
    }
}