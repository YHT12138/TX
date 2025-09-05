using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.EventSystems;
using UnityEngine.UI;

public class ToggleGroups<T> where T:SubPanel, IToggleElm, new()
{
    //元素列表
    private List<T> m_ElmList = new List<T>();
    //容器
    private RectTransform m_RectTransform;
    //元素的原始对象，拷贝用
    private GameObject m_OriginalGo;
    //点击响应
    private Action<T> m_SelectHandler;
    //已选择的对象
    private T m_SelectedItem;
    //元素数量
    private int m_Count;

    /// <summary>
    /// 初始化
    /// </summary>
    /// <param Name="parent"></param>
    /// <param Name="originalGo"></param>
    public void Init(Transform parent, GameObject originalGo)
    {
        this.m_RectTransform = (RectTransform)parent;
        this.m_OriginalGo = originalGo;
        this.m_Count = 0;
    }

    /// <summary>
    /// 添加一个元素
    /// </summary>
    /// <param Name="arg"></param>
    /// <returns></returns>
    public T AddElm(params object[] arg)
    {
        T elm = GetCacheSubPanel(this.Count);
        elm.Open(arg);
        elm.Show();

        this.m_Count++;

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
        for (int i = 0; i < this.Count; i++)
        {
            T elm = this.m_ElmList[i];
            elm.Hide();
            UIEventListener.Get(elm.ClickRespondObject).onClick = null;
        }

        this.m_Count = 0;
    }

    /// <summary>
    /// 
    /// </summary>
    /// <param Name="handler"></param>
    public void AddSelectHandler(Action<T> handler)
    {
        this.m_SelectHandler = handler;
    }


    public void RemoveSelectHandler()
    {
        this.m_SelectHandler = null;
    }

    //设置选中的索引
    public void SetSelectElm(int index)
    {
        if (index < 0 || index >= this.Count)
            return;

        T elm = this.m_ElmList[index];
        SetSelectElm(elm);
    }

    /// <summary>
    /// 设置选中的对象
    /// </summary>
    /// <param Name="elm"></param>
    public void SetSelectElm(T elm)
    {
        if (this.m_SelectedItem != null)
            this.m_SelectedItem.IsSelect = false;

        elm.IsSelect = true;
        this.m_SelectedItem = elm;

        if (this.m_SelectHandler != null)
            this.m_SelectHandler(elm);
    }

    /// <summary>
    /// 点击响应
    /// </summary>
    /// <param Name="eData"></param>
    private void ItemClickHandler(PointerEventData pData)
    {
        if (this.Count > 0)
        {
            int len = this.Count;
            for (int i = 0; i < len; i++)
            {
                T t = this.m_ElmList[i];
                if (t.DisplayObject == pData.pointerPress)
                {
                    SetSelectElm(t);
                    return;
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
        UIEventListener.Get(elm.ClickRespondObject).onClick = ItemClickHandler;

        return elm;
    }

    /// <summary>
    /// 数量
    /// </summary>
    public int Count
    {
        get { return this.m_Count; }
    }
}