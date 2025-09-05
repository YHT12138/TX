using UnityEngine;
using UnityEngine.UI;

[ExecuteInEditMode]
public class BtnGrayFx : MonoBehaviour
{
    private Material m_GrayMaterial;
    private Image m_Render;
    private Text m_BtnText;
    private Color m_OriginalTextColor;

    private static readonly Color GrayColor = new Color(0.2f, 0.2f, 0.2f, 1);

    private void Awake()
    {
        if (this.m_GrayMaterial == null)
            this.m_GrayMaterial = GameResMgr.Instance.GetMaterial("ImageGrayMaterial", MaterialSubFolderName.Common);

        if (this.m_Render == null)
            this.m_Render = this.GetComponent<Image>();

        if (this.m_BtnText == null)
        {
            Button btn = this.GetComponent<Button>();
            if (btn != null)
            {
                int len = btn.transform.childCount;
                for (int i = 0; i < len; i++)
                {
                    Transform transform = btn.transform.GetChild(i);
                    /*
                    AdvancedText advText = transform.GetComponent<AdvancedText>();
                    if (advText != null)
                    {
                        this.m_BtnText = advText;
                        this.m_OriginalTextColor = advText.color;
                        break;
                    }
                    */
                    Text text = transform.GetComponent<Text>();
                    if (text != null)
                    {
                        this.m_BtnText = text;
                        this.m_OriginalTextColor = text.color;
                        break;
                    }
                }
            }
        }
    }

    public void OnEnable()
    {
        if (this.m_Render != null && this.m_GrayMaterial != null)
        {
            this.m_Render.material = this.m_GrayMaterial;
        }

        if (this.m_BtnText != null)
        {
            this.m_OriginalTextColor = this.m_BtnText.color;
            this.m_BtnText.color = GrayColor;
        }
    }

    public void OnDisable()
    {
        if (this.m_Render != null)
        {
            this.m_Render.material = null;
        }

        if (this.m_BtnText != null)
        {
            this.m_BtnText.color = this.m_OriginalTextColor;
        }
    }
}