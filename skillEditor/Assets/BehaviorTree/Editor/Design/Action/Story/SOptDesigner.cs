using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(38, "操作", "操作", (int)EditorType.Story)]
    [Serializable]
    public class SOptDesigner : BaseActionNodeDesigner
    {
        public SOptBtNodeVo NodeVo = new SOptBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("表达式:", GUILayout.Width(80));
            this.NodeVo.Express = EditorGUILayout.TextField(this.NodeVo.Express);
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
