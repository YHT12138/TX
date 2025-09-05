public class View
{
    /// <summary>
    /// 发送消息到Server
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <param Name="data"></param>
    /// <param Name="clientData"></param>
    protected void SendMessage(IModule module, sbyte cmd, C2SVo data, params object[] clientData)
    {
        ServerMgr.Instance.SendMessage(module, cmd, data, clientData);
    }

    /// <summary>
    /// 发送消息到Server
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <param Name="data"></param>
    /// <param Name="clientData"></param>
    protected void SendMessage(byte module, sbyte cmd, C2SVo data, params object[] clientData)
    {
        ServerMgr.Instance.SendMessage(module, cmd, data, clientData);
    }
}