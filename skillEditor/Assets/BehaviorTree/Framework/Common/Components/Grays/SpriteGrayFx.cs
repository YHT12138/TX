using UnityEngine;

[ExecuteInEditMode]
public class SpriteGrayFx : MonoBehaviour
{
    private Material m_GrayMaterial;
    private Material m_OriginalMaterial;

    private SpriteRenderer m_Render;

    private void Awake()
    {
        if (this.m_GrayMaterial == null)
            this.m_GrayMaterial = GameResMgr.Instance.GetMaterial("SpriteGrayMaterial", MaterialSubFolderName.Common);

        if (this.m_OriginalMaterial == null)
            this.m_OriginalMaterial = GameResMgr.Instance.GetMaterial("Sprite-Default", MaterialSubFolderName.Common);

        if (this.m_Render == null)
            this.m_Render = this.GetComponent<SpriteRenderer>();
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
            this.m_Render.material = this.m_OriginalMaterial;
        }
    }
}