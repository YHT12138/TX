using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace BT
{
    public class ActionAttribute : NodeAttribute
    {
        public ActionAttribute(int index, string name, string desc, int useFlag) : base(index, name, desc, useFlag)
        {
        }
    }
}
