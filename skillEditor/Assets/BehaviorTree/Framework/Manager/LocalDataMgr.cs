using System;
using System.IO;
using System.Threading;
using UnityEngine;

public class LocalDataMgr : Singleton<LocalDataMgr>, IForceUpdate
{

    private Action<bool> m_Handler;
    private bool m_IsDone;

    private ILocalDataParser m_Parser;

    public void Load(ILocalDataParser parser, Action<bool> callback = null)
    {
        this.m_Parser = parser;
        this.m_Handler = callback;

        if (this.m_IsDone)
        {
            Complete(true);
            return;
        }

        GameResMgr.Instance.GetConfigBytesAsync("LocalData", CompleteHandler);
        
    }

    public bool HasInited
    {
        get { return m_IsDone; }
    }

    private void CompleteHandler(object data, object args)
    {
        if (data != null)
        {
            byte[] bytes = null;
            if (data is TextAsset)
            {
                bytes = (data as TextAsset).bytes;
            }
            else
            {
                bytes = data as byte[];
            }

            UpdateManager.Instance.AddHandler(this);

            ThreadPool.QueueUserWorkItem(new WaitCallback(LocalDataProgressThread), bytes);
        }
        else
        {
            Complete(false);
        }
    }

    private void LocalDataProgressThread(object obj)
    {
        if (this.m_Parser == null)
        {
            this.LogError("解析器不存在！");
            return;
        }

        try
        {
            byte[] bytes = obj as byte[];
            using (MemoryStream ms = new MemoryStream(bytes))
            {
                BinaryReader binaryReader = new BinaryReader(ms);
                this.m_Parser.WriteBinaryData(binaryReader);
            }

            this.m_IsDone = true;
        }
        catch (Exception ept)
        {
            this.LogException(ept);
        }
    }

    public void OnUpdate(float deltaTime)
    {
        if (!this.m_IsDone)
            return;

        Complete(true);
    }

    private void Complete(bool success)
    {
        UpdateManager.Instance.RemoveHandler(this);

        Action<bool> callback = this.m_Handler;
        this.m_Handler = null;
        if (callback != null)
        {
            callback(success);
        }
    }
}
