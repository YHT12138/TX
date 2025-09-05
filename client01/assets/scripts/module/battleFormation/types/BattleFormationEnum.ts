import { HeroPutDownType_Hero_Enum } from "../../../proxy/proto/HeroProto";

/**英雄上阵类型 */
export enum HeroPutOnType {
    /**正常上阵 */
    Normal,
    /**映射上阵 */
    MapPutOn,
}

/**英雄下阵类型 */
export enum HeroPutDownType {
    /**正常下阵 */
    Normal = HeroPutDownType_Hero_Enum.Normal,
    /**重生下阵 */
    Rollback = HeroPutDownType_Hero_Enum.Rollback,
    /**无损换将 */
    Change = HeroPutDownType_Hero_Enum.Change,
    /**改映射下阵 */
    MapPutDown = 1000,
}

/**多队伍接口调用枚举，接口返回不再使用回调方式，改为派发事件，该枚举用于调用类型判定 */
export enum BattleFormationProxyCallEnum {
    /**初始化队伍信息 */
    InitTeamFormationInfo = 'InitTeamFormationInfo',
    /**映射上阵 */
    MapPutOn = 'MapPutOn',
    /**普通下阵 */
    NormalPutDown = 'NormalPutDown',
    /**映射下阵 */
    MapPutDown = 'MapPutDown',
    /**改变位置 */
    SwapFormtionPos = 'SwapFormtionPos',
    /**卸下鱼 */
    PutDownFish = 'PutDownFish',
    /**更换鱼 */
    ChangeFish = 'ChangeFish',
}