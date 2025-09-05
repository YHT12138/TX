using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(34, "角色/设置转向", "设置转向", (int)EditorType.Story)]
    [Serializable]
    public class STurnAroundDesigner : BaseActionNodeDesigner
    {
        public STurnAroundBtNodeVo NodeVo = new STurnAroundBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("朝向:", GUILayout.Width(80));
            this.NodeVo.Direction = (SRoleDirectionType)EditorGUILayout.EnumPopup(this.NodeVo.Direction);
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
