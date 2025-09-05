using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Composite(1, "顺序节点", "", (int)(EditorType.Skill | EditorType.Story))]
    [Serializable]
    public class SequenceNodeDesigner : BaseCompositeNodeDesigner
    {
        public SequenceBtNodeVo BtNodeVo = new SequenceBtNodeVo();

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

            return BtNodeVo;
        }
    }
}
