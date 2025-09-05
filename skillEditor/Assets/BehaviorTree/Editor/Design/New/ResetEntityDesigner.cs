using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Decorator(102, "ResetEntityDesigner", "ResetEntityDesigner", (int)EditorType.Skill)]
    [Serializable]
    public class ResetEntityDesigner : BaseActionNodeDesigner
    {
        public ResetEntityBtNodeVo NodeVo = new ResetEntityBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间:", GUILayout.Width(85));
            this.NodeVo.Time = EditorGUILayout.FloatField(this.NodeVo.Time);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return NodeVo;
        }
    }
}