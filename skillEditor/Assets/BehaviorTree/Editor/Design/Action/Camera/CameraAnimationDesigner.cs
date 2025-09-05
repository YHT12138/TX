using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(1, "相机/播放相机动画", "播放相机动画（挂在相机上的动画,和）", (int)EditorType.Skill)]
    [Serializable]
    public class CameraAnimationDesigner : BaseActionNodeDesigner
    {
        public string animationName;//相机效果ID

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("相机动画:", GUILayout.Width(60));
            animationName = EditorGUILayout.TextField(animationName);
            GUILayout.EndHorizontal();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            CameraAnimationVo vo = new CameraAnimationVo();

            vo.Id = this.Id;
            // vo.Name = this.Name;

            vo.animationName = animationName;

            return vo;
        }
    }
}
