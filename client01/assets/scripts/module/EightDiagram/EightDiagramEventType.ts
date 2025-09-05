import { EightDiagramBuildingType_Common_Enum, EightDiagramDirType_Common_Enum } from "../../proxy/proto/CommonProto"

export enum EightDiagramEventType {


    //使用马蜂窝
    useBee,

    //十字炮台空射
    crossEmpty,

    //弩箭空射
    arrowEmpty,

    //宝箱被点击
    boxClick,

    //使用道具
    useProp,

    //放弃
    giveUp,

    //使用建筑
    useBuild,

    //进入下一层
    enterNextlayer,

    //翻开格子
    flipGrid,

    //重新开始
    restartGame,

    //点击怪兽
    creepClick,

    //烤肉回血
    roastAddHp,

    //道具飞向背包
    itemFlyToBag,

    //钥匙解锁
    keyUnlock,



    //领取挂机奖励
    receiveHangupRew

}

export enum EightDSpineType {
    //翻开特效
    clickSpine = 1,
    //燃烧特效
    fireSpine = 2,
    //蜜蜂受击特效
    BeebeHit = 4,
    //主角回血
    summonerAddHp = 5,
    //开门
    openDoorNormal = 6,
    //蜂窝
    Honeycomb = 7,
    //蜜蜂飞行
    Bee = 8,
    //护盾
    Shield = 9,
    //火山的攻击特效
    VolcanicAttack = 10,
    //火山受攻击
    VolcanicBeHit = 11,
    //火山待机
    VolcanicCom = 12,
    //石头飞行
    stoneFly = 13,
    //石头受击
    stoneBeHit = 14,
    //护身符
    summonerShield = 15,

    //开门快速
    openDoorFast = 16,




}

/**攻击特效对应的受击特效 */
export const ackToBeHit: { [key: number]: EightDSpineType } = {
    [EightDSpineType.Bee]: EightDSpineType.BeebeHit,
    [EightDSpineType.VolcanicAttack]: EightDSpineType.VolcanicBeHit,
}


export const EightDSpineConfig: { [key: number]: { source: string, aniName: string, isLoop: boolean, x: number, y: number, timeScale: number, nodeScale?: number } } = {
    [EightDSpineType.clickSpine]: {
        source: 'EightDiagram/spine/ui_sbbz_dikuai_xs',
        aniName: 'ui_sbbz_dikuai_xs',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1
    },
    [EightDSpineType.fireSpine]: {
        source: 'EightDiagram/spine/ui_sbbz_huoyan',
        aniName: 'ui_sbbz_huoyan',
        isLoop: true,
        x: 0,
        y: -70,
        timeScale: 1
    },

    [EightDSpineType.BeebeHit]: {
        source: 'EightDiagram/spine/ui_sbbz_mf_gj',
        aniName: 'ui_sbbz_mf_gj',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1
    },
    [EightDSpineType.summonerAddHp]: {
        source: 'EightDiagram/spine/ui_sbbz_zhiliao',
        aniName: 'ui_sbbz_zhiliao',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1
    },
    [EightDSpineType.openDoorNormal]: {
        source: 'EightDiagram/spine/ui_sbbz_kaimen',
        aniName: 'ui_sbbz_kaimen',
        isLoop: false,
        x: 0,
        y: -65,
        timeScale: 1
    },
    [EightDSpineType.Honeycomb]: {
        source: 'EightDiagram/spine/common_fengchao/common_fengchao',
        aniName: 'daiji',
        isLoop: true,
        x: 0,
        y: -55,
        timeScale: 1
    },
    [EightDSpineType.Bee]: {
        source: 'EightDiagram/spine/common_feng/common_feng',
        aniName: 'daiji',
        isLoop: true,
        x: 0,
        y: -55,
        timeScale: 1,
        nodeScale: 2.2
    },
    [EightDSpineType.Shield]: {
        source: 'EightDiagram/spine/ui_sbbz_hudun',
        aniName: 'ui_sbbz_hudun1',
        isLoop: false,
        x: 0,
        y: -50,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.VolcanicAttack]: {
        source: 'EightDiagram/spine/ui_sbbz_huoshan',
        aniName: 'feixinghuo',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.VolcanicBeHit]: {
        source: 'EightDiagram/spine/ui_sbbz_huoshan',
        aniName: 'gongji',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.VolcanicCom]: {
        source: 'EightDiagram/spine/ui_sbbz_huoshan',
        aniName: 'ui_sbbz_huoshan',
        isLoop: true,
        x: -10,
        y: 15,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.stoneFly]: {
        source: 'EightDiagram/spine/ui_sbbz_shitou',
        aniName: 'shikuai',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.stoneBeHit]: {
        source: 'EightDiagram/spine/ui_sbbz_shitou',
        aniName: 'ui_sbbz_shitou',
        isLoop: false,
        x: 0,
        y: 0,
        timeScale: 1,
        nodeScale: 1
    },
    [EightDSpineType.summonerShield]: {
        source: 'EightDiagram/spine/ui_sbbz_hudun',
        aniName: 'ui_sbbz_hudun2',
        isLoop: false,
        x: 0,
        y: -50,
        timeScale: 1,
        nodeScale: 1
    },

    [EightDSpineType.openDoorFast]: {
        source: 'EightDiagram/spine/ui_sbbz_kaimen',
        aniName: 'ui_sbbz_kaimen',
        isLoop: false,
        x: 0,
        y: -65,
        timeScale: 999
    },
}


export const EightDGridBg: { [key: number]: string } = {
    1: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    2: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    3: 'EightDiagram/ui/auto2/dxlx_img_dk2',
    4: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    5: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    6: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    7: 'EightDiagram/ui/auto2/dxlx_img_dk3',
    8: 'EightDiagram/ui/auto2/dxlx_img_dk4',
    9: 'EightDiagram/ui/auto2/dxlx_img_dk5',
    10: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    11: 'EightDiagram/ui/auto2/dxlx_img_dk6',
    12: 'EightDiagram/ui/auto2/dxlx_img_dk7',
    13: 'EightDiagram/ui/auto2/dxlx_img_dk8',
    14: 'EightDiagram/ui/auto2/dxlx_img_dk9',
    15: 'EightDiagram/ui/auto2/dxlx_img_dk10',
    16: 'EightDiagram/ui/auto2/dxlx_img_dk11',
    17: 'EightDiagram/ui/auto2/dxlx_img_dk12',
    18: 'EightDiagram/ui/auto2/dxlx_img_dk13',
    19: 'EightDiagram/ui/auto2/dxlx_img_dk14',
    20: 'EightDiagram/ui/auto2/dxlx_img_dk15',
    21: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    22: 'EightDiagram/ui/auto2/dxlx_img_dk16',
    23: 'EightDiagram/ui/auto2/dxlx_img_dk17',
    24: 'EightDiagram/ui/auto2/dxlx_img_dk18',
    25: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    26: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    27: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    28: 'EightDiagram/ui/auto2/dxlx_img_dk19',
    29: 'EightDiagram/ui/auto2/dxlx_img_dk1',
    30: 'EightDiagram/ui/auto2/dxlx_img_dk1',
}


export enum EightIconType {

    //门解锁了
    entracnceUnLock,
    //禁止图片
    forbitIcon,
    //宝箱锁定
    boxLock,
    //标记出未翻开的怪物
    tabCreep,

    //怪物背景
    bossBg,

    //最后一关boss背景
    endBossBg,

    key,

}

export const EightIconConfig: { [key: number]: string } = {

    [EightIconType.entracnceUnLock]: 'EightDiagram/ui/auto2/dxlx_img_jieshu',
    [EightIconType.forbitIcon]: 'EightDiagram/ui/auto2/dxlx_img_cha',
    [EightIconType.boxLock]: 'EightDiagram/ui/auto2/dxlx_img_zhalan',
    [EightIconType.tabCreep]: 'EightDiagram/ui/auto2/dxlx_img_biaoshi',
    [EightIconType.bossBg]: 'EightDiagram/ui/auto2/dxlx_img_teshu',
    [EightIconType.endBossBg]: 'EightDiagram/ui/bg/dxlx_img_zhanweiqu',
    [EightIconType.key]: 'EightDiagram/ui/auto2/dxlx_img_yaoshi'

}




export interface EightDBuildInfo {
    buildCode: number,
    /**特性 */
    features: number
    //建筑的类型
    buildType: EightDiagramBuildingType_Common_Enum
    //弩箭上下左右，  还有十字方向
    buildDir: EightDiagramDirType_Common_Enum

    /**这个数值为1的时候建筑需要主动使用，其余为服务器触发 */
    buildCondition: number
}


export interface EightDItemBaseInfo {
    itemCode: number,
    /**是不是钥匙 */
    isKey: boolean
    /**特性 */
    features: number
    /**服务器描述，只有3和非3的区别   如果不等于3，道具飞向背包。 等于3的话，点击的一刻直接生效 */
    useType: number
    /**是否在背包显示 */
    showInPropWarehouse: boolean
    /**target等于0代表道具需要选择怪物对象，等于7是铲子，其余的都是直接使用， */
    target: number
}

export enum EightDLbColorType {
    white = 1,
    red = 2,
    green = 3

}

export const EightDLbColor: { [key: number]: string } = {
    [EightDLbColorType.white]: '#ffffff',
    [EightDLbColorType.red]: '#FC4848',
    [EightDLbColorType.green]: '#42FFA0',

}



export enum EightDArrowType {
    canShot = 1,

    emptyShot = 2,

    forbitShot = 3
}

export enum EightDLayerState {
    prefect = 1,

    unPrefect = 2,

    havItem = 3
}