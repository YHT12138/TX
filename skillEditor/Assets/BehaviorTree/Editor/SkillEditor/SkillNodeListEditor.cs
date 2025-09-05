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
    public class SkillNodeListEditor
    {
        private Rect position;
        private Rect toolbarRect = new Rect(0f, 0f, 0, 0);
        SkillBehaviourTreeView behaviourTreeView;

        private BehaviourTreeData mBehaviourTreeData;

        public void OnEnable()
        {
            Init();
        }

        public SkillNodeListEditor()
        {
        }

        void Init()
        {
            if (mBehaviourTreeData == null)
            {
                mBehaviourTreeData = BehaviorTreeSkillUtility.Load();
            }

            BehaviorTreeSkillEditor.instance.Store = mBehaviourTreeData;

            if (behaviourTreeView == null)
                behaviourTreeView = new SkillBehaviourTreeView(mBehaviourTreeData);

            behaviourTreeView.OnEnable();

            behaviourTreeView.OnSkillSelctionChangeEvent = OnClickSkillItem;
            behaviourTreeView.OnSkillRightClickEvent = OnRightClickSkillItem;
            behaviourTreeView.OnTreeViewRightClickEvent = OnRightClickTreeView;
            behaviourTreeView.OnSelectedNoneEvent = OnSelectedNone;

            behaviourTreeView.Reload();
            behaviourTreeView.SetDefaultSelect();
        }

        //保存
        public bool Save()
        {
            if (mBehaviourTreeData != null)
            {
                //检测错误
                if (BehaviorTreeSkillUtility.CheckSkillError(mBehaviourTreeData))
                    return false;

                //避免代码编译保存
                if (mBehaviourTreeData.nodeList.Count > 0)
                {
                    int emptyCount = 0;
                    for (int i = 0; i < mBehaviourTreeData.nodeList.Count; i++)
                    {
                        if (mBehaviourTreeData.nodeList[i].NodeList.Count == 0)
                            emptyCount++;
                    }

                    if (emptyCount == mBehaviourTreeData.nodeList.Count)
                        return false;
                }

                BehaviorTreeSkillUtility.Save(mBehaviourTreeData);
                BehaviorTreeSkillUtility.SaveSkills(mBehaviourTreeData.nodeList);
                BehaviorTreeSkillEditor.instance.ShowNotification("保存成功");
            }

            return true;
        }

        public void Fresh()
        {
            mBehaviourTreeData = null;
            behaviourTreeView = null;
            Init();
        }

        Vector2 scrollPosition;

        public void DoGUI(Rect position)
        {
            GUILayout.BeginVertical(GUILayout.Width(position.width));
            {
                this.position = position;
                float toolBarHeight = 0;
                // float toolBarHeight = 18;

                Rect rect = new Rect(position.x, position.y + toolBarHeight, position.width, position.height - 2 * toolBarHeight);
                DrawBehaviourTrees(rect);
            }
            GUILayout.EndVertical();
        }

        private void DrawBehaviourTrees(Rect rect)
        {
            behaviourTreeView.Reload();
            behaviourTreeView.OnGUI(rect);
        }

        private void DrawPropertyView(Rect rect)
        {
            GUILayout.Space(10f);

            if (BehaviorTreeSkillEditor.SelectedNodes.Count == 0)
                return;

            if (BehaviorTreeSkillEditor.SelectedNodes.Count > 1)
            {
                GUILayout.Label("属性编辑不支持多选");
                return;
            }

            BaseNodeDesigner node = BehaviorTreeSkillEditor.SelectedNodes[0];
            node.DrawProperty(rect);

            //GUILayout.Label("说明:");
            //GUILayout.Label("描述:");

            //if (GUILayout.Button("测试"))
            //{
            //    SequenceNodeDesigner sequenceNode = new SequenceNodeDesigner();
            //    PropertySerializer.ObjectToFile(sequenceNode, Application.dataPath + "/test.xml");
            //}
        }


        //单击选中技能
        void OnClickSkillItem(SkillBehaviourItem skillData)
        {
            BehaviorTreeSkillEditor.instance.CurSkillItem = skillData;
            BehaviorTreeSkillEditor.instance.CurSkillItemData = skillData.SkillItemData;
        }

        //右击选中技能
        void OnRightClickSkillItem(SkillBehaviourItem skillData)
        {
            GenericMenu menu = new GenericMenu();

            menu.AddItem(FsmContent.newStr, false, delegate ()
            {
                SkillItemData skillItem = mBehaviourTreeData.NewSkill();
                if (skillItem != null)
                {
                    behaviourTreeView.AddSkillItem(skillItem);
                }
            });

            menu.AddItem(FsmContent.deleteStr, false, delegate ()
            {
                if (EditorUtility.DisplayDialog(FsmContent.noticeStr, FsmContent.deleteSkillConfirmStr, "ok"))
                {
                    behaviourTreeView.DeleteSkillItem(skillData.SkillItemData);
                    mBehaviourTreeData.RemoveSkill(skillData.SkillItemData);
                }
            });

            //改变子节点顺序

            if (mBehaviourTreeData.nodeList.Count > 0)
            {
                int index = 0;
                for (int i = 0; i < mBehaviourTreeData.nodeList.Count; i++)
                {
                    if (mBehaviourTreeData.nodeList[i].SkillId == skillData.SkillItemData.SkillId)
                    {
                        index = i;
                        break;
                    }
                }

                //可以下移
                if (index == 0)
                {
                    if (mBehaviourTreeData.nodeList.Count > 1)
                    {
                        menu.AddItem(FsmContent.moveDownStr, false, delegate ()
                        {
                            var from = mBehaviourTreeData.nodeList[index];
                            var to = mBehaviourTreeData.nodeList[index + 1];
                            mBehaviourTreeData.nodeList[index] = to;
                            mBehaviourTreeData.nodeList[index + 1] = from;
                            behaviourTreeView.UpdateTree();
                        });
                    }
                }
                //可上移
                else if (index == mBehaviourTreeData.nodeList.Count - 1 && mBehaviourTreeData.nodeList.Count > 1)
                {
                    if (mBehaviourTreeData.nodeList.Count > 1)
                    {
                        menu.AddItem(FsmContent.moveUpStr, false, delegate ()
                        {
                            var from = mBehaviourTreeData.nodeList[index];
                            var to = mBehaviourTreeData.nodeList[index - 1];
                            mBehaviourTreeData.nodeList[index] = to;
                            mBehaviourTreeData.nodeList[index - 1] = from;
                            behaviourTreeView.UpdateTree();
                        });
                    }
                }
                //上下皆可以
                else
                {
                    menu.AddItem(FsmContent.moveUpStr, false, delegate ()
                    {
                        var from = mBehaviourTreeData.nodeList[index];
                        var to = mBehaviourTreeData.nodeList[index - 1];
                        mBehaviourTreeData.nodeList[index] = to;
                        mBehaviourTreeData.nodeList[index - 1] = from;
                        behaviourTreeView.UpdateTree();
                    });

                    menu.AddItem(FsmContent.moveDownStr, false, delegate ()
                    {
                        var from = mBehaviourTreeData.nodeList[index];
                        var to = mBehaviourTreeData.nodeList[index + 1];
                        mBehaviourTreeData.nodeList[index] = to;
                        mBehaviourTreeData.nodeList[index + 1] = from;
                        behaviourTreeView.UpdateTree();
                    });
                }

            }

            menu.AddItem(FsmContent.copyAndPasteStr, false, delegate ()
            {
                SkillItemData skillItem = mBehaviourTreeData.CopyAndPasteSkill(skillData.SkillItemData);
                if (skillItem != null)
                    behaviourTreeView.AddSkillItem(skillItem);
            });

            menu.ShowAsContext();
        }

        //右击空白区域
        void OnRightClickTreeView()
        {
            Event.current.Use();
            GenericMenu menu = new GenericMenu();

            menu.AddItem(FsmContent.newStr, false, delegate ()
            {
                SkillItemData skillItem = mBehaviourTreeData.NewSkill();
                if (skillItem != null)
                {
                    behaviourTreeView.AddSkillItem(skillItem);
                }
            });

            menu.AddItem(FsmContent.freshStr, false, delegate ()
            {
                Fresh();
            });

            menu.ShowAsContext();
        }

        //置空
        void OnSelectedNone()
        {
            BehaviorTreeSkillEditor.instance.CurSkillItemData = null;
            BehaviorTreeSkillEditor.instance.CurSkillItem = null;
        }
    }
}
