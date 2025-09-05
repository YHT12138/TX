using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(20, "设置可见状态", "设置技能释放者的可见状态", (int)EditorType.Skill)]
    [Serializable]
    public class SetUnitVisibleDesigner : BaseActionNodeDesigner
    {
        public SetVisibleBtNodeVo NodeVo = new SetVisibleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.Space(5);

            EditorGUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("可见状态", GUILayout.Width(60));
            this.NodeVo.Visible = EditorGUILayout.Toggle("", this.NodeVo.Visible);
            EditorGUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}
