
import { MinigameLO } from "../../config/MinigameLO";

import { UIMgr } from "../../core/manager/UIMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EMiniGameType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetRankListR_MiniGame_S2C, MiniGameLevelInfo_MiniGame_S2C, MiniGameRecord_MiniGame_S2C, PassMiniGameR_MiniGame_S2C, PassMiniGame_MiniGame_C2S, RankInfo_MiniGame_S2C } from "../../proxy/proto/MiniGameProto";
import { MiniGameProxy } from "../../proxy/proxy/MiniGameProxy";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MiniGameConfigTools } from "./config/MiniGameConfigTools";
import { GameHallEntranceConfig } from "./GameHallEntranceConfig";
import { MiniGameMatch3GameData } from "./miniGame/miniGameMatch3/MiniGameMatch3GameData";
import { MiniGameResultView, IMiniGameResultViewData } from "./MiniGameResultView";



export enum GameHallModuleEventType {
    /**游戏数据更新 */
    DataUpdate,

    //羊了个羊
    OnMatch3GetItem,
    OnMatch3Revive,
    OnMatch3Success,
    OnMatch3Fail,
    OnMatch3Ready,


    //保护菜狗
    OnSaveGoatStart,
    OnSaveGoatEditorAddItem,
    OnSaveGoatEditorDeleteItem,
    OnSaveGoatEditorRotateItem,
    OnSaveGoatShowTips,
    OnSaveGoatSuccess,
    OnSaveGoatFail,
    OnSaveGoatReady,


    //拼图游戏
    OnPipeTweenDone,
    OnPipeTweenSucccess,
    OnSavePipeShowTips,
    OnPipeSkipWarter,

    //连线
    OnLineSuccess,
    OnLineFail,
    OnLineReady,


    /**拉取排行榜 */
    RankInfoUpdate
}


@RefClass
@MVCRegister
export class GameHallModule extends BaseModule<GameHallModuleEventType> {

    private static m_Ins: GameHallModule;
    public static get Ins(): GameHallModule {
        if (!this.m_Ins) {
            this.m_Ins = new GameHallModule();
        }
        return this.m_Ins;
    }

    private _requiredModuleData = false
    private _tempPassData: PassMiniGame_MiniGame_C2S = undefined
    public miniGameMatch3GameData: MiniGameMatch3GameData = new MiniGameMatch3GameData();

    public allMiniGameInfoDic: Dictionary<number, List<MiniGameLevelInfo_MiniGame_S2C>> = new Dictionary<number, List<MiniGameLevelInfo_MiniGame_S2C>>()

    onLoad(): void { }

    onEnterGame(): void {
        this._clearInfo()
        this._requestData()
        MiniGameConfigTools.Ins.registerAllMiniGameRedCb()
        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestData, this)

    }

    onExitGame(): void {
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestData, this)
        this._clearInfo()
    }

    onUpdateData(): void {

    }


    private _clearInfo() {
        this.allMiniGameInfoDic.clear()
        this._tempPassData = undefined
        MiniGameConfigTools.Ins.removeAllMiniGameRedCb()
        this._requiredModuleData = false
    }

    private _requestData() {
        if (!this._requiredModuleData && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.MiniGameMgr, false).allow) {
            this._requiredModuleData = true
            MiniGameProxy.Ins.GetMiniGameRecordRequest({ type: 0 })
        }
    }

    /**更新全部的小游戏数据 */
    public updateAllMiniGameInfo(infoList: List<MiniGameRecord_MiniGame_S2C>) {
        this.allMiniGameInfoDic.clear()
        if (!infoList) {
            MiniGameConfigTools.Ins.updateAllMiniGameNotice()
            return
        }
        infoList.forEach((value) => {
            let type = value.type;
            this.allMiniGameInfoDic.setValue(type, value.passLevelList)
        })
        MiniGameConfigTools.Ins.updateAllMiniGameNotice()
    }

    /**
     * 
     * @param type 小游戏类型 注册红点，建立红点树
     */
    public _registerMiniGameNotice(type: EMiniGameType_Common_Enum) {
        let config = MiniGameConfigTools.Ins.getConfig(type);
        NoticeType.makeMiniGameType(type)
        NoticeMgr.Ins.setChildType(NoticeType.GameHallEntrance, NoticeType.MINIGAME[type]);
        if (config?.moduleInfo?.noticeFunc) {
            NoticeMgr.Ins.registerCB(NoticeType.MINIGAME[type], (miniGameType) => {
                let entrance = GameHallEntranceConfig[type]
                if (!entrance) return false;
                if (entrance.isBlock && entrance.isBlock()) return false
                if (!UnlockMgr.Ins.checkPass(entrance.moduleId, false).allow) return false
                return config.moduleInfo.noticeFunc(type)
            }, this)
        }
    }

    /**
     * 小游戏通关统一调用接口
     * @param type  小游戏类型enum.EMiniGameType
     * @param passLevel 通关关卡
     */
    public passMiniGame(type: number, passLevel: number, useTime: number) {
        this._tempPassData = undefined
        let data: PassMiniGame_MiniGame_C2S = {
            type: type,
            passLevel: passLevel,
            useTime: useTime
        }
        this._tempPassData = data
        MiniGameProxy.Ins.PassMiniGameRequest(data)
    }


    /**服务端不返回数据，我们需要手动更新数据 */
    public gamePassCallBacl(data: PassMiniGameR_MiniGame_S2C) {
        if (!data) return
        EntityDataParser.Ins.handleClientRewardAndCost(data.clientReward, undefined, false)
        if (this._tempPassData) {
            //小游戏统一胜利界面
            let resuleData: IMiniGameResultViewData = {
                gameType: this._tempPassData.type,
                isWin: true,
                rewards: data.clientReward,
                level: this._tempPassData.passLevel
            }
            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, resuleData)
            let info = this.allMiniGameInfoDic.getValue(this._tempPassData.type)
            if (!info) {
                info = new List<MiniGameLevelInfo_MiniGame_S2C>()
                this.allMiniGameInfoDic.setValue(this._tempPassData.type, info)
                // this._registerMiniGameNotice(this._tempPassData.type)
            }
            let addData: MiniGameLevelInfo_MiniGame_S2C = {
                passLevel: this._tempPassData.passLevel,
                useTime: this._tempPassData.useTime
            }
            info.push(addData)
            NoticeMgr.Ins.updateNotice(NoticeType.MINIGAME[this._tempPassData.type], this._tempPassData.type)
            this.dispatchEvent(GameHallModuleEventType.DataUpdate, this._tempPassData.type)
        }
        this._tempPassData = undefined
    }

    /**刷新数据，修改通关时间 */
    public refreshLevelInfo() {
        if (this._tempPassData) {
            //找到数据
            let resuleData: IMiniGameResultViewData = {
                gameType: this._tempPassData.type,
                isWin: true,
                rewards: undefined,
                level: this._tempPassData.passLevel
            }
            UIMgr.Ins.open(MiniGameResultView, UILayerType.View, resuleData)
            let info = this.allMiniGameInfoDic.getValue(this._tempPassData.type)
            if (!info) {
                console.log('未找到小游戏数据')
                return
            }
            for (let i = 0; i < info.length; i++) {
                let a = info.get(i);
                if (a.passLevel == this._tempPassData.passLevel) {
                    if (a.useTime > this._tempPassData.useTime) {
                        a.useTime = this._tempPassData.useTime
                    }
                    return
                }
            }
        }
    }

    /**
     * 
     * @param type 小游戏类型enum.EMiniGameType
     * @returns 获取小游戏通关的最大关卡
     */
    public getMaxPassLevelByType(type: number) {
        if (!type) return
        let info = this.allMiniGameInfoDic.getValue(type)
        let max = 0;
        if (info) {
            info.forEach((value) => {
                if (value.passLevel > max) max = value.passLevel
            })
        }
        return max
    }

    /**
     * 
     * @param type 获得配置的最大关卡数量
     */
    public getMiniGameMaxConfigLevelByType(gameType: EMiniGameType_Common_Enum): number {
        let max = 0
        let store = MinigameLO.store
        store.foreach((key, val, index) => {
            if (gameType == val.type) max++
        })
        return max
    }


    /**
     * 
     * @param type 小游戏类型enum.EMiniGameType
     * @param level 关卡
     */
    public openMiniGameViewByTypeAndLevel(gameType: EMiniGameType_Common_Enum, level: number) {
        if (!gameType || !level) return;
        let config = MiniGameConfigTools.Ins.getConfig(gameType)
        if (config?.moduleInfo?.openView) {
            config.moduleInfo.openView(level)
        }
    }

    /**
     * 
     * @param s2c 更新排行榜
     */
    public updateRankInfo(s2c: GetRankListR_MiniGame_S2C) {
        if (s2c?.rankList && s2c.rankList.length > 0) {
            this.dispatchEvent(GameHallModuleEventType.RankInfoUpdate, s2c.rankList)
        }
        else {
            this.dispatchEvent(GameHallModuleEventType.RankInfoUpdate, null)
        }
    }

    /**
     * 
     * @param type 小游戏类型enum.EMiniGameType
     * @param level 关卡
     * @returns 返回自己过关的时间
     */
    public getRankUseTimeByTypeAndLevel(type: EMiniGameType_Common_Enum, level: number): number {
        let info = this.allMiniGameInfoDic.getValue(type)
        if (info) {
            for (let i = 0; i < info.length; i++) {
                let a = info.get(i)
                if (a.passLevel == level) return a.useTime
            }
        }
        return 0
    }


    /**
     * 
     * @param type 小游戏类型
     * @returns 是否显示红点(通关红点)
     */
    public baseRedPointFun(type: EMiniGameType_Common_Enum): boolean {
        let dataMaxLevel = this.getMaxPassLevelByType(type)
        let configMaxLevel = this.getMiniGameMaxConfigLevelByType(type)
        return dataMaxLevel < configMaxLevel
    }


    //////////////////////////////////////////////////////分享///////////////////////////////////////////////////////////////

    public addTodayShareTime(gameType: EMiniGameType_Common_Enum) {
        let time = this.getTodayShareTime(gameType);
        time++;
        UserCacheMgr.Ins.saveTodayData(`miniGameTodayShareTime_${gameType}`, { data: time });
    }


    public getTodayShareTime(gameType: EMiniGameType_Common_Enum) {
        let data = UserCacheMgr.Ins.getTodayData(`miniGameTodayShareTime_${gameType}`);
        if (data && data["data"] && !isNaN(data["data"])) {
            return data["data"];
        } else {
            return 0;
        }
    }

    public getMaxShareTime(gameType: EMiniGameType_Common_Enum) {
        return 1
        // switch (gameType) {
        //     case EMiniGameType_Common_Enum.ProtectSheep:
        //         return parseInt(ConstLO.get("MiniGameContinueNum").constValue);
        //     case EMiniGameType_Common_Enum.Alpaca:
        //         return parseInt(ConstLO.get("MiniGameMatch3ShareNum").constValue);
        //     default:
        //         return 0;
        // }
    }

}