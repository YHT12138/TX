using System.Collections.Generic;
using UnityEngine;

public abstract class SubPanel : View, ISubPanel
{
	protected OPLogicBase opLogicBase;
    protected GameObject m_DisplayObject;
    protected List<ISubPanel> SubPanels;
    protected int m_ScrollIndex;

    public GameObject DisplayObject
    {
		get { return this.m_DisplayObject; }
	}

    public virtual GameObject ClickRespondObject
    {
        get { return this.m_DisplayObject; }
    }

    public virtual void SetDisplayObject(GameObject displayObj)
	{
		if (this.opLogicBase == null)
		{
			this.opLogicBase = new OPLogicBase();
		}
        if(this.SubPanels == null)
        {
            this.SubPanels = new List<ISubPanel>();
        }
        this.opLogicBase.SetPanelRoot(displayObj);
		this.m_DisplayObject = displayObj;
        this.opLogicBase.InitComponentCache();
        this.Init();
	}

	protected virtual void Init()
	{
	}

	public virtual void Refresh()
	{
	}

	public virtual void Open(params object[] arg)
	{
		Show();
    }

    /// <summary>
    /// ÏÔÊ¾´°¿Ú
    /// </summary>
    public virtual void Show()
    {
        if (this.SubPanels != null)
        {
            for (int i = 0; i < this.SubPanels.Count; i++)
            {
                this.SubPanels[i].Show();
            }
        }

        if (this.m_DisplayObject != null)
        {
            if (!this.m_DisplayObject.activeSelf)
            {
                this.m_DisplayObject.SetActive(true);
            }
        }

        AddEvent();

        Refresh();
    }

    /// <summary>
    /// Òþ²Ø´°¿Ú
    /// </summary>
    public virtual void Hide()
    {
        RemoveEvent();

        if (this.SubPanels != null)
        {
            for (int i = 0; i < this.SubPanels.Count; i++)
            {
                this.SubPanels[i].Hide();
            }
        }

        if (this.m_DisplayObject != null)
        {
            if (this.m_DisplayObject.activeSelf)
            {
                this.m_DisplayObject.SetActive(false);
            }
        }
    }

	protected virtual void AddEvent()
	{
	}

	protected virtual void RemoveEvent()
    {
        
    }

    public virtual int ScrollIndex
    {
        get { return this.m_ScrollIndex; }
        set { this.m_ScrollIndex = value; }
    }

	public virtual void Dispose()
	{
		this.RemoveEvent();
		if (this.opLogicBase != null)
		{
            this.opLogicBase.SetPanelRoot(null);
			this.opLogicBase = null;
        }
        if (this.SubPanels != null)
        {
            for (int i = 0; i < this.SubPanels.Count; i++)
            {
                this.SubPanels[i].Dispose();
            }
            this.SubPanels.Clear();
        }
        if (this.m_DisplayObject != null)
		{
			//this.DisplayObject.transform.parent = null;
			UnityEngine.Object.DestroyImmediate(this.m_DisplayObject);
			this.m_DisplayObject = null;
		}
    }
}