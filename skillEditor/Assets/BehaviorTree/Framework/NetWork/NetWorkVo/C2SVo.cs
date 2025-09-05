public class C2SVo : IPoolInstance
{
    public long Id;
    public long Uid;
    public string UserName;
    public byte ModuleCode;
    public sbyte CmdCode;
    public object Data;


    public void Impl()
    {

    }

    public void Recover()
    {
        Id = 0;
        Uid = 0;
        UserName = null;
        ModuleCode = 0;
        CmdCode = 0;
        Data = null;
    }
}
