using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

public class ScrollView<T> where T:SubPanel, new()
{
    //滚动组件
    private ScrollRect m_ScrollRect;
    //元素列表
    private List<T> m_ElmList = new List<T>();
    //分隔符显示列表
    private List<GameObject> m_SplitList = new List<GameObject>();
    //容器
    private RectTransform m_RectTransform;
    //元素的原始对象，拷贝用
    private GameObject m_OriginalGo;
    //分割元素的原始对象，拷贝用
    private GameObject m_SplitGo;
    //元素的上限
    private int m_Limit;
    //点击响应
    private Action<T> m_ClickHandler;
    //元素数量
    private int m_Count;

    /// <summary>
    /// 初始化
    /// </summary>
    /// <param Name="scrollRect"></param>
    /// <param Name="originalGo"></param>
    /// <param Name="splitGo"></param>
    /// <param Name="limit"></param>
    public void Init(ScrollRect scrollRect, GameObject originalGo, GameObject splitGo = null, int limit = -1)
    {
        this.m_ScrollRect = scrollRect;
        this.m_RectTransform = this.m_ScrollRect.content;
        this.m_OriginalGo = originalGo;
        this.m_SplitGo = splitGo;
        this.m_Limit = limit;
        this.m_Count = 0;

        this.m_OriginalGo.SetActive(false);
    }


    /// <summary>
    /// 添加一个元素
    /// </summary>
    /// <param Name="arg"></param>
    /// <returns></returns>
    public T AddElm(params object[] arg)
    {
        if (this.m_Limit > 0 && this.m_Count >= this.m_Limit)
        {
            //数量大于限制的上限，删除第一个。
            RemoveAt(0);
            this.m_Count--;
        }

        if (this.m_SplitGo != null && this.Count > 0)
        {
            //添加分隔符显示
            GameObject splitGo = GetSplitGo(this.Count);
            splitGo.SetActive(true);

        }

        T elm = GetCacheSubPanel(this.Count);
        elm.Open(arg);
        elm.Show();
        elm.ScrollIndex = this.Count;

        this.m_Count++;

        LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);

        return elm;
    }

    /// <summary>
    /// 获取一个已创建的元素
    /// </summary>
    /// <param Name="index"></param>
    /// <returns></returns>
    public T GetElm(int index)
    {
        if (index >= Count)
            return null;

        return this.m_ElmList[index];
    }

    /// <summary>
    /// 移除指定索引的元素
    /// </summary>
    /// <param Name="index"></param>
    public void RemoveAt(int index)
    {
        if (index >= Count)
            return;

        if (this.m_SplitGo != null)
        {
            //移除分隔符显示
            if (index != this.Count - 1)
            {
                GameObject splitGo = this.m_SplitList[index];
                this.m_SplitList.RemoveAt(index);
                splitGo.SetActive(false);
                this.m_SplitList.Add(splitGo);
            }
        }

        //移除引用
        T elm = this.m_ElmList[index];
        this.m_ElmList.RemoveAt(index);

        //将移除的对象放到列表最后
        elm.DisplayObject.SetActive(false);
        UIEventListener.Get(elm.ClickRespondObject).onClick = null;

        this.m_ElmList.Add(elm);
        this.m_Count--;

    }

    /// <summary>
    /// 清空显示
    /// </summary>
    public void Clear()
    {
        for (int i = 0; i < this.m_Count; i++)
        {
            T elm = this.m_ElmList[i];
            if (elm.DisplayObject.activeSelf)
            {
                elm.Hide();
                UIEventListener.Get(elm.ClickRespondObject).onClick = null;
            }
        }

        for (int i = 0; i < this.m_SplitList.Count; i++)
        {
            GameObject splitGo = this.m_SplitList[i];
            if (splitGo.activeSelf)
                splitGo.SetActive(false);
        }

        this.m_Count = 0;
    }

    public void Show()
    {
        for (int i = 0; i < this.Count; i++)
        {
            T elm = this.m_ElmList[i];
            elm.Show();
        }
    }

    public void Hide()
    {
        for (int i = 0; i < this.Count; i++)
        {
            T elm = this.m_ElmList[i];
            elm.Hide();
        }
    }

    public void ResetVerticalPosition()
    {
        this.m_ScrollRect.verticalNormalizedPosition = 1;
        LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
    }

    public void ResetHorizontalPosition()
    {
        this.m_ScrollRect.horizontalNormalizedPosition = 1;
        LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param Name="handler"></param>
    public void AddClickHandler(Action<T> handler)
    {
        this.m_ClickHandler = handler;
    }


    public void RemoveClickHandler()
    {
        this.m_ClickHandler = null;
    }

    /// <summary>
    /// 点击响应
    /// </summary>
    /// <param Name="eData"></param>
    private void ItemClickHandler(PointerEventData eData)
    {
        if (this.m_ClickHandler != null)
        {
            if (this.m_ElmList.Count > 0)
            {
                int len = this.m_ElmList.Count;
                for (int i = 0; i < len; i++)
                {
                    T t = this.m_ElmList[i];
                    if (t.ClickRespondObject == eData.pointerPress)
                    {
                        this.m_ClickHandler(t);
                        return;
                    }
                }
            }
        }
    }

    /// <summary>
    /// 获取一个新的显示对象
    /// </summary>
    /// <param Name="index"></param>
    /// <returns></returns>
    private T GetCacheSubPanel(int index)
    {
        while (index >= this.m_ElmList.Count)
        {
            GameObject go = GameObject.Instantiate(this.m_OriginalGo);

            go.transform.SetParent(this.m_RectTransform);
            go.transform.localScale = Vector3.one;
            go.transform.localPosition = Vector3.zero;

            T subPanel = new T();
            subPanel.SetDisplayObject(go);
            

            this.m_ElmList.Add(subPanel);
        }

        T elm = this.m_ElmList[index];

        if (this.m_ClickHandler != null)
            UIEventListener.Get(elm.ClickRespondObject).onClick = ItemClickHandler;
        //else
            //UIEventListener.Get(elm.ClickRespondObject).onClick = null;

        return elm;
    }

    /// <summary>
    /// 获取一个分隔符显示对象
    /// </summary>
    /// <param Name="index"></param>
    /// <returns></returns>
    private GameObject GetSplitGo(int index)
    {
        while (index >= this.m_SplitList.Count)
        {
            GameObject go = GameObject.Instantiate(this.m_SplitGo);

            go.transform.SetParent(this.m_RectTransform);
            go.transform.localScale = Vector3.one;
            go.transform.localPosition = Vector3.zero;


            this.m_SplitList.Add(go);
        }

        GameObject splitGo = this.m_SplitList[index];

        return splitGo;
    }


    /// <summary>
    /// 数量
    /// </summary>
    public int Count
    {
        get { return this.m_Count; }
    }

    public float Width
    {
        get { return this.m_RectTransform.sizeDelta.x; }
    }

    public float Height
    {
        get { return this.m_RectTransform.sizeDelta.y; }
    }

    public void RollTo(float x, float y)
    {
        this.m_RectTransform.transform.localPosition = new Vector3(x, y, 0);
        LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
    }

    public Rect ViewSize
    {
        get
        {
            if (this.m_ScrollRect != null && this.m_ScrollRect.viewport != null)
                return this.m_ScrollRect.viewport.rect;

            return Rect.zero;
        }
    }

    public Rect ContentSize
    {
        get
        {
            if (this.m_ScrollRect != null && this.m_ScrollRect.content != null)
                return this.m_ScrollRect.content.rect;

            return Rect.zero;
        }
    }

    /// <summary>
    /// 滚动到最左侧
    /// </summary>
    public void ScrollToLeft()
    {
        this.HorizontalNormalizedPosition = 1;
    }

    /// <summary>
    /// 滚动到最右侧
    /// </summary>
    public void ScrollToRight()
    {
        this.HorizontalNormalizedPosition = 0;
    }

    /// <summary>
    /// 滚动到顶部
    /// </summary>
    public void ScrollToTop()
    {
        this.VerticalNormalizedPosition = 1;
    }

    /// <summary>
    /// 滚动到底部
    /// </summary>
    public void ScrollToBottom()
    {
        this.VerticalNormalizedPosition = 0;
    }

    public float HorizontalNormalizedPosition
    {
        get
        {
            if (this.m_ScrollRect != null)
                return this.m_ScrollRect.horizontalNormalizedPosition;

            return 0;
        }
        set
        {
            if (this.m_ScrollRect != null)
            {
                LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
                this.m_ScrollRect.horizontalNormalizedPosition = value;
            }
        }
    }

    public float VerticalNormalizedPosition
    {
        get
       {
            if (this.m_ScrollRect != null)
                return this.m_ScrollRect.verticalNormalizedPosition;

            return 0;
        }
        set
        {
            if (this.m_ScrollRect != null)
            {
                LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
                this.m_ScrollRect.verticalNormalizedPosition = value;
            }
        }
    }

    public Vector2 NormalizedPosition
    {
        get
        {
            if (this.m_ScrollRect != null)
                return this.m_ScrollRect.normalizedPosition;

            return Vector2.zero;
        }
        set
        {
            if (this.m_ScrollRect != null)
            {
                LayoutRebuilder.ForceRebuildLayoutImmediate(this.m_RectTransform);
                this.m_ScrollRect.normalizedPosition = value;
            }
        }
    }

    public GameObject GameObject
    {
        get { return this.m_ScrollRect.gameObject; }
    }
}