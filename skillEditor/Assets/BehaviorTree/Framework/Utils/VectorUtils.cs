using UnityEngine;

public class VectorUtils
{
    private static Vector3 tp1 = Vector3.zero;
    private static Vector3 tp2 = Vector3.zero;

    public static float Distance(Vector3 p1, Vector3 p2)
    {
        return Vector3.Distance(p1, p2);
    }

    public static float DistanceWithoutZ(Vector3 p1, Vector3 p2)
    {
        tp1.Set(p1.x, p1.y,0);
        tp2.Set(p2.x, p2.y,0);

        return Vector3.Distance(tp1, tp2);
    }

    public static float Distance(Vector2Int p1, Vector2Int p2)
    {
        return Vector2Int.Distance(p1, p2);
    }

    public static Vector3 MoveTowards(Vector3 p1, Vector3 p2, float maxDistanceDelta)
    {
        return Vector3.MoveTowards(p1, p2, maxDistanceDelta);
    }

    public static Vector3 MoveTowardsWithoutZ(Vector3 p1, Vector3 p2, float maxDistanceDelta)
    {
        tp1.Set(p1.x, p1.y, 0);
        tp2.Set(p2.x, p2.y, 0);

        return Vector3.MoveTowards(tp1, tp2, maxDistanceDelta);
    }

    /// <summary>
    /// 更新矩形数据
    /// </summary>
    /// <param Name="rect"></param>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    /// <param Name="width"></param>
    /// <param Name="height"></param>
    /// <returns></returns>
    public static RectInt UpdateRect(RectInt rect, int x, int y, int width, int height)
    {
        rect.x = x;
        rect.y = y;
        rect.width = width;
        rect.height = height;
        return rect;
    }

    /// <summary>
    /// 更新矩形数据
    /// </summary>
    /// <param Name="rect"></param>
    /// <param Name="x"></param>
    /// <param Name="y"></param>
    /// <param Name="width"></param>
    /// <param Name="height"></param>
    /// <returns></returns>
    public static Rect UpdateRect(Rect rect, float x, float y, float width, float height)
    {
        rect.x = x;
        rect.y = y;
        rect.width = width;
        rect.height = height;
        return rect;
    }

    /// <summary>
    /// 求曼哈顿距离
    /// </summary>
    /// <param Name="p1"></param>
    /// <param Name="p2"></param>
    /// <returns></returns>
    public static int Manhattan(Vector2Int p1, Vector2Int p2)
    {
        return Mathf.Abs(p1.x - p2.x) + Mathf.Abs(p1.y - p2.y);
    }
}