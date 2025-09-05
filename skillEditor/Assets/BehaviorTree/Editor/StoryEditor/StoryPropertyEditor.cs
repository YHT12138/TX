using BT.Editor;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using UnityEditor;
using UnityEditor.IMGUI.Controls;
using UnityEngine;

namespace BT.Editor
{
    [System.Serializable]
    public class StoryPropertyEditor
    {
        private readonly string[] mBehaviorToolbarStrings = { "属性值", "技能详细"};
        private Rect m_Rect;
        private Rect toolbarRect = new Rect(0f, 0f, 0, 0);
        private int mBehaviorToolbarSelection;

        private NodeEditor m_MainEditor;

        public void OnEnable()
        {
            Init();
        }

        public StoryPropertyEditor()
        {
        }

        void Init()
        {
           
        }


        public void Fresh()
        {
            Init();
        }

        Vector2 scrollPosition;

        public void DoGUI(Rect rect)
        {
            this.m_Rect = rect;

            GUILayout.BeginVertical(GUILayout.Width(m_Rect.width));
            {
                // GUILayout.BeginArea(m_Rect);
                float toolBarHeight = 18;
                // this.mBehaviorToolbarSelection = GUILayout.Toolbar(Rect(m_Rect.x, m_Rect.y, m_Rect.width, toolBarHeight), this.mBehaviorToolbarSelection, this.mBehaviorToolbarStrings, EditorStyles.toolbarButton);
                this.mBehaviorToolbarSelection = GUILayout.Toolbar(this.mBehaviorToolbarSelection,
                    this.mBehaviorToolbarStrings, EditorStyles.toolbarButton, GUILayout.Width(m_Rect.width),
                    GUILayout.Height(toolBarHeight));
                BehaviorTreeStoryEditor.instance.editMode = (BehaviorTreeStoryEditor.EditMode) mBehaviorToolbarSelection;

                Rect subRect = new Rect(0, m_Rect.y + toolBarHeight, m_Rect.width,
                    m_Rect.height - 2 * toolBarHeight);

                if (mBehaviorToolbarSelection == 0)
                {
                    DrawPropertyView(subRect);
                }
                else if (mBehaviorToolbarSelection == 1)
                {
                    DrawSkillDetailView(subRect);
                }
                // else if (mBehaviorToolbarSelection == 2)
                // {
                // }
                // GUILayout.EndArea();

            }
            GUILayout.EndVertical();
        }


        private void DrawPropertyView(Rect rect)
        {
            GUILayout.Space(10f);

            if (BehaviorTreeStoryEditor.SelectedNodes.Count == 0)
                return;

            if (BehaviorTreeStoryEditor.SelectedNodes.Count > 1)
            {
                GUILayout.Label("属性编辑不支持多选");
                return;
            }

            BaseNodeDesigner node = BehaviorTreeStoryEditor.SelectedNodes[0];
            node.DrawProperty(rect);

            //GUILayout.Label("说明:");
            //GUILayout.Label("描述:");

            //if (GUILayout.Button("测试"))
            //{
            //    SequenceNodeDesigner sequenceNode = new SequenceNodeDesigner();
            //    PropertySerializer.ObjectToFile(sequenceNode, Application.dataPath + "/test.xml");
            //}
        }

        private void DrawSkillDetailView(Rect rect)
        {
            SkillBehaviourItem item = BehaviorTreeStoryEditor.instance.CurSkillItem;
            if (item == null)
                return;

            GUILayout.Space(10f);
            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("技能ID:", GUILayout.Width(60));

            


            string skillID = EditorGUILayout.TextField(item.SkillItemData.SkillId);
            skillID = skillID.Trim();

            if (!string.IsNullOrEmpty(skillID) && skillID != item.SkillItemData.SkillId)
            {
                if (BehaviorTreeStoryEditor.instance.Store.HasSkillId(skillID))
                {
                    BehaviorTreeStoryEditor.instance.ShowNotification("已存在技能:" + skillID);
                }
                else
                {
                    item.SkillItemData.SkillId = skillID;
                    if (!string.IsNullOrEmpty(item.SkillItemData.SkillName))
                        item.displayName = skillID + "\t\t[" + item.SkillItemData.SkillName + "]";
                    else
                        item.displayName = skillID;
                }
            }
            GUILayout.EndHorizontal();

            GUILayout.Space(10f);

            GUILayout.BeginHorizontal();
            EditorGUILayout.LabelField("技能名称:", GUILayout.Width(60));
            string skillName = EditorGUILayout.TextField(item.SkillItemData.SkillName);

            if (skillName != null)
                skillName = skillName.Trim();

            if (!string.IsNullOrEmpty(skillName) && skillName != item.SkillItemData.SkillName)
            {
                item.SkillItemData.SkillName = skillName;
                if (!string.IsNullOrEmpty(item.SkillItemData.SkillName))
                    item.displayName = skillID + "\t\t[" + item.SkillItemData.SkillName + "]";
                else
                    item.displayName = skillID;
            }
            GUILayout.EndHorizontal();


            GUILayout.Space(10f);

            EditorGUILayout.LabelField("描述:");
            item.SkillItemData.Desc = EditorGUILayout.TextArea(item.SkillItemData.Desc, GUILayout.Height(100));
        }

    }
}
