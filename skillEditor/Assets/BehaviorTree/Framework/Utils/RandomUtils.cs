using System;
using System.Collections.Generic;
using System.Linq;
using UnityEngine;
using Random = System.Random;

public class RandomUtils
{
    private static Random m_Random = new Random();

    //4个方向的定义
    public static readonly Vector2Int[] FourDirection = new Vector2Int[4] { Vector2Int.up, Vector2Int.right, Vector2Int.down, Vector2Int.left };
    public static readonly Vector2Int[] FourSideDirection = new Vector2Int[4] { new Vector2Int(1, 1), new Vector2Int(1, -1), new Vector2Int(-1, -1), new Vector2Int(-1, 1) };
    //8个方向定义
    public static readonly Vector2Int[] EightDirection = new Vector2Int[8]
    {
        Vector2Int.up, Vector2Int.right, Vector2Int.down, Vector2Int.left,
        new Vector2Int(1,1), new Vector2Int(1,-1), new Vector2Int(-1,-1), new Vector2Int(-1, 1)
    };

    public static int GetRandom(int min, int max)
    {
        if (min == max)
            return min;

        return m_Random.Next(min, max + 1);
    }

    public static double GetRandom(double min, double max)
    {
        if (min == max)
            return min;

        return m_Random.NextDouble() * (max - min) + min;
    }

    public static float GetRandom(float min, float max)
    {
        if (min == max)
            return min;

        return (float)m_Random.NextDouble() * (max - min) + min;
    }

    /**
     * 根据输入的概率，判断随机数是否命中
     */
    public static bool GetRandomHit(float rate)
    {
        return m_Random.NextDouble() <= rate;
    }

    /**
     * 判断一组概率，并返回命中的位置
     * @param rates 概率列表
     * return 命中则返回列表的位，未命中返回-1
     */
    public static int GetRatesHit(List<double> rates)
    {
        List<double> rateStore = rates.ToList();
        double maxRate = 0;
        int len = rateStore.Count;
        for (int i = 0; i < len; i++)
        {
            //将所有概率相加
            maxRate += rateStore[i];
        }
        if (maxRate > 1)
        {
            //概率的总和超过1，重新分配
            for (int i = 0; i < len; i++)
            {
                rateStore[i] = Math.Round(rateStore[i] * (1 / maxRate), 3);
            }
        }

        for (int i = 0; i < len; i++)
        {
            double max = i > 0 ? rateStore[i - 1] + rateStore[i] : rateStore[i];

            rateStore[i] = max;
        }

        //获得一个随机数
        double hit = m_Random.NextDouble();
        for (int i = 0; i < len; i++)
        {
            if (hit < rateStore[i])
            {
                //检查命中
                return i;
            }
        }

        return -1;
    }

    /// <summary>
    /// 根据权重列表随机
    /// </summary>
    /// <param Name="weights"></param>
    /// <returns>返回命中的位置</returns>
    public static int GetWeightHit(List<int> weights)
    {
        List<int> weightArea = new List<int>();
        
        int len = weights.Count;
        for (int i = 0; i < len; i++)
        {
            int num = 0;
            for (int j = 0; j <= i; j++)
            {
                num += weights[j];
            }
            //权重累加
            weightArea.Add(num);
        }

        int maxWeight = weightArea[weightArea.Count - 1];
        //获得一个随机数
        int hit = GetRandom(0, maxWeight);
        for (int i = 0; i < len; i++)
        {
            if (hit < weightArea[i])
            {
                //检查命中
                return i;
            }
        }

        return -1;
    }


    /// <summary>
    /// 对数组中的内容做一次随机排序
    /// </summary>
    /// <param Name="a"></param>
    /// <param Name="b"></param>
    /// <returns></returns>
    public static int RandomSort(object a, object b)
    {
        return GetRandom(-1, 1);
    }
    /// <summary>
    /// 对数组中的内容做一次随机排序
    /// </summary>
    /// <param Name="a"></param>
    /// <param Name="b"></param>
    /// <returns></returns>
    public static int RandomSort(Vector2Int a, Vector2Int b)
    {
        return GetRandom(-1, 1);
    }

    /// <summary>
    /// 获取数组中的一个随机元素
    /// </summary>
    /// <typeparam Name="T"></typeparam>
    /// <param Name="list"></param>
    /// <returns></returns>
    public static T GetRandomElm<T>(IList<T> list)
    {
        if (list == null || list.Count <= 0)
            return default(T);

        int index = RandomUtils.GetRandom(0, list.Count - 1);
        return list[index];
    }


    /// <summary>
    /// 获取一个随机优先队列的四方向
    /// </summary>
    /// <param Name="inside"></param>
    /// <returns></returns>
    public static List<Vector2Int> GetRandomDirectionsFour(bool inside = true)
    {
        List<Vector2Int> dirs = inside ? FourDirection.ToList() : FourSideDirection.ToList();
        dirs.Sort(RandomSort);
        return dirs;
    }

    /// <summary>
    /// 获取一个随机优先队列的八方向
    /// </summary>
    /// <returns></returns>
    public static List<Vector2Int> GetRandomDirectionsEight()
    {
        List<Vector2Int> dirs = EightDirection.ToList();
        dirs.Sort(RandomSort);
        return dirs;
    }
}