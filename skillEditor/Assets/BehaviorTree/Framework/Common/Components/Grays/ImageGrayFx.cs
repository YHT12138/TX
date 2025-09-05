using UnityEngine;
using UnityEngine.UI;

[ExecuteInEditMode]
public class ImageGrayFx : MonoBehaviour
{
    private Material m_GrayMaterial;

    private Image m_Render;

    private void Awake()
    {
        if (this.m_GrayMaterial == null)
            this.m_GrayMaterial = GameResMgr.Instance.GetMaterial("ImageGrayMaterial", MaterialSubFolderName.Common);

        if (this.m_Render == null)
            this.m_Render = this.GetComponent<Image>();
    }

    public void OnEnable()
    {
        if (this.m_Render != null && this.m_GrayMaterial != null)
        {
            this.m_Render.material = this.m_GrayMaterial;
        }
    }

    public void OnDisable()
    {
        if (this.m_Render != null)
        {
            this.m_Render.material = null;
        }
    }
}