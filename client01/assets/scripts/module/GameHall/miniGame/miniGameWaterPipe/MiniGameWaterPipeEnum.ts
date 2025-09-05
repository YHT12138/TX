//水管类型
export enum PipeType {
    Start = 1,//起点
    End = 2,//终点
    Vertically = 3,//竖直
    Arc = 4,//单个圆弧
    Corner = 5,//单转角
    ThreeProngedFork1 = 6,//平均三叉
    ThreeProngedFork2 = 7,//间隔三叉
    ThreeProngedFork3 = 8,//圆弧三叉
    ThreeProngedFork4 = 9,//间隔三叉另一个方向
    ForeProngedFork = 10,//四叉
}

/**表1 六边形类型表
 * type:类型 （index） 这个枚举PipeType
 * icon:图片资源
 */

/**
 * id:关卡
 * levelType：关卡类型 1：普通类型  2：旋转30度的
 * type:类型 （对应表1 type）
 * angle:旋转角度（应该是30的倍数）
 * isLock：是否锁住（不为0时锁住不可拖动）
 * posion：位置 （7*6的格子第几个位置）
 * correctPos：正确的位置
 */