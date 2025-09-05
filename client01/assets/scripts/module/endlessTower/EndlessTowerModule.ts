import { StaircaseTowerLO } from "../../config/StaircaseTowerLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EndlessTowerInfo_EndlessTower_S2C } from "../../proxy/proto/EndlessTowerProto";
import { EndlessTowerProxy } from "../../proxy/proxy/EndlessTowerProxy";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleConfig } from "../battle/vos/BattleModuleConfig";
import { CommonModule } from "../common/CommonModule";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { EndlessTowerView } from "./EndlessTowerView";
import { EndlessTowerEventType } from "./comp/EndlessTowerEventType";



@MVCRegister
@RefClass
export class EndlessTowerModule extends BaseModule<EndlessTowerEventType> {

    //成就奖励
    private _achievementConfig: { [key: number]: number[][] } = {};
    //通关奖励
    private _passRewardConfig: { [key: number]: number[][] } = {};
    //每日奖励
    private _dayRewardConfig: { [key: number]: number[][] } = {};
    //挑战信息
    private _challengeInfo: EndlessTowerInfo_EndlessTower_S2C = undefined;

    get challengeInfo() {
        return this._challengeInfo;
    }


    private _isRequest: boolean = false;


    private static _ins: EndlessTowerModule;
    public static get Ins(): EndlessTowerModule {
        if (!this._ins) {
            this._ins = new EndlessTowerModule();
        }
        return this._ins;
    }
    onLoad(): void { }
    onUpdateData(isPassDay: boolean): void {
        this._isRequest = false;
        this._requestData();
    }

    onEnterGame(): void {
        this._clear();
        this._requestData();
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.EndlessTower, this._moduleJump);

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestData, this);
        NoticeMgr.Ins.setChildType(NoticeType.EndlessTowerEntrance, [NoticeType.EndlessTowerAchievement, NoticeType.EndlessTowerDayRew])
        NoticeMgr.Ins.registerCB(NoticeType.EndlessTowerAchievement, this._checkAchieveRed, this);
        NoticeMgr.Ins.registerCB(NoticeType.EndlessTowerDayRew, this._checkDayRewRed, this);


        StaircaseTowerLO.store.foreach((key, value) => {
            let level = value.id;
            if (value.passReward && !this._passRewardConfig[level]) {
                this._passRewardConfig[level] = JSON.parse(value.passReward);
            }
            if (value.achieveReward && !this._achievementConfig[level]) {
                this._achievementConfig[level] = JSON.parse(value.achieveReward);
            }
            if (value.everyReward && !this._dayRewardConfig[level]) {
                this._dayRewardConfig[level] = JSON.parse(value.everyReward);
            }
        })

        //战斗
        //战斗相关
        let newBattleConfig = new BattleModuleConfig();
        newBattleConfig.jumpFun = this._moduleJump.bind(this);
        newBattleConfig.name = i18n("蜘蛛山");
        newBattleConfig.isModal = true
        newBattleConfig.viewPrefab = 'champion/prefabs/zhizhushanBattleView';


        BattleModule.Ins.setConfig(EBattleType_Battle_Enum.EBattleTypeEndlessTower, newBattleConfig);
        BattleMgr.Ins.addListener(EBattleType_Battle_Enum.EBattleTypeEndlessTower, this.battleStar, this);

    }

    onExitGame(): void {
        this._clear();
        JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.EndlessTower, this._moduleJump);
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestData, this);
        NoticeMgr.Ins.removeCB(NoticeType.EndlessTowerAchievement);
        NoticeMgr.Ins.removeCB(NoticeType.EndlessTowerDayRew);

        BattleModule.Ins.removeConfig(EBattleType_Battle_Enum.EBattleTypeEndlessTower);
        BattleMgr.Ins.removeListener(EBattleType_Battle_Enum.EBattleTypeEndlessTower, this.battleStar, this);
    }

    private battleStar(target: any, args: any[]) {
        BattleMgr.Ins.startBattle(EBattleType_Battle_Enum.EBattleTypeEndlessTower);
    }

    private _moduleJump() {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        UIMgr.Ins.open(EndlessTowerView, UILayerType.View);

    }


    private _requestData() {
        //请求数据
        if (!this._isRequest && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.EndlessTower, false).allow) {
            this._isRequest = true;
            EndlessTowerProxy.Ins.EndlessTowerRequest();
        }
    }

    //成就红点
    private _checkAchieveRed(): boolean {
        let config = this._achievementConfig;
        let keys = Object.keys(config);
        let passId = this._challengeInfo?.level ?? 0;
        let list = this._challengeInfo?.achieveReward;
        for (let i = 0; i < keys.length; i++) {
            let value = keys[i];
            let level = Number(value);
            if (passId >= level && list && !list.contains(level)) {
                return true;
            }
        }
        return false;
    }
    //每日奖励
    private _checkDayRewRed() {
        if (this._challengeInfo?.dailyReward && !this._challengeInfo.dailyReward.reward) {
            //判断这个关卡有没有每日奖励
            let level = this._challengeInfo.dailyReward.level;
            if (this._dayRewardConfig[level]) {
                return true;
            }
        }
        return false;
    }

    private _clear() {
        this._achievementConfig = {};
        this._passRewardConfig = {};
        this._challengeInfo = undefined;
        this._isRequest = false;
        this._dayRewardConfig = {};
    }

    public getAchievementByLevel(level: number): number[][] {
        return this._achievementConfig[level];
    }

    public getPassRewByLevel(level: number): number[][] {
        return this._passRewardConfig[level];
    }

    public getDayRewByLevel(level: number): number[][] {
        return this._dayRewardConfig[level];
    }

    public getAllAchievement(): { [key: number]: number[][] } {
        return this._achievementConfig;
    }

    /**全量更新挑战信息 */
    public updateChallengeData(info: EndlessTowerInfo_EndlessTower_S2C, extEvent?: EndlessTowerEventType, redType?: number[]) {
        this._challengeInfo = info;

        if (extEvent != undefined) {
            this.dispatchEvent(extEvent);
        }
        if (redType && redType.length) {
            redType.forEach((value) => {
                NoticeMgr.Ins.updateNotice(value);
            })
        }

    }

}