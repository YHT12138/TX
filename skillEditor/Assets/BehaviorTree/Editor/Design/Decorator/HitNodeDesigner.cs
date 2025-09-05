using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;


namespace BT
{
    [Decorator(3, "多次结算", "后面配置单个结算表现", (int)EditorType.Skill)]
    [Serializable]
    public class HitNodeDesigner : BaseDecoratorNodeDesigner
    {
        public HitBtNodeVo NodeVo = new HitBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginVertical((GUIStyle)"box", GUILayout.Width(rect.width - 8));
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("结算顺序:", GUILayout.Width(60));
                NodeVo.Type = (CompositeType)EditorGUILayout.EnumPopup(NodeVo.Type);
                GUILayout.EndHorizontal();

                if (NodeVo.Type == CompositeType.Sequence)
                    EditorGUILayout.LabelField("多个结算表现顺序执行");
                else
                    EditorGUILayout.LabelField("多个结算表现并行执行");


                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("合并结算:", GUILayout.Width(120));
                NodeVo.IsMerge = EditorGUILayout.Toggle("", this.NodeVo.IsMerge);
                GUILayout.EndHorizontal();

            }
            GUILayout.EndVertical();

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
