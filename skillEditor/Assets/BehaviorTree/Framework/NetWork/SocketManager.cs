using System;
using System.Collections.Generic;
using System.Net.Sockets;
using System.Net;

/**
* Socket管理器
* @author Zeros
* */
public class SocketManager : Singleton<SocketManager>
{
    //socket对象
    private Socket m_Socket;
    //单次读取的数据长度
    private const int BuffSize = 256;
    //数据头的长度
    private const int HeadLen = 4;
    //数据缓冲区
    private byte[] m_Buffer;
    //合并用的临时数据队列
    private List<byte> m_FullBuffer;
    //待发送的数据缓存
    private List<C2SVo> m_CacheSendStore;
    //链接的ip
    private IPEndPoint m_NetAddress;
    //是否使用短链接
    private bool m_IsShortConnect;


    /**
     * 构造函数
     * */
    public SocketManager()
    {
        //初始化消息处理器的库
        m_Buffer = new byte[BuffSize];
        m_FullBuffer = new List<byte>();
        m_CacheSendStore = new List<C2SVo>();
    }


    /**
     * 初始化管理器
     * @param ip 绑定的ip地址
     * @param prot 绑定的端口号
     * @param m_IsShortConnect 是否使用短链接（通讯一次后自动断开）
     * */
    public void Init(string ip, int prot, bool isShortConnect = false)
    {
        //初始化socket对象

        m_NetAddress = new IPEndPoint(IPAddress.Parse(ip), prot);
        m_IsShortConnect = isShortConnect;
    }

    /**
     * 开始链接服务器
     * @param connectHandler 链接成功后的回调方法
     */
    public void Connect(Action connectHandler = null)
    {
        if (m_Socket == null || !m_Socket.Connected)
        {
            //初始化socket对象
            m_Socket = new Socket(AddressFamily.InterNetwork, SocketType.Stream, ProtocolType.Tcp);

            m_Socket.BeginConnect(m_NetAddress, new AsyncCallback(ConnectSuccessHandler), connectHandler);
        }
    }

    /**
     * 链接服务器成功的消息
     */
    private void ConnectSuccessHandler(IAsyncResult async)
    {
        this.Log("链接成功,", "ip:" + m_Socket.RemoteEndPoint, "prot:" + m_NetAddress.Port);

        try
        {
            if (!m_Socket.Connected)
            {
                this.LogError("无法链接服务器，请检查设置！");
                return;
            }
            m_Socket.EndConnect(async);
            //启动异步数据监听
            m_Socket.BeginReceive(m_Buffer, 0, HeadLen, SocketFlags.None, new AsyncCallback(ReceiveCallback), 0);
        }
        catch (Exception)
        {
            this.LogError("链接已断开！！");
        }

        Action handler = (Action)async.AsyncState;
        if (handler != null)
        {
            handler();
        }
    }

    /**
     * 收到返回值
     */
    private void ReceiveCallback(IAsyncResult async)
    {
        try
        {
            int leftLen = (int)async.AsyncState;
            int readSize = 0;
            if (leftLen == 0)
            {
                //读取数据头的长度
                leftLen = ByteUtils.GetInt32(m_Buffer, 0);
                if (leftLen == 0)
                {
                    this.LogError("无法链接服务器，请检查设置！");
                    return;
                }
                //计算出实际该读取的数据长度
                readSize = leftLen > BuffSize ? BuffSize : BuffSize - leftLen;
                //下次开始读取实际数据
                m_Socket.BeginReceive(m_Buffer, 0, readSize, SocketFlags.None, new AsyncCallback(ReceiveCallback), leftLen);
            }
            else
            {
                readSize = leftLen > BuffSize ? BuffSize : leftLen;
                if (leftLen > BuffSize)
                {
                    //该条数据并不完整，直接添加到队列中，等待下次补全
                    m_FullBuffer.AddRange(m_Buffer);
                    leftLen = leftLen - readSize;
                }
                else
                {
                    //处理整个数据包中的最后一段
                    byte[] partBytes = new byte[readSize];
                    Array.Copy(m_Buffer, 0, partBytes, 0, readSize);
                    m_FullBuffer.AddRange(partBytes);

                    //合并成一条完整的数据
                    byte[] bytes = m_FullBuffer.ToArray();
                    m_FullBuffer.Clear();

                    //将需要读取的数据重置为只有数据头长度的值
                    readSize = HeadLen;
                    leftLen = 0;

                    S2CVo vo = null;
                    try
                    {
                        vo = StreamManager.Instance.GetVo(bytes) as S2CVo;
                    }
                    catch (Exception)
                    {
                        this.LogError("数据转换错误，【模块号：" + vo.ModuleCode + "】【指令号：" + vo.CmdCode + "】");
                        return;
                    }

                    if (vo.Code <= -100)
                    {
                        this.LogError("收到消息【通讯层处理错误：" + vo.Code + "】");
                    }
                    else
                    {
                        //保存到消息队列中，由Handler方法来处理，主要是解决unity不能多线程的问题
                        ServerMgr.Instance.ReceiveMessage(vo);

                        this.Log("收到消息【模块号：" + vo.ModuleCode + "】【指令号：" + vo.CmdCode + "】【数据长度：" + bytes.Length + "】");

                        if (m_IsShortConnect && m_Socket.Connected)
                        {
                            m_Socket.Shutdown(SocketShutdown.Both);
                            m_Socket.Disconnect(false);
                            m_Socket.Close();
                            return;
                        }
                    }
                }

                m_Socket.BeginReceive(m_Buffer, 0, readSize, SocketFlags.None, new AsyncCallback(ReceiveCallback), leftLen);
            }
        }
        catch (Exception)
        {
            this.LogError("消息处理发生错误");
            if (m_IsShortConnect && m_Socket.Connected)
            {
                m_Socket.Shutdown(SocketShutdown.Both);
                m_Socket.Disconnect(false);
                m_Socket.Close();
                return;
            }
        }
    }

    /// <summary>
    /// 向服务端发送消息
    /// </summary>
    /// <param Name="vo"></param>
    public void SendMessage(C2SVo vo)
    {
        if (m_Socket == null || !m_Socket.Connected)
        {

            m_CacheSendStore.Add(vo);
            Connect(PushCacheStore);
            return;
        }

        SendMsgToServer(vo);
    }

    /// <summary>
    /// 将断开连接时缓存的数据推送到服务器
    /// </summary>
    private void PushCacheStore()
    {
        int len = m_CacheSendStore.Count;
        for (int i = 0; i < len; i++)
        {
            SendMsgToServer(m_CacheSendStore[i]);
        }

        m_CacheSendStore.Clear();
    }

    /// <summary>
    /// 向服务端发送消息
    /// </summary>
    /// <param Name="vo"></param>
    private void SendMsgToServer(C2SVo vo)
    {
        try
        {
            //数据对象转化为bytes
            byte[] voBytes = StreamManager.Instance.GetBytes(vo);
            if (voBytes == null)
            {
                //数据转型失败，如果是短链接模式，则同时断开链接
                if (m_IsShortConnect && m_Socket.Connected)
                {
                    m_Socket.Shutdown(SocketShutdown.Both);
                    m_Socket.Disconnect(false);
                    m_Socket.Close();
                }
                return;
            }
            int len = voBytes.Length;
            byte[] bytes = new byte[len + 4];
            //将数据的长度写入到数据头重
            ByteUtils.WriteInt32(bytes, 0, len);
            voBytes.CopyTo(bytes, 4);

            this.Log("发送消息【模块：" + vo.ModuleCode + "】【指令：" + vo.CmdCode + "】【数据长度：" + len + "】");

            m_Socket.Send(bytes);
        }
        catch (Exception)
        {
            this.LogError("无法发送消息，链接已断开！！");
        }
    }
}