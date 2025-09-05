using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(50, "角色/移动主角", "移动主角（可以瞬间移动或正常移动，区别在于次节点会真的修改主角位置）", (int)EditorType.Story)]
    [Serializable]
    public class SMoveMajorRoleBtNodeParser : BaseActionNodeDesigner
    {
        public SMoveMajorRoleBtNodeVo NodeVo = new SMoveMajorRoleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("是否瞬间移动:", GUILayout.Width(85));
            this.NodeVo.IsTeleport = EditorGUILayout.Toggle(this.NodeVo.IsTeleport);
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
