using System.Collections;
using UnityEngine;
using UnityEngine.Networking;

public class HttpGetterMono : MonoBehaviourEventListener<HttpEventType>
{
    private string m_Url;
    private Transform m_StartTransform;
    private Transform m_CacheTransform;
    private UnityWebRequest m_Request;
    private Coroutine m_Coroutine;
    private uint m_TimeOutId = 0;

    private const float Timeout = 3;

    private IEnumerator CoroutineFun(string url)
    {
        this.m_Request = UnityWebRequest.Get(this.m_Url);

        yield return this.m_Request.SendWebRequest();

        if (this.m_TimeOutId > 0)
        {
            TimerHeap.Instance.RemoveTimer(this.m_TimeOutId);
            this.m_TimeOutId = 0;
        }

        //异常处理
        if (this.m_Request.isHttpError || this.m_Request.isNetworkError)
        {
            this.LogWarning("HttpGet发生错误：", this.m_Request.error);
            this.DispatchEvent(HttpEventType.Error);
        }
        else
        {
            this.DispatchEvent(HttpEventType.Complete);
        }
    }

    public void Stop()
    {
        ClearEventListener();

        if (this.m_TimeOutId > 0)
        {
            TimerHeap.Instance.RemoveTimer(this.m_TimeOutId);
            this.m_TimeOutId = 0;
        }

        if (this.m_Coroutine != null)
        {
            StopCoroutine(this.m_Coroutine);
            this.m_Coroutine = null;
        }

        if (this.m_Request != null)
        {
            this.m_Request.Dispose();
            this.m_Request = null;
        }

        this.gameObject.SetActive(false);

        if (this.m_CacheTransform != null && this.gameObject.transform.parent != this.m_CacheTransform)
            this.gameObject.transform.SetParent(this.m_CacheTransform);
    }

    public void Send(string url, Transform starTransform = null, Transform cacheTransform = null)
    {
        this.m_Url = url;
        this.m_StartTransform = starTransform;
        this.m_CacheTransform = cacheTransform;

        if (string.IsNullOrEmpty(this.m_Url))
            return;

        if (this.m_Coroutine != null)
        {
            StopCoroutine(this.m_Coroutine);
            this.m_Coroutine = null;
        }

        this.gameObject.SetActive(true);
        if (this.m_StartTransform != null && this.gameObject.transform.parent != this.m_StartTransform)
            this.gameObject.transform.SetParent(this.m_StartTransform);


        if (this.m_TimeOutId > 0)
        {
            TimerHeap.Instance.RemoveTimer(this.m_TimeOutId);
            this.m_TimeOutId = 0;
        }
        this.m_TimeOutId = TimerHeap.Instance.CallLaterForce(Timeout, TimeoutHandler);

        this.m_Coroutine = StartCoroutine(CoroutineFun(this.m_Url));

    }

    private void TimeoutHandler()
    {
        this.m_TimeOutId = 0;
        if (this.m_Coroutine != null)
        {
            StopCoroutine(this.m_Coroutine);
            this.m_Coroutine = null;
        }

        this.DispatchEvent(HttpEventType.Error);
    }

    public string RequestInfo
    {
        get
        {
            if (this.m_Request != null && this.m_Request.isDone)
            {
                return this.m_Request.downloadHandler.text;
            }

            return null;
        }
    }

    public string Url
    {
        get { return this.m_Url; }
    }
}
