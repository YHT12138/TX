using UnityEngine;

public class ColorUtils
{
    public static string SetTextColor(string str, Color color)
    {
        return "<color=#" + ColorUtility.ToHtmlStringRGB(color) + ">" + str + "</color>";
    }

    public static string SetTextColor(string str, string color)
    {
        return "<color=" + color + ">" + str + "</color>";
    }

    public static string SetTextColor(string str, int color)
    {
        return SetTextColor(str, "#" + color.ToString("X"));
    }
}