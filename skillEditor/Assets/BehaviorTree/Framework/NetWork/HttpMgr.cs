using System;
using System.Collections.Generic;
using System.Net.NetworkInformation;
using System.Net.Sockets;
using UnityEngine;

public class HttpMgr : Singleton<HttpMgr>
{
    private Action<string> m_Action;

    private Transform m_StarTransform;
    private Transform m_CacheTransform;

    private Dictionary<HttpGetterMono, Action<bool, string>> m_HttpGetterStore = new Dictionary<HttpGetterMono, Action<bool, string>>();
    private List<HttpGetterMono> m_HttpGetterPool = new List<HttpGetterMono>();

    public void Init(Transform starTransform, Transform cacheTransform)
    {
        this.m_StarTransform = starTransform;
        this.m_CacheTransform = cacheTransform;
    }

    /// <summary>
    /// HttpGet请求
    /// </summary>
    /// <param Name="url"></param>
    /// <param Name="handler"></param>
    public void HttpGet(string url, Action<bool, string> handler)
    {
        HttpGetterMono httpGetter = GetHttpGetter();
        this.m_HttpGetterStore.Add(httpGetter, handler);
        httpGetter.AddEventListener(HttpEventType.Error, HttpGetterErrorHandler);
        httpGetter.AddEventListener(HttpEventType.Complete, HttpGetterCompleteHandler);
        httpGetter.Send(url, this.m_StarTransform, this.m_CacheTransform);
    }

    /// <summary>
    /// 请求失败
    /// </summary>
    /// <param Name="target"></param>
    /// <param Name="args"></param>
    private void HttpGetterErrorHandler(IEventListener<HttpEventType> target, object args)
    {
        HttpGetterMono httpGetter = target as HttpGetterMono;
        if (httpGetter != null && this.m_HttpGetterStore.ContainsKey(httpGetter))
        {
            Action<bool, string> action = this.m_HttpGetterStore[httpGetter];
            this.m_HttpGetterStore.Remove(httpGetter);
            if (action != null)
            {
                action(false, null);
                httpGetter.Stop();
            }
        }
    }

    private void HttpGetterCompleteHandler(IEventListener<HttpEventType> target, object args)
    {
        HttpGetterMono httpGetter = target as HttpGetterMono;
        if (httpGetter != null && this.m_HttpGetterStore.ContainsKey(httpGetter))
        {
            Action<bool, string> action = this.m_HttpGetterStore[httpGetter];
            this.m_HttpGetterStore.Remove(httpGetter);
            if (action != null)
            {
                action(true, httpGetter.RequestInfo);
                httpGetter.Stop();
            }
        }
    }

    /// <summary>
    /// 停止所有请求
    /// </summary>
    public void StopAll()
    {
        Dictionary<HttpGetterMono, Action<bool, string>>.Enumerator em = this.m_HttpGetterStore.GetEnumerator();
        while (em.MoveNext())
        {
            em.Current.Key.Stop();
            this.m_HttpGetterPool.Add(em.Current.Key);
        }
        em.Dispose();
        this.m_HttpGetterStore.Clear();
    }

    /// <summary>
    /// 停止HttpGet请求
    /// </summary>
    /// <param Name="url"></param>
    public void StopGetter(string url)
    {
        HttpGetterMono httpGetter = null;
        Dictionary<HttpGetterMono, Action<bool, string>>.Enumerator em = this.m_HttpGetterStore.GetEnumerator();
        while (em.MoveNext())
        {
            if (em.Current.Key.Url == url)
            {
                httpGetter = em.Current.Key;
                break;
            }
        }
        em.Dispose();

        if (httpGetter != null)
        {
            this.m_HttpGetterStore.Remove(httpGetter);
            httpGetter.Stop();
            this.m_HttpGetterPool.Add(httpGetter);
        }
    }

    public HttpGetterMono GetHttpGetter()
    {
        if (this.m_HttpGetterPool.Count > 0)
        {
            HttpGetterMono httpGetter = this.m_HttpGetterPool[0];
            this.m_HttpGetterPool.RemoveAt(0);
            return httpGetter;
        }

        GameObject go = new GameObject();
        go.name = "HttpGetter";
        return go.AddComponent<HttpGetterMono>();
    }


    /// <summary>
    /// 获取本机IP
    /// </summary>
    /// <param Name="type">要获取的IP类型</param>
    /// <returns></returns>
    public string GetIp(IpAddressType type)
    {
        if (type == IpAddressType.IPv6 && !Socket.OSSupportsIPv6)
        {
            return null;
        }

        string output = "";

        foreach (NetworkInterface item in NetworkInterface.GetAllNetworkInterfaces())
        {
#if UNITY_EDITOR
            NetworkInterfaceType _type1 = NetworkInterfaceType.Wireless80211;
            NetworkInterfaceType _type2 = NetworkInterfaceType.Ethernet;

            if ((item.NetworkInterfaceType == _type1 || item.NetworkInterfaceType == _type2) && item.OperationalStatus == OperationalStatus.Up)
#endif 
            {
                foreach (UnicastIPAddressInformation ip in item.GetIPProperties().UnicastAddresses)
                {
                    //IPv4
                    if (type == IpAddressType.IPv4)
                    {
                        if (ip.Address.AddressFamily == AddressFamily.InterNetwork)
                        {
                            output = ip.Address.ToString();
                            //Debug.Log("IP:" + output);
                        }
                    }

                    //IPv6
                    else if (type == IpAddressType.IPv6)
                    {
                        if (ip.Address.AddressFamily == AddressFamily.InterNetworkV6)
                        {
                            output = ip.Address.ToString();
                        }
                    }
                }
            }
        }
        return output;
    }
}