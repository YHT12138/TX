using UnityEngine;

public class GameObjectUtils
{

    /**
     * 销毁对象和所有子对象
     */
    public static void DestroyAll(GameObject gameObject)
    {
        if (gameObject == null)
        {
            return;
        }

        int len = gameObject.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = gameObject.transform.GetChild(i).gameObject;
            DestroyAll(child);
        }
        GameObject.Destroy(gameObject);
    }

    /**
     * 销毁所有子对象
     */
    public static void DestroyAllChild(GameObject gameObject)
    {
        if (gameObject == null)
        {
            return;
        }

        int len = gameObject.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = gameObject.transform.GetChild(i).gameObject;
            DestroyAll(child);
        }
    }

    /**
     * 销毁对象
     */
    public static void Destroy(GameObject gameObject)
    {
        if (gameObject != null)
        {
            GameObject.Destroy(gameObject);
        }
    }

    /// <summary>
    /// 设置所有子对象的层级
    /// </summary>
    /// <param Name="gameObject"></param>
    /// <param Name="layer"></param>
    public static void SetCanvasAllChildSortingOrder(GameObject gameObject, int layer)
    {
        if (gameObject == null)
        {
            return;
        }

        if (gameObject.GetComponent<Canvas>() != null)
        {
            gameObject.GetComponent<Canvas>().sortingOrder = layer;
        }

        int len = gameObject.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = gameObject.transform.GetChild(i).gameObject;
            SetCanvasAllChildSortingOrder(child, layer);
        }
    }

    /**
     * 禁用或启用所有子对象的Canvas
     */
    public static void SetAllChildCanvasEnable(GameObject gameObject, bool enable)
    {
        if (gameObject == null)
        {
            return;
        }

        if (gameObject.GetComponent<Canvas>() != null)
        {
            gameObject.GetComponent<Canvas>().enabled = enable;
        }

        int len = gameObject.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = gameObject.transform.GetChild(i).gameObject;
            SetAllChildCanvasEnable(child, enable);
        }
    }

    /// <summary>
    /// 设置所有子对象的成绩
    /// </summary>
    /// <param Name="go"></param>
    /// <param Name="layer"></param>
    public static void SetAllChildLayer(GameObject go, int layer)
    {
        if (go == null)
            return;

        go.layer = layer;
        int len = go.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = go.transform.GetChild(i).gameObject;
            SetAllChildLayer(child, layer);
        }
    }

    /// <summary>
    /// 设置所有子对象中的Sprite遮罩属性
    /// </summary>
    /// <param Name="go"></param>
    /// <param Name="value"></param>
    public static void SetAllChildIsUnderMask(GameObject go, bool value)
    {
        if (go == null)
            return;

        SpriteRenderer render = go.GetComponent<SpriteRenderer>();
        if (render != null)
        {
            if (value)
            {
                if (render.maskInteraction != SpriteMaskInteraction.VisibleInsideMask)
                    render.maskInteraction = SpriteMaskInteraction.VisibleInsideMask;
            }
            else
            {
                if (render.maskInteraction != SpriteMaskInteraction.None)
                    render.maskInteraction = SpriteMaskInteraction.None;
            }
        }

        int len = go.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = go.transform.GetChild(i).gameObject;
            SetAllChildIsUnderMask(child, value);
        }
    }

    /// <summary>
    /// 设置所有SpriteRender的SortingOrder
    /// </summary>
    /// <param Name="gameObject"></param>
    /// <param Name="layer"></param>
    public static void SetSpriteAllChildSortingOrder(GameObject gameObject, int layer)
    {
        if (gameObject == null)
        {
            return;
        }

        if (gameObject.GetComponent<SpriteRenderer>() != null)
        {
            gameObject.GetComponent<SpriteRenderer>().sortingOrder = layer;
        }

        int len = gameObject.transform.childCount;
        for (int i = 0; i < len; i++)
        {
            GameObject child = gameObject.transform.GetChild(i).gameObject;
            SetSpriteAllChildSortingOrder(child, layer);
        }
    }
}