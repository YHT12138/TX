using BT.Editor;
using System;
using System.Collections;
using System.Collections.Generic;
using System.IO;
using System.Net.Http;
using Unity.UIWidgets.debugger;
using UnityEditor;
using UnityEngine;

namespace BT
{
    public static class BehaviorTreeSkillUtility
    {
        public static string BehaviourTreeFile = "D:\\test.xml";
        public static string SkillSavePath = "";

        static BehaviorTreeSkillUtility()
        {
            BehaviourTreeFile = System.IO.Path.GetDirectoryName(Application.dataPath) + @"\skills.xml";
            SkillSavePath = System.IO.Path.GetDirectoryName(Application.dataPath) + @"\..\client01\assets\resources\skills\";
        }

        //加载行为树
        public static BehaviourTreeData Load()
        {
            BehaviourTreeData data = null;
            if (File.Exists(BehaviourTreeFile))
            {
                try
                {
                    data = (BehaviourTreeData)PropertySerializer.ObjectFromFile(BehaviourTreeFile, typeof(BehaviourTreeData));

                    //处理父节点、子节点关系
                    for (int i = 0; i < data.nodeList.Count; i++)
                    {
                        SkillItemData skillItemData = data.nodeList[i];
                        if (skillItemData != null)
                        {
                            for (int j = 0; j < skillItemData.NodeList.Count; j++)
                            {
                                BaseNodeDesigner node = (BaseNodeDesigner)skillItemData.NodeList[j];
                                if (node is BaseCompositeNodeDesigner)
                                {
                                    BaseCompositeNodeDesigner compositeNodeDesigner = node as BaseCompositeNodeDesigner;
                                    if (compositeNodeDesigner.TransitionList.Count > 0)
                                    {
                                        for (int k = 0; k < compositeNodeDesigner.TransitionList.Count; k++)
                                        {
                                            Transition transition = compositeNodeDesigner.TransitionList[k];
                                            BaseNodeDesigner fromNode = skillItemData.FindNode(transition.From);
                                            BaseNodeDesigner toNode = skillItemData.FindNode(transition.To);
                                            transition.Set(toNode, fromNode);
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                catch (Exception ex)
                {
                    Debug.LogError(ex.Message);
                }
            }
            else
            {
                data = new BehaviourTreeData();
            }
            return data;
        }

        //保存行为树
        public static bool Save(BehaviourTreeData data)
        {
            if (data == null)
            {
                Debug.LogError("需要保存的数据为空");
                return false;
            }

            PropertySerializer.ObjectToFile(data, BehaviourTreeFile);
            return true;
        }

        public static BaseNodeDesigner AddNode(Type type, Vector2 position)
        {
            BaseNodeDesigner node = (BaseNodeDesigner)System.Activator.CreateInstance(type);
            node.Position = new Rect(position.x, position.y, BehaviorTreeEditorStyles.StateWidth, BehaviorTreeEditorStyles.StateHeight);
            return node;
        }

        public static CopyNode CopyNodeAndChilds(BaseNodeDesigner baseNode)
        {
            CopyNode copyNode = new CopyNode();
            copyNode.copyNode = baseNode;

            if (baseNode is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = baseNode as BaseCompositeNodeDesigner;

                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    CopyNode tempNode = CopyNodeAndChilds(transition.ToNode);
                    copyNode.childNode.Add(tempNode);
                }
            }

            return copyNode;
        }

        public static void AddNode(SkillItemData skillItemData, BaseNodeDesigner node)
        {
            node.Id = skillItemData.GenNodeID();
            skillItemData.AddNode(node);

            if (node is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = node as BaseCompositeNodeDesigner;

                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    transition.FromNode = node;
                    transition.From = node.Id;
                    BaseNodeDesigner childNode = transition.ToNode;
                    AddNode(skillItemData, childNode);
                    transition.To = childNode.Id;
                }
            }
        }

        public static void ReGenNodeID(SkillItemData skillItemData, BaseNodeDesigner baseNode)
        {
            baseNode.Id = skillItemData.GenNodeID();
            skillItemData.AddNode(baseNode);

            if (baseNode is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = baseNode as BaseCompositeNodeDesigner;

                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    transition.FromNode = baseNode;
                    transition.From = baseNode.Id;
                    BaseNodeDesigner childNode = transition.ToNode;
                    AddNode(skillItemData, childNode);
                    transition.To = childNode.Id;
                }
            }
        }

        //删除节点
        public static void DeleteNode(SkillItemData skillItemData, BaseNodeDesigner node)
        {
            if (skillItemData == null)
                return;

            if (node.parent != null)
            {
                //先从父节点移除该节点
                BaseCompositeNodeDesigner compositeNodeDesigner = node.parent as BaseCompositeNodeDesigner;
                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    if (transition.ToNode == node)
                    {
                        compositeNodeDesigner.TransitionList.RemoveAt(i);
                        break;
                    }
                }
            }

            //清空子节点的父节点
            if (node is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner tempCompositeNodeDesigner = node as BaseCompositeNodeDesigner;
                for (int i = 0; i < tempCompositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition1 = tempCompositeNodeDesigner.TransitionList[i];
                    if (transition1 != null)
                        transition1.ToNode.parent = null;
                }
            }

            //删除节点
            for (int i = 0; i < skillItemData.NodeList.Count; i++)
            {
                BaseNodeDesigner tempNode = skillItemData.NodeList[i];
                if (tempNode == node || tempNode.Id == node.Id)
                {
                    skillItemData.NodeList.RemoveAt(i);
                    break;
                }
            }
        }

        //批量删除节点
        public static void DeleteNodes(SkillItemData skillItemData, List<BaseNodeDesigner> nodes)
        {
            while (nodes.Count > 0)
            {
                BaseNodeDesigner node = nodes[0];
                nodes.RemoveAt(0);
                DeleteNode(skillItemData, node);
            }
        }

        //改变子节点顺序
        public static void ChangeNodeIndex(BaseNodeDesigner node, bool up)
        {
            if (node.parent == null)
                return;

            BaseCompositeNodeDesigner baseCompositeNodeDesigner = node.parent as BaseCompositeNodeDesigner;
            if (baseCompositeNodeDesigner.TransitionList.Count > 1)
            {
                int index = 0;
                for (int i = 0; i < baseCompositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = baseCompositeNodeDesigner.TransitionList[i];
                    if (transition.ToNode == node)
                    {
                        index = i;
                        break;
                    }
                }

                //上移
                if (up)
                {
                    Transition tran1 = baseCompositeNodeDesigner.TransitionList[index];
                    baseCompositeNodeDesigner.TransitionList[index] = baseCompositeNodeDesigner.TransitionList[index - 1];
                    baseCompositeNodeDesigner.TransitionList[index - 1] = tran1;
                }
                else
                {
                    Transition tran1 = baseCompositeNodeDesigner.TransitionList[index];
                    baseCompositeNodeDesigner.TransitionList[index] = baseCompositeNodeDesigner.TransitionList[index + 1];
                    baseCompositeNodeDesigner.TransitionList[index + 1] = tran1;
                }
            }
        }

        //检测所有技能是否合法
        public static bool CheckSkillError(BehaviourTreeData data)
        {
            if (data != null)
            {
                for (int i = 0; i < data.nodeList.Count; i++)
                {
                    SkillItemData skillItemData = data.nodeList[i];
                    if (CheckSkillError(skillItemData))
                        return true;
                }
            }

            return false;
        }

        public static bool CheckSkillError(SkillItemData itemData)
        {
            for (int i = 0; i < itemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = itemData.NodeList[i];
                if (node is BaseDecoratorNodeDesigner)
                {
                    string errorStr = CheckNodeError(node as BaseDecoratorNodeDesigner);
                    if (!string.IsNullOrEmpty(errorStr))
                    {
                        errorStr = string.Format("技能:{0},{1}", itemData.SkillId, errorStr);
                        BehaviorTreeSkillEditor.instance.ShowNotification(errorStr);
                        Debug.LogError(errorStr);
                        return true;
                    }
                }
                else if (node is BaseCompositeNodeDesigner)
                {
                    string errorStr = CheckNodeError(node as BaseCompositeNodeDesigner);
                    if (!string.IsNullOrEmpty(errorStr))
                    {
                        BehaviorTreeSkillEditor.instance.ShowNotification(string.Format("技能:{0},{1}", itemData.SkillId, errorStr));
                        return true;
                    }
                }
                else if (node is BaseCondictionNodeDesigner)
                {
                    string errorStr = CheckNodeError(node as BaseCondictionNodeDesigner);
                    if (!string.IsNullOrEmpty(errorStr))
                    {
                        BehaviorTreeSkillEditor.instance.ShowNotification(string.Format("技能:{0},{1}", itemData.SkillId, errorStr));
                        return true;
                    }
                }
                else if (node is BaseActionNodeDesigner)
                {
                    string errorStr = CheckNodeError(node as BaseActionNodeDesigner);
                    if (!string.IsNullOrEmpty(errorStr))
                    {
                        BehaviorTreeSkillEditor.instance.ShowNotification(string.Format("技能:{0},{1}", itemData.SkillId, errorStr));
                        return true;
                    }
                }
            }

            //检测根节点是否合法
            int rootCount = 0;
            for (int i = 0; i < itemData.NodeList.Count; i++)
            {
                BaseNodeDesigner node = itemData.NodeList[i];
                if (node.parent == null)
                    rootCount++;
            }

            if (rootCount > 1)
            {
                BehaviorTreeSkillEditor.instance.ShowNotification(string.Format("技能:{0},不能同时存在两个根节点", itemData.SkillId));
                return true;
            }

            return false;
        }

        public static string CheckNodeError(BaseDecoratorNodeDesigner node)
        {
            if (node.TransitionList.Count != 1)
                return string.Format("修饰节点:{0},Id:{1},没有任何子节点", node.Name, node.Id);
            return "";
        }

        public static string CheckNodeError(BaseCompositeNodeDesigner node)
        {
            if (node.TransitionList.Count == 0)
                return string.Format("组合节点:{0},Id:{1},没有任何子节点", node.Name, node.Id);
            return "";
        }

        public static string CheckNodeError(BaseCondictionNodeDesigner node)
        {
            if (node.parent == null)
                return string.Format("条件节点:{0},Id:{1},没有父节点", node.Name, node.Id);
            return "";
        }

        public static string CheckNodeError(BaseActionNodeDesigner node)
        {
            if (node.parent == null)
                return string.Format("行为节点:{0},Id:{1},没有父节点", node.Name, node.Id);
            return "";
        }

        public static void SaveSkills(List<SkillItemData> skills)
        {
            //删除旧文件
            // string[] oldFiles = Directory.GetFiles(SkillSavePath);
            // for (int i = 0; i < oldFiles.Length; i++)
            // {
            //     string file = oldFiles[i];
            //     if (File.Exists(file))
            //         File.Delete(file);
            // }

            SkillBTData data = new SkillBTData();
            data.Store = new Dictionary<string, SkillBtVo>();

            for (int i = 0; i < skills.Count; i++)
            {
                SkillItemData skillItem = skills[i];
                SkillBtVo vo = skillItem.GetSkillData();

                if (!data.Store.ContainsKey(vo.SkillId))
                {
                    data.Store.Add(vo.SkillId, vo);
                }
            }

            if (data.Store.Count > 0)
            {
                string path = SkillSavePath + "data.binary";
                byte[] bytes = StreamManager.Instance.GetBytes(data);

                if (!Directory.Exists(SkillSavePath))
                    Directory.CreateDirectory(SkillSavePath);


                bytes = QuickLZ.compress(bytes);

                File.WriteAllBytes(path, bytes);

                string updateUrl = "http://localhost:7456/update-db";
                HttpClient hc = new HttpClient();
                var response = hc.GetAsync(updateUrl).Result;
                if (response.IsSuccessStatusCode)
                    LogMgr.Instance.Log("发送刷新数据请求");
                else
                    LogMgr.Instance.Log("刷新异常");

            }
        }

        public static void SetNodePosition(BaseNodeDesigner baseNode, Vector2 offset)
        {
            baseNode.Position = new Rect(baseNode.Position.x + offset.x, baseNode.Position.y + offset.y, baseNode.Position.width, baseNode.Position.height);

            if (baseNode is BaseCompositeNodeDesigner)
            {
                BaseCompositeNodeDesigner compositeNodeDesigner = baseNode as BaseCompositeNodeDesigner;
                for (int i = 0; i < compositeNodeDesigner.TransitionList.Count; i++)
                {
                    Transition transition = compositeNodeDesigner.TransitionList[i];
                    BaseNodeDesigner childNode = transition.ToNode;
                    SetNodePosition(childNode, offset);
                }
            }
        }
    }
}
