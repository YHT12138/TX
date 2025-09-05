using System;
using UnityEditor;
using UnityEngine;

namespace BT
{
    [Action(1, "相机/播放相机特写", "播放相机特写", (int)EditorType.Skill)]
    [Serializable]
    public class CameraCloseupDesigner : BaseActionNodeDesigner
    {
        public String cameraCloseupName;
        public PlayRuleType playRuleType = PlayRuleType.Self;
        public CameraCloseupType cameraCloseupType;
        public VisibleType darkSceneVisibleType;
        public String skillEffect;
        public Int32 virtualCameraIndex;
        public bool needChangeLayer;

        public override void DrawProperty(Rect rect)
        {
            base.DrawProperty(rect);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("特写bundleName:", GUILayout.Width(100));
            cameraCloseupName = EditorGUILayout.TextField(cameraCloseupName);
            GUILayout.EndHorizontal();

            GUILayout.Space(10);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("播放规则:", GUILayout.Width(60));
            PlayRuleType tempCameraEffectPlayRuleType = playRuleType;
            tempCameraEffectPlayRuleType = (PlayRuleType)EditorGUILayout.EnumFlagsField(tempCameraEffectPlayRuleType);
            if (tempCameraEffectPlayRuleType != playRuleType)
                playRuleType = tempCameraEffectPlayRuleType;
            GUILayout.EndHorizontal();

            GUILayout.Space(10);

            GUILayout.BeginVertical((GUIStyle)"SelectionRect", GUILayout.Width(rect.width));

            if (cameraCloseupType == CameraCloseupType.SceneDark)
                EditorGUILayout.LabelField("场景变暗");
            else if (cameraCloseupType == CameraCloseupType.VirtualCamera)
                EditorGUILayout.LabelField("设置虚拟相机索引");
            else if (cameraCloseupType == CameraCloseupType.End)
                EditorGUILayout.LabelField("结束");

            GUILayout.Space(10);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("相机特写类型:", GUILayout.Width(60));
            cameraCloseupType = (CameraCloseupType)EditorGUILayout.EnumPopup(cameraCloseupType);
            GUILayout.EndHorizontal();

           

            if (cameraCloseupType == CameraCloseupType.VirtualCamera)
            {
                GUILayout.Space(10);

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("是否需要改层级:", GUILayout.Width(120));
                needChangeLayer = EditorGUILayout.Toggle(needChangeLayer);
                GUILayout.EndHorizontal();

                GUILayout.Space(10);

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("虚拟相机索引:", GUILayout.Width(80));
                virtualCameraIndex = EditorGUILayout.IntField(virtualCameraIndex);
                GUILayout.EndHorizontal();

                GUILayout.Space(5);

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("技能效果目标", GUILayout.Width(100));
                skillEffect = EditorGUILayout.TextField(skillEffect);
                GUILayout.EndHorizontal();

            }
            else if (cameraCloseupType == CameraCloseupType.SceneDark)
            {
                GUILayout.Space(10);

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("是否需要改层级:", GUILayout.Width(120));
                needChangeLayer = EditorGUILayout.Toggle(needChangeLayer);
                GUILayout.EndHorizontal();

                GUILayout.Space(10);

                GUILayout.BeginHorizontal();
                EditorGUILayout.LabelField("场景变暗状态:", GUILayout.Width(120));
                darkSceneVisibleType = (VisibleType)EditorGUILayout.EnumPopup(darkSceneVisibleType);
                GUILayout.EndHorizontal();
            }

            GUILayout.EndVertical();

            //基类有BeginScroll，这里需要补EndScrollView
            EditorGUILayout.EndScrollView();
        }

        public override BaseBtNodeVo GetNodeData()
        {
            CameraCloseupVo vo = new CameraCloseupVo();

            vo.Id = this.Id;
            // vo.Name = this.Name;

            vo.cameraCloseupName = cameraCloseupName;
            vo.playRuleType = playRuleType;
            vo.cameraEffectType = cameraCloseupType;
            vo.darkSceneVisibleType = darkSceneVisibleType;
            vo.skillEffect = skillEffect;
            vo.virtualCameraIndex = virtualCameraIndex;
            vo.needChangeLayer = needChangeLayer;

            return vo;
        }
    }
}
