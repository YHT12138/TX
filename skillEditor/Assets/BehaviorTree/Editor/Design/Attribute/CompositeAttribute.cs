using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BT
{
    public class CompositeAttribute : NodeAttribute
    {
        public CompositeAttribute(int index, string name, string desc, int useFlag) : base(index, name, desc, useFlag)
        {
        }
    }
}
