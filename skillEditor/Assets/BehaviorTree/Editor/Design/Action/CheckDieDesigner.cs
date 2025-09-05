using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(11, "检测单位死亡", "如果单位hp=0,就播放死亡动作", (int)EditorType.Skill)]
    [Serializable]
    public class CheckDieDesigner : BaseActionNodeDesigner
    {
        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            CheckDieVo vo = new CheckDieVo();
            vo.Id = this.Id;
            // vo.Name = this.Name;
            return vo;
        }
    }
}