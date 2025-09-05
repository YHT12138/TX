using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(31, "角色/创建角色", "创建角色", (int)EditorType.Story)]
    [Serializable]
    public class SCreateRoleDesigner : BaseActionNodeDesigner
    {
        public SCreateRoleBtNodeVo NodeVo = new SCreateRoleBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("名字:", GUILayout.Width(60));
            this.NodeVo.Name = EditorGUILayout.TextField(this.NodeVo.Name);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("预制模型:", GUILayout.Width(60));
            this.NodeVo.Prefab = EditorGUILayout.TextField(this.NodeVo.Prefab);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("可见状态:", GUILayout.Width(85));
            this.NodeVo.Visible = EditorGUILayout.Toggle(this.NodeVo.Visible);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("朝向:", GUILayout.Width(80));
            this.NodeVo.Direction = (SRoleDirectionType)EditorGUILayout.EnumPopup(this.NodeVo.Direction);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("阻挡:", GUILayout.Width(85));
            this.NodeVo.Block = EditorGUILayout.Toggle(this.NodeVo.Block);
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
