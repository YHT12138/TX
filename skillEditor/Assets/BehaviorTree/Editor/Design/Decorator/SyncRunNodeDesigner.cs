using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;


namespace BT
{
    [Decorator(4, "同步执行", "其子节点执行不占用该周期时间", (int)EditorType.Skill)]
    [Serializable]
    public class SyncRunNodeDesigner : BaseDecoratorNodeDesigner
    {
        public SyncRunBtNodeVo NodeVo = new SyncRunBtNodeVo();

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
