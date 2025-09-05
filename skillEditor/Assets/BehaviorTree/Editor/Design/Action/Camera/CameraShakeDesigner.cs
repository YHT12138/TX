using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(2, "相机/相机震动", "相机震动", (int)EditorType.Skill)]
    [Serializable]
    public class CameraShakeDesigner : BaseActionNodeDesigner
    {
        public CameraShakeBtNodeVo NodeVo = new CameraShakeBtNodeVo();

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动幅度(px):", GUILayout.Width(85));
            this.NodeVo.Range = EditorGUILayout.FloatField(this.NodeVo.Range);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动次数:", GUILayout.Width(85));
            this.NodeVo.Count = EditorGUILayout.IntField(this.NodeVo.Count);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("震动衰减:", GUILayout.Width(60));
            this.NodeVo.Decay = (int)EditorGUILayout.Slider((int)this.NodeVo.Decay, 1, 3);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("时间(秒):", GUILayout.Width(85));
            this.NodeVo.Duration = EditorGUILayout.FloatField(this.NodeVo.Duration);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();

            this.NameAdds = " " + this.NodeVo.Duration.ToString();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            return this.NodeVo;
        }
    }
}