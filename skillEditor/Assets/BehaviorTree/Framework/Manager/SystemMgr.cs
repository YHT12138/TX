using System;
using System.Collections.Generic;
using System.Reflection;

public class SystemMgr : Singleton<SystemMgr>
{
    //默认程序集
    private Assembly m_Assembly;
    //Unity程序集
    private Assembly m_UnityAssembly;
    //Id库
    private Dictionary<string, long> m_IdStore;
    //用户标识
    private string m_Uid;
    //设计时的宽高
    private float m_Width;
    private float m_Height;
    //资源路径
    private string m_ResourcePath;

    private const string UnityAssemblyName = "UnityEngine";

    public SystemMgr()
    {
        this.m_Assembly = Assembly.GetExecutingAssembly();
        this.m_UnityAssembly = System.Reflection.Assembly.Load(UnityAssemblyName);
        this.m_IdStore = new Dictionary<string, long>();
    }


    public long GetId(string type)
    {
        if (!this.m_IdStore.ContainsKey(type))
        {
            this.m_IdStore[type] = 0;
        }

        return this.m_IdStore[type]++;
    }


    public Type GetType(string name)
    {
        if (name.Contains(UnityAssemblyName))
        {
            return this.m_UnityAssembly.GetType(name);
        }

        return Type.GetType(name);
    }

    public Assembly Assembly
    {
        get { return m_Assembly; }
    }

    public object GetInstance(string classPath)
    {
        object obj = m_Assembly.CreateInstance(classPath);
        return obj;
    }

    public object GetInstance(Type type)
    {
        object obj = Activator.CreateInstance(type);
        return obj;
    }

    public T GetInstance<T>(Type type)
    {
        T obj = (T)Activator.CreateInstance(type);
        return obj;
    }

    public string Uid
    {
        get { return m_Uid; }
        set { m_Uid = value; }
    }

    public float Width
    {
        get { return m_Width; }
        set { m_Width = value; }
    }

    public float Height
    {
        get { return m_Height; }
        set { m_Height = value; }
    }

    public string ResourcePath
    {
        get { return m_ResourcePath; }
        set { m_ResourcePath = value; }
    }
}