using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Decorator(101, "RecordHitDesigner", "RecordHitDesigner", (int)EditorType.Skill)]
    [Serializable]
    public class RecordHitDesigner : BaseActionNodeDesigner
    {
        public RecordHitBtNodeVo NodeVo = new RecordHitBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            EditorGUILayout.LabelField("IsRecord:", GUILayout.Width(60));
            NodeVo.IsRecord = EditorGUILayout.Toggle("", NodeVo.IsRecord);
            EditorGUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("SkillEffect:", GUILayout.Width(80));
            this.NodeVo.SkillEffect = EditorGUILayout.TextField(this.NodeVo.SkillEffect);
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