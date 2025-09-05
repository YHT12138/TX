using System;

public class PopMgr : Singleton<PopMgr>
{
    private IPopPanel m_Panel;

    private Type m_PanelType;

    public void Init(Type panelType)
    {
        this.m_PanelType = panelType;
    }

    public void Show(string info)
    {
        if (this.m_PanelType == null)
            return;


        if (!UIManager.Instance.IsOpen(this.m_PanelType))
            this.m_Panel = UIManager.Instance.Open(this.m_PanelType, LayerType.PopTips) as IPopPanel;

        if (this.m_Panel != null)
            this.m_Panel.ShowPop(info);
    }

    public void Hide()
    {
        if (this.m_Panel != null)
            this.m_Panel.ClearAll();
    }
}