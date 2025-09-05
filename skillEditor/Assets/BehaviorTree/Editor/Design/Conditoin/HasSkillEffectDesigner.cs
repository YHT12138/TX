using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Condition(1, "是否存在技能效果", "如果存在效果返回子节点状态，否则返回Failed", (int)EditorType.Skill)]
    [Serializable]
    public class HasSkillEffectDesigner : BaseCondictionNodeDesigner
    {
        public HasSkillEffectVo NodeVo = new HasSkillEffectVo();
        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("技能效果:", GUILayout.Width(60));
            NodeVo.SkillEffect = EditorGUILayout.TextField(NodeVo.SkillEffect);
            GUILayout.EndHorizontal();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return NodeVo;
        }
    }
}
