using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(31, "角色/移除角色", "创建角色", (int)EditorType.Story)]
    [Serializable]
    public class SRemoveRoleDesigner : BaseActionNodeDesigner
    {
        public SRemoveRoleBtNodeVo NodeVo = new SRemoveRoleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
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
