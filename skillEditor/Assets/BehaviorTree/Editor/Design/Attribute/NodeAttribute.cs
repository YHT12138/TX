using System;

namespace BT
{
    public abstract class NodeAttribute : Attribute
    {
        public NodeAttribute(int index, string name, string desc, int useFlag)
        {
            this.Index = index;
            this.Name = name;
            this.Desc = desc;
            this.UseFlag = useFlag;
        }

        public int Index;
        public string Name;
        public string Desc;
        public int UseFlag;
    }
}
