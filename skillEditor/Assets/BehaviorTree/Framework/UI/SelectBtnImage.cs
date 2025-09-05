using System;
using UnityEngine;
using UnityEngine.UI;


[Serializable]
public class SelectBtnImage : MonoBehaviour
{
    
    [SerializeField]
    private bool m_IsSelect;
    [SerializeField]
    private Color m_SourceColor;

    private Color m_SelectColor = Color.white;
    private Image m_SourceImage;

    public void Awake()
    {
        this.m_SourceImage = this.gameObject.GetComponent<Image>();
        if (this.m_SourceImage != null)
        {
            this.m_SourceColor = this.m_SourceImage.color;
        }
    }


    public bool IsSelect
    {
        get { return this.m_IsSelect; }
        set
        {
            if (this.m_IsSelect == value)
                return;

            this.m_IsSelect = value;
            if (this.m_SourceImage != null)
            {
                Color color = this.m_IsSelect ? this.m_SelectColor : this.m_SourceColor;
                this.m_SourceImage.color = color;
            }
        }
    }

    public Color SelectColor
    {
        get { return this.m_SelectColor; }
        set
        {
            if (this.m_SelectColor == value)
                return;

            this.m_SelectColor = value;
            this.IsSelect = this.IsSelect;
        }
    }
}
