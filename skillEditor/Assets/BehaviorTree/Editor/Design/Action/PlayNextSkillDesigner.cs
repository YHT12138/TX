using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(15, "播放下个技能", "执行下个出手", (int)EditorType.Skill)]
    [Serializable]
    public class PlayNextSkillDesigner : BaseActionNodeDesigner
    {
        public PlayNextSkillBtNodeVo NodeVo = new PlayNextSkillBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}