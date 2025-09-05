using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEditor;

namespace BT
{
    [Action(8, "等待时间", "等待指定时间后返回成功", (int)EditorType.Skill)]
    [Serializable]
    public class WaitNodeDesigner : BaseActionNodeDesigner
    {
        public WaitBtNodeVo NodeVo = new WaitBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("等待时间(秒):",GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();

            this.NameAdds = " " + this.NodeVo.Duration.ToString();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}
