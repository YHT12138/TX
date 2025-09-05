using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Decorator(2, "True节点", "该节点接收到子节点返回失败时统一以成功返回，错误还是错误", (int)EditorType.Skill)]
    [Serializable]
    public class TrueNodeDesigner : BaseDecoratorNodeDesigner
    {
        public TrueBtNodeVo NodeVo = new TrueBtNodeVo();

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
                this.NodeVo.Child = this.TransitionList[0].ToNode.GetNodeData();
            }

            return this.NodeVo;
        }
    }
}
