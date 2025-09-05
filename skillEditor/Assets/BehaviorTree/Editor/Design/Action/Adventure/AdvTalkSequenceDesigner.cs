using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(39, "角色/指定对白", "按指定事件id显示对白", (int)EditorType.Story)]
    [Serializable]
    public class AdvTalkSequenceDesigner : BaseActionNodeDesigner
    {
        public AdvTalkSequenceBtNodeVo NodeVo = new AdvTalkSequenceBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("角色ID:", GUILayout.Width(60));
            this.NodeVo.PID = EditorGUILayout.TextField(this.NodeVo.PID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("事件ID:", GUILayout.Width(60));
            this.NodeVo.EventID = EditorGUILayout.TextField(this.NodeVo.EventID);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("对白内容:", GUILayout.Width(60));
            this.NodeVo.Content = EditorGUILayout.TextField(this.NodeVo.Content);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间:", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("间隔时间:", GUILayout.Width(85));
            this.NodeVo.InternalTime = EditorGUILayout.FloatField(this.NodeVo.InternalTime);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("循环:", GUILayout.Width(85));
            this.NodeVo.Loop = EditorGUILayout.Toggle(this.NodeVo.Loop);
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
