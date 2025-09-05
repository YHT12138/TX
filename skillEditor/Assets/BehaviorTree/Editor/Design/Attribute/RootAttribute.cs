using System;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;
namespace BT
{

    public class RootAttribute : NodeAttribute
    {
        public RootAttribute(int index, string name, string desc, int useFlag) : base(index, name, desc, useFlag)
        {
        }
    }
}
