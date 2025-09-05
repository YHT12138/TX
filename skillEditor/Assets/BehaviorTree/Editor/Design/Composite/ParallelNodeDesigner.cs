using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Composite(0, "并行节点", "", (int)(EditorType.Skill | EditorType.Story))]
    [Serializable]
    public class ParallelNodeDesigner : BaseCompositeNodeDesigner
    {
        public ParallelBtNodeVo BtNodeVo = new ParallelBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginVertical((GUIStyle)"box", GUILayout.Width(rect.width - 8));
            {
                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("失败条件:", GUILayout.Width(60));
                BtNodeVo.Type = (ParallelResultBtType)EditorGUILayout.EnumPopup(BtNodeVo.Type);
                GUILayout.EndHorizontal();

                if (BtNodeVo.Type == ParallelResultBtType.All)
                    EditorGUILayout.LabelField("当全部节点都返回失败时返回false");
                else
                    EditorGUILayout.LabelField("当某一个节点返回失败时返回false");
            }
            GUILayout.EndVertical();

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
