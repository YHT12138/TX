using UnityEngine;
using System.Collections;
using System.Xml.Serialization;

namespace BT
{
    [System.Serializable]
    public class Transition
    {
        public int From;
        public int To;

        [XmlIgnore]
        public BaseNodeDesigner ToNode;
        [XmlIgnore]
        public BaseNodeDesigner FromNode;
       
        public void Set(BaseNodeDesigner toNode, BaseNodeDesigner fromNode)
        {
            this.ToNode = toNode;
            this.FromNode = fromNode;

            From = fromNode.Id;
            To = toNode.Id;

            toNode.parent = fromNode;
        }
    }
}