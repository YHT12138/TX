/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-16 20:20:22
 * @LastEditors: yf
 * @LastEditTime: 2023-10-12 18:14:55
 */
import { PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BTN_ID } from "../main/MainBtnConfig";


export const HANDUP_BTN_GROUP_CONFIG: any = 
{
    TOP: [
        // BTN_ID.WATER_WORLD,
    ],
    RIGHT: [
        // BTN_ID.Activity345,
        // BTN_ID.Activity2,
        // BTN_ID.Activity12,
        // BTN_ID.FIX_ACTIVITY,
        // BTN_ID.CYCLE_ACTIVITY,
        // // BTN_ID.CommunityWelfare,
        // BTN_ID.Activity334,
        // BTN_ID.FIRST_RECHARGE,
        // BTN_ID.Activity5,
        // BTN_ID.ACTIVITY_USER_NAME_RECHARGE,
        // BTN_ID.Activity32,
        // BTN_ID.KEFU,
        // BTN_ID.ActView3016,
        // BTN_ID.CommunityWelfareCopy,

        // BTN_ID.MONTH_CARD
    ],
    RIGHT2: [
        // BTN_ID.DragonFestival,
        // BTN_ID.ActivityMidAutumn,
        // BTN_ID.ActivityLantern,

        // BTN_ID.Holiday,
        // BTN_ID.Activity341,
        // BTN_ID.Holiday2,
        // BTN_ID.Holiday3,
        // BTN_ID.Holiday4,
        // BTN_ID.Holiday5,
        // BTN_ID.Holiday6,
    ],

    //融合一体
    RIGHT_NEW: [
        BTN_ID.Activity345,
        BTN_ID.Activity2,
        BTN_ID.Activity12,
        BTN_ID.FIX_ACTIVITY,
        BTN_ID.CYCLE_ACTIVITY,
     
        BTN_ID.Activity334,
     
        // BTN_ID.Activity5,
        BTN_ID.ACTIVITY_USER_NAME_RECHARGE,
        BTN_ID.Activity32,
        BTN_ID.KEFU,
        BTN_ID.ActView3016,
        BTN_ID.CommunityWelfareCopy,

        BTN_ID.DragonFestival,
        BTN_ID.ActivityMidAutumn,
        BTN_ID.ActivityLantern,

    
        BTN_ID.Activity341,
        BTN_ID.WelfareMallQQ,

        BTN_ID.ActViewZCM,
        BTN_ID.CollectHeroNew,
        BTN_ID.PopTimeLimitGift,
        BTN_ID.ActThousandDraws,
    ],

    LEFT_FIX: [
        BTN_ID.MinGame,
    ],
    LEFT_TOP: [


    ],
    LEFT: [
        BTN_ID.FRIEND,
        BTN_ID.RANK,
        BTN_ID.MAIL,
        BTN_ID.TASK,
        BTN_ID.GameClub4399,
        BTN_ID.GameClubCaoHua,
        BTN_ID.CommunityWelfare,
        // 2024年7月8日 屏蔽游戏厅
        // BTN_ID.GameHall,
        BTN_ID.AddShortcut,
        BTN_ID.MinProgramJump,
    ],
    LEFT_BOTTOM: [
        BTN_ID.Shop,
        BTN_ID.Gacha,
        //魂匣屏蔽
        //BTN_ID.GachaSoulJade,
        // BTN_ID.ToyMaker,
        BTN_ID.FISH,
        BTN_ID.Guild
    ],
    CENTER_BOTTOM: [
    ],
    RIGHT_BOTTOM: [
    ]
};