using System;
using System.Collections.Generic;

public class PoolManager : Singleton<PoolManager>
{

    private Dictionary<Type, List<IPoolInstance>> m_Store = new Dictionary<Type, List<IPoolInstance>>();
    private const string InterfaceName = "IPoolInstance";

    private const int Capacity = 50;

    /// <summary>
    /// 从池子中获取一个实例
    /// </summary>
    /// <typeparam Name="T"></typeparam>
    /// <returns></returns>
    public T Impl<T>() where T : IPoolInstance
    {
        Type type = typeof (T);
        if (type.GetInterface(InterfaceName) == null)
        {
            //不是对象池类型
            LogMgr.Instance.LogWarning(type.Name, "不是对象池类型!");
            return default(T);
        }


        if (!m_Store.ContainsKey(type))
        {
            //没有就对应的池子就创建
            m_Store[type] = new List<IPoolInstance>(Capacity);
        }

        List<IPoolInstance> poolList = m_Store[type];
        IPoolInstance ins;
        if (poolList.Count > 0)
        {
            //取出池子中第一个元素
            ins = poolList[0];
            poolList.RemoveAt(0);
        }
        else
        {
            //创建一个新的对象
            ins = Activator.CreateInstance(type) as IPoolInstance;
        }

        //初始化
        ins.Impl();

        return (T)ins;
    }

    /// <summary>
    /// 从池子中获取一个实例
    /// </summary>
    /// <typeparam Name="T"></typeparam>
    /// <returns></returns>
    public IPoolInstance Impl(Type type)
    {
        if (type.GetInterface(InterfaceName) == null)
        {
            //不是对象池类型
            LogMgr.Instance.LogWarning(type.Name, "不是对象池类型!");
            return null;
        }


        if (!m_Store.ContainsKey(type))
        {
            //没有就对应的池子就创建
            m_Store[type] = new List<IPoolInstance>(Capacity);
        }

        List<IPoolInstance> poolList = m_Store[type];
        IPoolInstance ins;
        if (poolList.Count > 0)
        {
            //取出池子中第一个元素
            ins = poolList[0];
            poolList.RemoveAt(0);
        }
        else
        {
            //创建一个新的对象
            ins = Activator.CreateInstance(type) as IPoolInstance;
        }

        //初始化
        ins.Impl();

        return ins;
    }

    /// <summary>
    /// 回收对象
    /// </summary>
    /// <param Name="ins"></param>
    public void Recover(IPoolInstance ins)
    {
        if (ins == null)
            return;

        Type type = ins.GetType();

        if (!m_Store.ContainsKey(type))
        {
            //没有就对应的池子就创建
            m_Store[type] = new List<IPoolInstance>(Capacity);
        }

        List<IPoolInstance> poolList = m_Store[type];
        if (poolList.Contains(ins))
        {
            //重复回收,忽略处理
            LogMgr.Instance.LogWarning("对象池中已存在该对象，出现重复回收的问题，请检查代码。");
            return;
        }

        //调用销毁对象内部数据
        ins.Recover();
        poolList.Add(ins);
    }
}
