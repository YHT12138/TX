using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(35, "角色/带路NPC移动", "事件存在时，带路NPC移动到指定位置", (int)EditorType.Story)]
    [Serializable]
    public class AdvNpcMoveDesigner : BaseActionNodeDesigner
    {
        public AdvNpcMoveBtNodeVo NodeVo = new AdvNpcMoveBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("NPC_ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("事件ID:", GUILayout.Width(60));
            this.NodeVo.EID = EditorGUILayout.TextField(this.NodeVo.EID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("目的坐标:", GUILayout.Width(80));
            this.NodeVo.Position = EditorGUILayout.Vector2Field("", this.NodeVo.Position);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("冒泡内容:", GUILayout.Width(80));
            this.NodeVo.Content = EditorGUILayout.TextField(this.NodeVo.Content);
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