using System;
using System.Collections.Generic;
using System.Linq;
public class S2CVo : IPoolInstance
{
    public long Id;
    public byte ModuleCode;
    public sbyte CmdCode;
    public sbyte Code;
    public object Data;


    public void Impl()
    {

    }

    public void Recover()
    {
        Id = 0;
        ModuleCode = 0;
        CmdCode = 0;
        Code = 0;
        Data = null;
    }
}