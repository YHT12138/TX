using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Decorator(1,"等待时间","等待指定时间后继续才开始执行", (int)(EditorType.Skill | EditorType.Story))]
    [Serializable]
    public class DelayNodeDesigner : BaseDecoratorNodeDesigner
    {
        public DelayBtNodeVo NodeVo = new DelayBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("等待时间(秒):", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration); 
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();

            this.NameAdds = " " + this.NodeVo.Duration.ToString();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            if (this.TransitionList.Count > 0)
            {
                this.NodeVo.Child = this.TransitionList[0].ToNode.GetNodeData();
            }

            return this.NodeVo;
        }
    }
}
