using System;
using System.Collections.Generic;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Composite(2, "随机节点", "", (int)(EditorType.Skill | EditorType.Story))]
    [Serializable]
    public class RandomNodeDesigner : BaseCompositeNodeDesigner
    {
        public RandomBtNodeVo BtNodeVo = new RandomBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            if (this.TransitionList.Count > 0)
            {
                this.BtNodeVo.Childs = new List<BaseBtNodeVo>(this.TransitionList.Count);
                for (int i = 0; i < this.TransitionList.Count; i++)
                {
                    Transition transition = this.TransitionList[i];
                    this.BtNodeVo.Childs.Add(transition.ToNode.GetNodeData());
                }
            }

            return this.BtNodeVo;
        }
    }
}
