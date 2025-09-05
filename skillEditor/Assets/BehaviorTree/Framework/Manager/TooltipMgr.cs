using System;

public class TooltipMgr : Singleton<TooltipMgr>
{
    private ITooltipPanel m_Panel;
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
            this.m_Panel = UIManager.Instance.Open(this.m_PanelType, LayerType.PopTips) as ITooltipPanel;

        if (this.m_Panel != null)
            this.m_Panel.ShowTip(info);

    }

    public void Hide()
    {
        if (this.m_Panel != null)
            this.m_Panel.HideTip();
    }
}