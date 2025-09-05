using System.Collections;
using System.Collections.Generic;
using System;


namespace BT
{
    [Serializable]
    public class SkillItemData
    {
        // public string skillId;
        public string SkillName;
        public string Desc;
        public List<BaseNodeDesigner> NodeList = new List<BaseNodeDesigner>();

        public SkillBtVo SkillVo = new SkillBtVo();

        public int GenNodeID()
        {
            int id = 0;
            for (int i = 0; i < NodeList.Count; i++)
            {
                BaseNodeDesigner node = NodeList[i];
                if (id <= node.Id)
                    id = node.Id;
            }
            return ++id;
        }

        public void AddNode(BaseNodeDesigner node)
        {
            if (node == null)
                return;

            if (HasNode(node))
            {
                throw new Exception(string.Format("已存在节点id:{0},Name:{1}", node.Id, node.Name));
            }

            NodeList.Add(node);
        }

        public void RemoveNode(BaseNodeDesigner node)
        {
            if (node != null)
            {
                for (int i = 0; i < NodeList.Count; i++)
                {
                    BaseNodeDesigner tempNode = NodeList[i];
                    if (tempNode != null && tempNode.Id == node.Id)
                    {
                        tempNode.parent = null;
                        NodeList.RemoveAt(i);
                        break;
                    }
                }
            }
        }

        public bool HasNode(BaseNodeDesigner node)
        {
            if (node != null)
            {
                for (int i = 0; i < NodeList.Count; i++)
                {
                    BaseNodeDesigner tempNode = NodeList[i];
                    if (tempNode != null && tempNode.Id == node.Id)
                        return true;
                }
            }
            return false;
        }

        public BaseNodeDesigner FindNode(int id)
        {
            for (int i = 0; i < NodeList.Count; i++)
            {
                BaseNodeDesigner node = NodeList[i];
                if (node != null && node.Id == id)
                    return node;
            }
            return null;
        }

        public string SkillId
        {
            get
            {
                return this.SkillVo.SkillId;
            }
            set
            {
                this.SkillVo.SkillId = value;
            }
        }

        public SkillBtVo GetSkillData()
        {
            //找出根节点

            BaseCompositeNodeDesigner rootNode = null;

            for (int i = 0; i < NodeList.Count; i++)
            {
                BaseNodeDesigner tempNode = NodeList[i];
                if (tempNode is BaseCompositeNodeDesigner)
                {
                    BaseCompositeNodeDesigner baseCompositeNodeDesigner = tempNode as BaseCompositeNodeDesigner;
                    if (baseCompositeNodeDesigner.parent == null)
                    {
                        rootNode = baseCompositeNodeDesigner;
                        break;
                    }
                }
            }

            // SkillBtVo skillBt = new SkillBtVo();
            // skillBt.SkillId = skillId;
            // skillBt.SkillName = SkillName;
            if (rootNode != null)
                this.SkillVo.Node = rootNode.GetNodeData() as BaseCompositeBtNodeVo;

            return SkillVo;
        }
    }
}
