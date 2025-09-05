using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Xml.Serialization;
using UnityEngine;
/*
namespace BT
{
    //阵营类型
    public enum CoordType
    {
        Friend,//友方阵营
        Enemy,//敌方阵营
    }

    //击中结果
    public enum HitResultType
    {
        None,
        BeHitNormal,           // 一般受击
        BeHitSmite,            // 重度受击
        KnockOut,              // 击飞离场
        Relive,                // 复活
    }

    public enum HandleBtType
    {
        Idle,
        Run,
        Attack,
        Hit,
        Complete,
    }

    public enum ParallelResultBtType
    {
        Once,//当某一个节点返回失败时退出；
        All //当全部节点都返回失败时退出；
    }

    public enum SUCCESS_POLICY
    {
        SUCCEED_ON_ONE,//当某一个节点返回成功时退出；
        SUCCEED_ON_ALL//当全部节点都返回成功时退出；
    }

    [Serializable]
    public class Coord
    {
        public CoordType CoordType;
        public int CoordValue = 1;
        public Vector3 Offset;
        public bool Self;   //是否自己所处的阵位

        public Coord GetCoordData()
        {
            Coord itemData = new Coord();
            itemData.CoordType = CoordType;
            itemData.CoordValue = CoordValue;
            itemData.Offset = new Vector3( Offset.x,Offset.y,Offset.z);
            itemData.Self = Self;
            return itemData;
        }
    }

    //正方体攻击框
    [Serializable]
    public class CubeFrame
    {
        public Vector3 size;//缩
        public Vector3 sizeScale;//宽度缩放比例

        public override string ToString()
        {
            return "长方体碰撞框";
        }

        public CubeFrame GetCubeFrameData()
        {
            CubeFrame itemData = new CubeFrame();
            itemData.size = new Vector3( size.x, size.y, size.z );
            itemData.sizeScale = new Vector3( sizeScale.x, sizeScale.y, sizeScale.z );
            return itemData;
        }
    }

    [Serializable]
    public class PathNode
    {
        public int ratio;//百分比
        public Vector3 Position;//位置

        public PathNode GetPathData()
        {
            PathNode itemData = new PathNode();
            itemData.ratio = ratio;
            itemData.Position = new Vector3 ( Position.x, Position.y, Position.z );
            return itemData;
        }
    }

    [Serializable]
    public class CoordPath
    {
        public int ratio;
        public Coord Coord;

        public CoordPath GetPathData()
        {
            BT.Data.CoordPath itemData = new BT.Data.CoordPath();
            itemData.ratio = ratio;
            itemData.Coord = Coord.GetCoordData();
            return itemData;
        }
    }

    /// <summary>
    /// 相机效果播放规则
    /// </summary>
    public enum PlayRuleType
    {
        Self = 1,
        Friend = 2,
        Enemy = 4,
    }

    public enum CameraCloseupType
    {
        SceneDark,
        VirtualCamera,
        End,
    }

    public enum VisibleType
    {
        Show,
        Hide,
    }
}

    */