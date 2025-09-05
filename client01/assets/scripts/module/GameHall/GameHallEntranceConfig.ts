import { AgentConfig } from "../../AgentConfig";
import { PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { RankingType_Ranking_Enum } from "../../proxy/proto/RankingProto";
import { NoticeType } from "../notice/NoticeType";
import { GameHallRewardView } from "./GameHallRewardView";
import { GameHallVideoView } from "./GameHallVideoView";


export interface GameHallEntranceConfigData {
    /**玩法名字 */
    playName: string;
    /**图片封面 */
    bg: string;
    /**红点类型 */
    noticeType?: number;
    /**点击回调 */
    clickFun: Function;
    /**是否隐藏入口，返回真就隐藏 */
    isBlock?: () => boolean;
    /**排序优先级(小到大排序) */
    priority: number;
    /**排行榜类型 */
    rankType?: number,
    /**模块id */
    moduleId?: MODULE_Common_Enum;
    /**小游戏类型 */
    miniGameType?: EMiniGameType_Common_Enum;
    /**背景图 */
    bannerIcon?: string,
    /**按钮文字 */
    btnString?: string
}



export const GameHallEntranceConfig: { [key: number]: GameHallEntranceConfigData } = {
    [EMiniGameType_Common_Enum.MineGameLine]: {
        playName: '繁星点点',
        bg: 'GameHall/ui/enterIcon/xyx_img_fxdd',
        noticeType: NoticeType.makeMiniGameType(EMiniGameType_Common_Enum.MineGameLine),
        clickFun: () => {
            if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MiniGameLine, true).allow) {
                UIMgr.Ins.open(GameHallRewardView, UILayerType.View, EMiniGameType_Common_Enum.MineGameLine)
            }
        },
        priority: 20,
        rankType: RankingType_Ranking_Enum.RankingTypeMiniGameLine,
        moduleId: MODULE_Common_Enum.MiniGameLine,
        miniGameType: EMiniGameType_Common_Enum.MineGameLine,
        bannerIcon: 'GameHall/ui/banner/xyx_banner_fxdd'
    },

    [EMiniGameType_Common_Enum.MiniGamePipe]: {
        playName: '狗狗洗澡',
        bg: 'GameHall/ui/enterIcon/xyx_img_jgxzpb',
        noticeType: NoticeType.makeMiniGameType(EMiniGameType_Common_Enum.MiniGamePipe),
        clickFun: () => {
            if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MiniGamePipe, true).allow) {
                UIMgr.Ins.open(GameHallRewardView, UILayerType.View, EMiniGameType_Common_Enum.MiniGamePipe)
            }

        },
        priority: 19,
        rankType: RankingType_Ranking_Enum.RankingTypePipe,
        moduleId: MODULE_Common_Enum.MiniGamePipe,
        miniGameType: EMiniGameType_Common_Enum.MiniGamePipe,
        bannerIcon: 'GameHall/ui/banner/xyx_banner_jgxz'
    },

    [EMiniGameType_Common_Enum.Alpaca]: {
        playName: '狗了个狗',
        bg: 'GameHall/ui/enterIcon/xyx_img_glggpb',
        noticeType: NoticeType.makeMiniGameType(EMiniGameType_Common_Enum.Alpaca),
        clickFun: () => {
            if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Alpaca, true).allow) {
                UIMgr.Ins.open(GameHallRewardView, UILayerType.View, EMiniGameType_Common_Enum.Alpaca)
            }

        },
        priority: 18,
        rankType: RankingType_Ranking_Enum.RankingTypeMiniGameAlpaca,
        moduleId: MODULE_Common_Enum.Alpaca,
        miniGameType: EMiniGameType_Common_Enum.Alpaca,
        bannerIcon: 'GameHall/ui/banner/xyx_banner_glgg'
    },
    [EMiniGameType_Common_Enum.ProtectSheep]: {
        playName: '保护菜狗',
        bg: 'GameHall/ui/enterIcon/xyx_img_bhcgpb',
        noticeType: NoticeType.makeMiniGameType(EMiniGameType_Common_Enum.ProtectSheep),
        clickFun: () => {
            if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ProtectSheep, true).allow) {
                UIMgr.Ins.open(GameHallRewardView, UILayerType.View, EMiniGameType_Common_Enum.ProtectSheep)
            }
        },
        priority: 17,
        rankType: RankingType_Ranking_Enum.RankingTypeMiniGameProtectSheep,
        moduleId: MODULE_Common_Enum.ProtectSheep,
        miniGameType: EMiniGameType_Common_Enum.ProtectSheep,
        bannerIcon: 'GameHall/ui/banner/xyx_banner_bhcg'


    },
    [100001]: {
        playName: '黑洞吞噬',
        bg: 'GameHall/ui/enterIcon/xyx_img_heidong',
        clickFun: () => {
            UIMgr.Ins.open(GameHallVideoView, UILayerType.View, 1)
        },
        isBlock: () => {
            if (SDKMgr.Ins.getPerformConfig(PerformType.isOpenMiniGameAdvertisement, "") != "") {
                return false
            }
            return true
        },
        priority: 10001,
        btnString: '开始游戏'

    },
    [100002]: {
        playName: '篝火生存',
        bg: 'GameHall/ui/enterIcon/xyx_img_wbgh',
        clickFun: () => {
            UIMgr.Ins.open(GameHallVideoView, UILayerType.View, 2)

        },
        isBlock: () => {
            if (SDKMgr.Ins.getPerformConfig(PerformType.isOpenMiniGameAdvertisement, "") != "") {
                return false
            }
            return true
        },
        priority: 10000,
        btnString: '开始游戏'


    },
    [100003]: {
        playName: '躲猫猫',
        bg: 'GameHall/ui/enterIcon/xyx_img_dmm',
        clickFun: () => {
            UIMgr.Ins.open(GameHallVideoView, UILayerType.View, 3)

        },
        isBlock: () => {
            if (SDKMgr.Ins.getPerformConfig(PerformType.isOpenMiniGameAdvertisement, "") != "") {
                return false
            }
            return true
        },
        priority: 10002,
        btnString: '开始游戏'


    },
}