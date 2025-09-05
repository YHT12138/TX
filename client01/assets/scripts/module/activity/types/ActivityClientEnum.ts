/*
 * @Author: yg
 * @Date: 2022/06/17
 * @Description: 活动数据类型定义，方便自动补全和统一修改
 */

import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";

export type ActBaseReward = [type: number, code: number, num: number];

export type ActReward = ActBaseReward[];
export type ActCost = ActBaseReward[];

export type Act334ConfigType = [
    [giftType1: number, totalTime: number, giftPool: [giftCode: number, goodId: number, itemType: number, reward: ActReward][], refreshDay: number],
    [giftType2: number, totalTime: number, giftPool: [giftCode: number, goodId: number, hangUpNum: number, reward: ActReward][]],
];

export type Act334DataType = {
    targeted: number[],
    timeLimit: { [giftCode: number]: { endDt: number, giftType: number } }
};

export type Act2ConfigType = [giftCode: number, goodId: number, reward: ActReward][];

export type Act2DataType = {
    targeted: { code: number }[],
};

export type Act8ConfigType = [dayRewards: ActReward[], desc: string[]];

export type Act8DataType = {
    /**注意，为空时后端传来的是 {} */
    targeted: number[] | {},
    count: number,
};

export type Act387ConfigType = [dayRewards: ActReward[], dayRechargeRewards: ActReward[], desc: string[]];

export type Act387DataType = {
    dayInfo: {},
    count: number,
};


export type Act10ConfigType = [
    round: number,
    info: [id: number, target: [key: number, target: number], rewards: ActReward, taskSubType: TaskSubType_Task_Enum, desc: string][]
];

export type Act10DataType = {
    tasks: { code: number, taskSubType: TaskSubType_Task_Enum, targeted: boolean, key: number }[],
};

export type Act341ConfigType = [giftCode: number, goodId: number, reward: ActReward, prevCode: number, openDay: number, originPrice: number][];

export type Act341DataType = {
    targeted: number[],
};

export type Act342ConfigType = [
    groupGift: [giftCode: number, cost: ActCost, reward: ActReward, limit: number, discount: [requestGroupNum: number, ratio: number][]],
    rmbGift: [giftCode: number, goodId: number, reward: ActReward, limit: number, requestGroupNum: number, costs: number[][], giftTitle: string][]
];

export type Act342DataType = {
    targeted: { [code: number]: number },
    baseInfos: BaseInfo_GameDef_S2C[],
    buyCount: number
};

export type Act35DataType = {
    vote: number,
    voteInfos: { [code: number]: number }
}

export type Act35ConfigType = {
    list: [id: number, des: string][],
    voteTimes: number,
    voteDt: number,
}

export type Act356DataType = {
    totalLights: number,
    gotLights: number,
    /**已点亮的格子下标，注意，为空时后端传来的是 {} */
    lightGrids: number[],
    /**已点亮的边缘下标，注意，为空时后端传来的是 {} */
    edgeGrids: number[],
    /**普通奖励奖池下标，注意，为空时后端传来的是 {} */
    arr1?: number[],
    /**边缘奖励下标，注意，为空时后端传来的是 {} */
    arr2?: number[],
    /**当前抽中格子的下标，注意，为空时后端传来的是 {} */
    arr3?: number[],
}

export type Act356ConfigType = [count: number, weight: any, safe: any, roundRewards: [num: number, rewards: ActReward][], lineRewards: ActReward[], rewardPool: any, oneCost: ActCost, tenCost: ActCost];


export type ActTaskType = { code: number; key: number; taskSubType: number; targeted: boolean };

export type Act361DataType = {
    num: number,
};

export type Act361ConfigType = [totalTimes: number];


export type Act362DataType = {
    /**鼠王次数 */
    lastKingNum: number,
    /**鼠后次数 */
    lastQueenNum: number,
    /**本次砸中的格子 */
    thisMap: [index: number, reward1: ActBaseReward, reward2: ActBaseReward][],
    /**增加的老鼠 */
    addMap: number[],
    /**已砸的格子 */
    map: number,
    /**触发的礼包 */
    giftMap: [gifeCode: number, endDt: number][],
    /**鼠王鼠后被砸次数 */
    specialNum: number,
};

export type Act362ConfigType = {
    t_const: {
        /**砸地鼠的消耗 */
        "cost": ActCost,
        /**砸多少次出鼠王 */
        "hit_num_k":number,
        /**砸多少次出鼠后 */
        "hit_num_q":number,
        /**鼠王需要砸的次数 */
        "need_num_k":number,
        /**鼠后需要砸的次数 */
        "need_num_q":number,
        /**兑换活动code */
        "ext_code":number,
        /**砸鼠王的奖励 */
        "reward_k": ActReward,
        /**砸鼠后的奖励 */
        "reward_q": ActReward,
    },
    /**礼包：礼包ID，商品ID，权重，时间，奖励 */
    t_gifts: { g_id: number, s_id: number, weight: number, time: number, rewards:ActReward, name: string, icon: string, costs: ActCost }[],
    t_gift: { g_id: number, s_id: number, weight: number, time: number, rewards:ActReward, name: string, icon: string, costs: ActCost }[],

};

export type Act363DataType = {
    /**当前肥力值 */
    score: number;
    /**事件 */
    events: number;
    /**礼包购买状态 */
    bought: [giftId: number, buyNum: number][];
    /**进度奖励领取状态 */
    proRwd: number;
    /**今日已处理事件数量 */
    evtNum: number;
};

export type Act363ConfigType = {
    t_const: {
        /**肥料道具code */
        muck_item: number,
        /**成长阶段值 */
        tree_section: number[],
        /**事件上限 */
        event_limit: number,
    }
    /**成长值奖励：{ID， 肥力值条件，奖励} */
    t_prog_reward: { id: number, num: number, rewards: ActReward }[],
    /**优惠礼包：{礼包id,商品id,肥力值条件,限购次数,奖励} */
    t_gift_list: { id: number, product_id: number, condition: number, limit: number, rewards: ActReward, name: string }[],
};

export type Act375DataType = {
    score: number,
    rewardFlag: number,
};

export type Act375ConfigType = [costItem: ActCost, progress: [code: number, needNum: number, reward: ActReward][]];

export type Act365DataType = {
    /**当前红包玩家ID */
    playerId?: number,
    /**最大红包数 */
    redWrapMax: number,
    /**当前已领红包数 */
    redWrapNum: number,
};

export type Act365ConfigType = {
    /**红包奖励池 */
    t_reward_n: { weight: number, rewards: ActReward }[],
};

export type Act382DataType = {
    
};

export type Act382ConfigType = {
    t_const: {
        /**免费开启次数 */
        freeCount: number,
        /**购买次数上限 */
        buyCountLimit: number,
        /**连胜积分组 [1胜积分, 2胜积分, ....] */
        conWinScores: number[],
        /**结算奖励: [0胜奖励, 1胜奖励, 2胜奖励, ....] */
        accountRewards: ActReward[],
    }
};

export type Act407TaskConfigType = {
    code: number,
    /**任务类型 */
    taskType: TaskSubType_Task_Enum,
    /**奖励 */
    rewards: ActReward,
    /**目标 */
    target: string,
    /**第几天激活 */
    days: number,
    /**是否仅当天可完成 */
    onlyTheDay: number,
    /**当前任务完成可获得积分 */
    score: number,
    /**任务描述 */
    desc: string,
    /**页签类型，从0开始，用于任务分类，前端用 */
    tabType: number,
    /**跳转模块ID，可不配置，配置则显示前往按钮，前端用 */
    jumpModuleId: number,
}

export type Act407GiftConfigType = {
    id: number,
    /**商品id */
    product_id: number,
    /**非直购类型购买时消耗 */
    costs: ActCost,
    /**第几天激活 */
    days: number,
    /**购买次数限制 */
    limit: number,
    /**奖励 */
    rewards: ActReward,
    /**礼包名字 */
    name: string,
}

export type Act407TabValueConfigType = {
    /**页签类型，从0开始，用于任务分类，前端用 */
    type: number,
    /**页签名字，前端用 */
    tabBarTxt: string,
    /**页签排序权重，从小到大排列，前端用 */
    tabBarSortWeight: number,
}

export type Act407ConfigType = {
    t_const: {
        /**显示天数偏移，前端用 */
        showDayOffset: number,
    },
    t_task: Act407TaskConfigType[],
    t_prog_reward: {
        id: number,
        /**需要的积分 */
        num: number,
        /**奖励 */
        rewards: ActReward,
    }[],
    t_gift_list: Act407GiftConfigType[],
    t_tab_value: Act407TabValueConfigType[],
}

export type Act407DataType = {
    /**当前积分 */
    taskScore: number,
    /**积分奖励领取记录，注意，为空时后端传来的是 {} */
    taskProgRecord: number[],
    /**任务信息，注意，为空时后端传来的是 {} */
    tasks: {
        code: number,
        key: number,
        taskSubType: number,
        targeted: boolean,
    }[],
    /**礼包购买记录，注意，为空时后端传来的是 {} */
    giftBuyRecord: {
        id: number,
        num: number,
    }[],
}