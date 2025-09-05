using System;
using UnityEngine;

public class CameraUtils
{
    public static void Barycentric(Vector3 p, Vector3 a, Vector3 b, Vector3 c, out float u, out float v, out float w)
    {
        Vector3 vector = b - a;
        Vector3 vector2 = c - a;
        Vector3 lhs = p - a;
        float num = Vector3.Dot(vector, vector);
        float num2 = Vector3.Dot(vector, vector2);
        float num3 = Vector3.Dot(vector2, vector2);
        float num4 = Vector3.Dot(lhs, vector);
        float num5 = Vector3.Dot(lhs, vector2);
        float num6 = num * num3 - num2 * num2;
        v = (num3 * num4 - num2 * num5) / num6;
        w = (num * num5 - num2 * num4) / num6;
        u = 1f - v - w;
    }

    public static void LimitRange<T>(T low, ref T value, T high) where T : IComparable
    {
        if (value.CompareTo(low) < 0)
        {
            value = low;
        }
        else if (value.CompareTo(high) > 0)
        {
            value = high;
        }
    }
}