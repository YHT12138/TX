using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

public enum SUCCESS_POLICY
{
    SUCCEED_ON_ONE,//当某一个节点返回成功时退出；
    SUCCEED_ON_ALL//当全部节点都返回成功时退出；
}