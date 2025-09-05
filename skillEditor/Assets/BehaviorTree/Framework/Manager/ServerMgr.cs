using System;
using System.Collections.Generic;

public class ServerMgr : Singleton<ServerMgr>
{

    //消息注册器的库
    private Dictionary<byte, Dictionary<sbyte, Action<S2CVo, object[]>>> m_MessageHandlers = new Dictionary<byte, Dictionary<sbyte, Action<S2CVo, object[]>>>();

    private List<S2CVo> m_ReceiveStore = new List<S2CVo>();
    private Dictionary<long, object[]> m_ClienDatas = new Dictionary<long, object[]>();

    /// <summary>
    /// 注册消息处理器
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <param Name="fun"></param>
    public void Register(byte module, sbyte cmd, Action<S2CVo, object[]> fun)
    {
        if (!this.m_MessageHandlers.ContainsKey(module))
        {
            this.m_MessageHandlers[module] = new Dictionary<sbyte, Action<S2CVo, object[]>>();
        }
        Dictionary<sbyte, Action<S2CVo, object[]>> cmdDic = m_MessageHandlers[module];

        cmdDic[cmd] = fun;

        this.Log("注册消息处理器，", "模块号:" + module, " 指令号:" + cmd);
    }

    /// <summary>
    /// 发送消息
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <param Name="data"></param>
    /// <param Name="clientData"></param>
    public void SendMessage(IModule module, sbyte cmd, C2SVo data, params object[] clientData)
    {
        SendMessage(module.GetCode(), cmd, data, clientData);
    }

    /// <summary>
    /// 发送消息
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <param Name="data"></param>
    /// <param Name="clientData"></param>
    public void SendMessage(byte module, sbyte cmd, C2SVo data, params object[] clientData)
    {
        C2SVo vo = PoolMgr.Instance.Impl<C2SVo>() as C2SVo;
        vo.Id = SystemMgr.Instance.GetId("ServerCode");
        vo.Uid = 123456;
        vo.UserName = "二狗蛋";
        vo.ModuleCode = module;
        vo.CmdCode = cmd;
        vo.Data = data;

        if (clientData != null)
        {
            m_ClienDatas.Add(vo.Id, clientData);
        }

        SocketManager.Instance.SendMessage(vo);
    }

    /// <summary>
    /// 消息返回
    /// </summary>
    /// <param Name="vo"></param>
    public void ReceiveMessage(S2CVo vo)
    {
        m_ReceiveStore.Add(vo);

        TimerHeap.Instance.CallLaterForce(1, DelayReceiveHandler);
    }

    /// <summary>
    /// 获取注册处理器
    /// </summary>
    /// <param Name="module"></param>
    /// <param Name="cmd"></param>
    /// <returns></returns>
    private Action<S2CVo, object[]> GetHandler(byte module, sbyte cmd)
    {
        if (!this.m_MessageHandlers.ContainsKey(module))
        {
            this.LogError("找不到对应的消息处理器，【模块号：" + module + "】");
            return null;
        }
        Dictionary<sbyte, Action<S2CVo, object[]>> cmdDic = this.m_MessageHandlers[module];


        if (!cmdDic.ContainsKey(cmd))
        {
            this.LogError("找不到对应的消息处理器，【模块号：" + module + "】【指令号：" + cmd + "】");
            return null;
        }

        Action<S2CVo, object[]> fun = cmdDic[cmd];

        return fun;
    }

    /// <summary>
    /// 检查消息返回
    /// </summary>
    private void DelayReceiveHandler()
    {
        if (this.m_ReceiveStore.Count > 0)
        {
            int len = this.m_ReceiveStore.Count;

            for (int i = 0; i < len; i++)
            {
                S2CVo vo = this.m_ReceiveStore[i];
                Action<S2CVo, object[]> handler = GetHandler(vo.ModuleCode, vo.CmdCode);
                object[] revertData = null;

                if (this.m_ClienDatas.ContainsKey(vo.Id))
                {
                    //需要附带缓存返回值的指令
                    revertData = this.m_ClienDatas[vo.Id];
                    this.m_ClienDatas.Remove(vo.Id);
                }

                try
                {
                    handler(vo, revertData);
                }
                catch (Exception exp)
                {
                    this.LogError("业务处理发生错误，【模块号：" + vo.ModuleCode + "】【指令号：" + vo.CmdCode + "】");
                    this.LogException(exp);
                }

            }

            this.m_ReceiveStore.Clear();
        }
    }
}