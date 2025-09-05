using UnityEngine;
using UnityEditor;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.IO;

namespace BT.Editor
{
    public static class Pasteboard
    {
        static string path = "D:\\skillcopy.xml";
        static string msCopyNodeBuffer;

        public static string copyNodeBuffer
        {
            get { return msCopyNodeBuffer; }
            set { msCopyNodeBuffer = value; }
        }

        public static void CopySkillToDisc(string content)
        {
            File.WriteAllText(path, content);
        }

        public static bool ExistCopySkill()
        {
            return File.Exists(path);
        }

        public static string GetSkillFromDisc()
        {
            if (File.Exists(path))
                return File.ReadAllText(path);
            return null;
        }

        public static void DeleteCopySkill()
        {
            if (File.Exists(path))
                File.Delete(path);
        }
    }

    [System.Serializable]
    public class CopyNode
    {
        public BaseNodeDesigner copyNode;
        public List<CopyNode> childNode = new List<CopyNode>();

        public static void FreshTransition(CopyNode node)
        {
            if (node.childNode.Count > 0)
            {
                if (node.copyNode is BaseCompositeNodeDesigner)
                {
                    BaseCompositeNodeDesigner compositeNodeDesigner = node.copyNode as BaseCompositeNodeDesigner;
                    compositeNodeDesigner.TransitionList.Clear();
                    for (int i = 0; i < node.childNode.Count; i++)
                    {
                        CopyNode child = node.childNode[i];
                        Transition transition = new Transition();
                        transition.From = compositeNodeDesigner.Id;
                        transition.FromNode = compositeNodeDesigner;
                        transition.To = child.copyNode.Id;
                        transition.ToNode = child.copyNode;
                        child.copyNode.parent = compositeNodeDesigner;
                        compositeNodeDesigner.TransitionList.Add(transition);
                        FreshTransition(child);
                    }
                }
            }
        }
    }
}