using System;
using System.Collections.Generic;

namespace BT
{
    [Serializable]
    public abstract class BaseCompositeNodeDesigner : BaseNodeDesigner
    {
        private List<Transition> m_TansitionList = new List<Transition>();

        public List<Transition> TransitionList
        {
            get { return m_TansitionList; }
            set { m_TansitionList = value; }
        }

        public virtual void AddNode(BaseNodeDesigner node)
        {
            if (node == null)
                return;

            if (HasNode(node))
            {
                throw new Exception(string.Format("已存在节点id:{0},Name:{1}", node.Id, node.Name));
            }

            node.parent = this;
            Transition transition = new Transition();
            transition.Set(node, this);
            m_TansitionList.Add(transition);
        }

        public virtual void RemoveNode(BaseNodeDesigner node)
        {
            if (node != null)
            {
                for (int i = 0; i < m_TansitionList.Count; i++)
                {
                    Transition transition = m_TansitionList[i];
                    if (transition != null)
                    {
                        if (transition.ToNode == node)
                        {
                            node.parent = null;
                            m_TansitionList.RemoveAt(i);
                            break;
                        }
                    }
                }
            }
        }

        public virtual bool HasNode(BaseNodeDesigner node)
        {
            if (node != null)
            {
                for (int i = 0; i < m_TansitionList.Count; i++)
                {
                    Transition transition = m_TansitionList[i];
                    if (transition != null)
                    {
                        if (transition.ToNode == node)
                            return true;
                    }
                }
            }
            return false;
        }
    }
}
