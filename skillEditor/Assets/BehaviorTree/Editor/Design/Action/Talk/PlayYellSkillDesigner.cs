using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(3, "说话/喊技能名", "喊技能名", (int)EditorType.Skill)]
    [Serializable]
    public class PlayYellSkillDesigner : BaseActionNodeDesigner
    {
        public PlayYellSkillBtNodeVo NodeVo = new PlayYellSkillBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);
            
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("动画停留时间(秒)", GUILayout.Width(90));
            this.NodeVo.PlayTime = EditorGUILayout.FloatField(this.NodeVo.PlayTime);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("聚焦类型:", GUILayout.Width(60));
            this.NodeVo.FocusType = (CoordType)EditorGUILayout.EnumPopup(this.NodeVo.FocusType);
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
