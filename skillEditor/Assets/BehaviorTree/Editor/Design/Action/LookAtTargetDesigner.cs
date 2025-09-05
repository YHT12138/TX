using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(6, "看向目标", "看向技能效果的目标", (int)EditorType.Skill)]
    [Serializable]
    public class LookAtTargetDesigner : BaseActionNodeDesigner
    {
        public string skillEffect;

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("技能效果:", GUILayout.Width(60));
            skillEffect = EditorGUILayout.TextField(skillEffect);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            LookAtTargetVo vo = new LookAtTargetVo();
            vo.Id = this.Id;
            // vo.Name = this.Name;

            vo.skillEffect = skillEffect;

            return vo;
        }
    }
}
