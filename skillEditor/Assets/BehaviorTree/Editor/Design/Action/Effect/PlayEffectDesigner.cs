using System;
using BT.Editor;
using UnityEngine;
using UnityEditor;

namespace BT
{
    [Action(7, "播放特效", "", (int)EditorType.Skill)]
    [Serializable]
    public class PlayEffectDesigner : BaseActionNodeDesigner
    {
        public PlayEffectBtNodeVo NodeVo = new PlayEffectBtNodeVo();

        public override void DrawProperty(UnityEngine.Rect rect)
        {
            base.DrawProperty(rect);

            
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效资源:", GUILayout.Width(80));
            this.NodeVo.EffectPath = EditorGUILayout.TextField("", this.NodeVo.EffectPath);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效层级:", GUILayout.Width(80));
            this.NodeVo.EffectLayerType = (EffectLayerBtType)EditorGUILayout.EnumPopup(this.NodeVo.EffectLayerType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("出现位置类型:", GUILayout.Width(80));
            this.NodeVo.PositionType = (EffectPositionBtType)EditorGUILayout.EnumPopup(this.NodeVo.PositionType);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特效偏移:", GUILayout.Width(80));
            this.NodeVo.EffectOffset = EditorGUILayout.Vector3Field("", this.NodeVo.EffectOffset);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("旋转角度:", GUILayout.Width(80));
            this.NodeVo.Rotate = EditorGUILayout.FloatField("", this.NodeVo.Rotate);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("缩放比例:", GUILayout.Width(80));
            this.NodeVo.Scale = EditorGUILayout.FloatField("", this.NodeVo.Scale);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("水平翻转:", GUILayout.Width(80));
            this.NodeVo.FlipX = EditorGUILayout.Toggle(this.NodeVo.FlipX);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("垂直翻转:", GUILayout.Width(80));
            this.NodeVo.FlipY = EditorGUILayout.Toggle(this.NodeVo.FlipY);
            GUILayout.EndHorizontal();


            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("播放速率:", GUILayout.Width(80));
            this.NodeVo.SpeedRate = EditorGUILayout.FloatField("", this.NodeVo.SpeedRate);
            GUILayout.EndHorizontal();

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("音效:", GUILayout.Width(80));
            this.NodeVo.Sound = EditorGUILayout.TextField("", this.NodeVo.Sound);
            GUILayout.EndHorizontal();

            GUILayout.Space(10);
            GUILayout.Label("其他:", BehaviorTreeEditorStyles.preLabel);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("持续时间(秒):", GUILayout.Width(80));
            this.NodeVo.Duration = EditorGUILayout.FloatField("", this.NodeVo.Duration);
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
