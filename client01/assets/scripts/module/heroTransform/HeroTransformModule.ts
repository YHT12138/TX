import { ConstLO } from "../../config/ConstLO";
import { HeroTransformLO } from "../../config/HeroTransformLO";
import { TaskLO } from "../../config/TaskLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { TransformHero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { TransformInfo_TransformHero_S2C } from "../../proxy/proto/TransformHeroProto";
import { TransformHeroProxy } from "../../proxy/proxy/TransformHeroProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { GuildModule } from "../guild/GuildModule";
import { GuildModuleEventType } from "../guild/types/GuildModuleEventType";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { TaskModule } from "../task/TaskModule";
import { TaskAchievePopInfoVo } from "../task/Vos/TaskAchievePopInfoVo";
import { HeroTransformEventType } from "./types/HeroTransformEventType";
import { HeroTransformUtil } from "./utils/HeroTransformUtil";

@MVCRegister
export class HeroTransformModule extends BaseModule<HeroTransformEventType> {

    private static _ins: HeroTransformModule;
    public static get Ins(): HeroTransformModule {
        if (!this._ins) {
            this._ins = new HeroTransformModule();
        }
        return this._ins;
    }

    private _uuid2HeroMap: Dictionary<string, TransformHero_GameDef_S2C> = new Dictionary();
    private _transformInfo: TransformInfo_TransformHero_S2C = undefined;

    private _timer = undefined;

    private _requiredModuleData: boolean;


    onLoad(): void {
    }

    onEnterGame() {
        this._getModuleData();

        this.addListener(HeroTransformEventType.ProgressFinish, this._onProgressFinish, this);

        NoticeMgr.Ins.setChildType(NoticeType.GuildMain, [NoticeType.GuildTransformEntrance]);
        NoticeMgr.Ins.setChildType(NoticeType.GuildTransformEntrance, [NoticeType.HeroTransform]);

        NoticeMgr.Ins.registerCB(NoticeType.HeroTransform, this._checkHeroTransformRenPoint, this, MODULE_Common_Enum.HeroTransform);
        NoticeMgr.Ins.registerCB(NoticeType.HeroTransformTalent, this._checkHeroTransformTalentRedPoint, this, MODULE_Common_Enum.HeroTransform);
        GuildModule.Ins.addListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._updateRedPoint, this);
        this.addListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRedPoint, this);
        this.addListener(HeroTransformEventType.UpdateTransformInfo, this._updateRedPoint, this);

        this._handelItemListener();

        HeroModule.Ins.addListener(EHeroEventType.BindVoidHeroRResponse, this._onHeroVoidBindChange, this)
        HeroModule.Ins.addListener(EHeroEventType.UnbindVoidHeroRResponse, this._onHeroVoidBindChange, this)
    }

    onExitGame() {
        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);

        this.removeListener(HeroTransformEventType.ProgressFinish, this._onProgressFinish, this);

        NoticeMgr.Ins.removeCB(NoticeType.HeroTransform);
        NoticeMgr.Ins.removeCB(NoticeType.HeroTransformTalent);
        GuildModule.Ins.removeListener(GuildModuleEventType.GuildPlayerGuildUpdate, this._updateRedPoint, this);
        this.removeListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRedPoint, this);
        this.removeListener(HeroTransformEventType.UpdateTransformInfo, this._updateRedPoint, this);

        this._handelItemListener(false);

        HeroModule.Ins.removeListener(EHeroEventType.BindVoidHeroRResponse, this._onHeroVoidBindChange, this)
        HeroModule.Ins.removeListener(EHeroEventType.UnbindVoidHeroRResponse, this._onHeroVoidBindChange, this)

        this._clear();
        HeroTransformUtil.clearCache();
    }

    onUpdateData(): void {
    }

    /* ---------- ---------- 私有接口 part ---------- ---------- */

    private _clear(): void {
        this._uuid2HeroMap.clear();
        this._transformInfo = null;
        this._clearTimer();
        this._requiredModuleData = false;
    }

    private _getModuleData(): void {
        if (!this._requiredModuleData) {
            if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroTransform, false).allow) {
                TransformHeroProxy.Ins.GetTransformHeroInfoRequest();
                this._requiredModuleData = true;
            } else {
                HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._getModuleData, this);
            }
        }
    }

    private _handelItemListener(add = true): void {
        let map: { [code: number]: boolean } = {};
        HeroTransformLO.store.forEach((cfg) => {
            let costs: number[][] = JSON.parse(cfg.costs);
            costs?.forEach((cost) => {
                if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem && !map[cost[1]]) {
                    if (add) {
                        BagModule.Ins.addItemListen(costs[0][1], this._updateRedPoint, this);
                    } else {
                        BagModule.Ins.removeItemListen(costs[0][1], this._updateRedPoint, this);
                    }
                    map[cost[1]] = true;
                }
            })
        })
    }

    /** 更新模块改造数据 */
    private _updateInfo(info: TransformInfo_TransformHero_S2C) {
        // 检查是否弹出任务完成界面
        if (this._transformInfo?.transformTaskKey && info?.transformTaskKey) {
            let oldCfgList: { code: number, key: number, isTarget: boolean }[] = JSON.parse(this._transformInfo.transformTaskKey);
            let newCfgList: { code: number, key: number, isTarget: boolean }[] = JSON.parse(info.transformTaskKey);
            if (Array.isArray(oldCfgList) && Array.isArray(newCfgList)) {
                for (let i = 0; i < oldCfgList.length; ++i) {
                    let oldInfo = oldCfgList[i];
                    if (!oldInfo.isTarget) {
                        let newInfo = newCfgList.find((info) => info.code == oldInfo.code);
                        if (newInfo?.isTarget) {
                            let taskCfg = TaskLO.get(newInfo.code);
                            if (taskCfg) {
                                let vo = PoolMgr.Ins.impl(TaskAchievePopInfoVo);
                                vo.titleStr = taskCfg.name;
                                vo.descStr = taskCfg.desc;
                                TaskModule.Ins.showPop(vo);
                            }
                        }
                    }
                }
            } else {
                this.logWarning(i18n('队士特训数据异常'), oldCfgList, newCfgList);
            }
        }

        this._transformInfo = info;
        this.dispatchEvent(HeroTransformEventType.UpdateTransformInfo);

        let nowProgress = this.getCurTransformHeroCurProgress();
        let totalProgress = this.getCurTransformHeroTotalProgress();
        if (nowProgress < totalProgress) {
            let increment = JSON.parse(ConstLO.get(`TransformHeroIncrement`).constValue);
            let addPreSec = increment[0] / increment[1];
            let leftTime = (totalProgress - nowProgress) / addPreSec;
            let serverTime = TimerManager.Ins.getServerTime();
            let fixTime = Math.max(serverTime - this._transformInfo.transformUpdateDt, 0);
            leftTime = Math.ceil(Math.max(0, leftTime - fixTime));

            this._clearTimer();
            if (leftTime) {
                this._timer = TimeMgr.Ins.callLater(leftTime, () => {
                    this._timer = undefined;
                    this.dispatchEvent(HeroTransformEventType.ProgressFinish);
                });
            }
        }
    }

    /** 更新英雄改造数据 */
    private _updateHeroInfo(heroList: List<TransformHero_GameDef_S2C>, isFull = false): void {
        if (isFull) this._uuid2HeroMap.clear();
        if (!heroList?.length) return;

        heroList.forEach((heroTransformInfo) => {
            let uuid = heroTransformInfo.uuid;
            this._uuid2HeroMap.add(uuid, heroTransformInfo);
        });
        this.dispatchEvent(HeroTransformEventType.UpdateTransformHeroInfo);
        NoticeMgr.Ins.updateNotice(NoticeType.HeroTransformTalent);
    }

    /** 清理时间相关 */
    private _clearTimer() {
        if (this._timer) {
            TimeMgr.Ins.remove(this._timer);
            this._timer = undefined;
        }
    }


    /* ---------- ---------- 红点相关 part ---------- ---------- */

    /** 更新红点数据 */
    private _updateRedPoint() {
        NoticeMgr.Ins.updateNotice(NoticeType.HeroTransform);
    }

    /** 红点相关逻辑 */
    private _checkHeroTransformRenPoint() {
        if (GuildModule.Ins.isJoinGuild()) {
            let heroTransInfo = this.getCurTransformHero();
            if (heroTransInfo) {
                if (this.getCurTransformHeroCurProgress() >= this.getCurTransformHeroTotalProgress()) {
                    let heroInfo = HeroModule.Ins.getHero(heroTransInfo.uuid);
                    if (heroInfo) {
                        let nextCfg = HeroTransformUtil.getHeroTransformNextCfg(heroInfo.code, heroTransInfo.transformLevel);
                        if (nextCfg) {
                            let costs = JSON.parse(nextCfg.costs);
                            let enough = EntityDataLoader.Ins.checkEnough(costs);
                            if (enough) return true;
                        }
                    }
                }
            }
        }
        return false;
    }

    private _onProgressFinish() {
        TimeMgr.Ins.callLater(1, () => {
            TransformHeroProxy.Ins.GetTransformingHeroInfoRequest();
        });
    }

    /**判断英雄是否有天赋可选 */
    public isHeroCanChooseTalent(uuid: string): boolean {
        let info = this.getHeroTransformInfo(uuid);
        if (info?.transformPoolList?.length) {
            return true;
        }
        return false;
    }

    /**改造天赋红点 */
    private _checkHeroTransformTalentRedPoint(): boolean {
        for (let i = 0; i < this._uuid2HeroMap.length; ++i) {
            let hero = this._uuid2HeroMap.getValueByIndex(i);
            if (this.isHeroCanChooseTalent(hero.uuid)) {
                return true;
            }
        }
        return false;
    }
    /* ---------- ---------- 协议调用 part ---------- ---------- */

    public updateTransformHeroList(heroList: List<TransformHero_GameDef_S2C>, isFull = false): void {
        this._updateHeroInfo(heroList, isFull);
    }
    public updateTransformHero(hero: TransformHero_GameDef_S2C): void {
        let list: List<TransformHero_GameDef_S2C> = new List();
        list.push(hero);
        this._updateHeroInfo(list, false);
    }
    public updateTransformInfo(info: TransformInfo_TransformHero_S2C): void {
        this._updateInfo(info);
    }


    /* ---------- ---------- 公开接口 part ---------- ---------- */

    /** 获取改造信息 */
    public _onHeroVoidBindChange(source: HeroModule, args: any[]) {
        let newHero = args[0]
        let oldHero = args[1]
        let info = args[2]
        if (info) {
            this._uuid2HeroMap.setValue(newHero.uuid, info)
        } else {
            if (this._uuid2HeroMap.getValue(newHero.uuid))
                this._uuid2HeroMap.remove(newHero.uuid)
        }
        this.dispatchEvent(HeroTransformEventType.UpdateTransformHeroInfo);
        NoticeMgr.Ins.updateNotice(NoticeType.HeroTransformTalent);
    }
    /** 获取改造信息 */
    public getTransformInfo(): TransformInfo_TransformHero_S2C {
        return this._transformInfo;
    }

    /** 获取正在进行改造的英雄 */
    public getCurTransformHero(): TransformHero_GameDef_S2C | undefined {
        let curTransformingHeroUuid = this._transformInfo?.transFormingUuid;
        if (curTransformingHeroUuid) {
            return this._uuid2HeroMap.getValue(curTransformingHeroUuid)
        }
    }

    /** 英雄当前是否有改造系统 */
    public checkCanTransform(heroUuid: string): boolean {
        let heroInfo = HeroModule.Ins.getHero(heroUuid);
        if (heroInfo?.code) {
            return !!HeroTransformUtil.getHeroTransformCurCfg(heroInfo.code, 1);
        }
        return false;
    }

    /** 获取英雄改造信息 */
    public getHeroTransformInfo(heroUuid: string): TransformHero_GameDef_S2C {
        return this._uuid2HeroMap.getValue(heroUuid);
    }

    /** 目前是否已经开启队员特训模块（需要有一个 40 星宠物） */
    public checkIsOpenTransform() {
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroTransform, false).allow) {
            let heroList = HeroModule.Ins.heroList;
            for (let i = 0; i < heroList.length; i++) {
                if (this.checkCanTransform(heroList.get(i).uuid)) return true;
            }
        }
        return false;
    }

    /** 获取突破所需消耗的道具 [type, code] 用于初始化资源框显示 */
    public getTransformCost() {
        for (let i = 0; i < HeroTransformLO.store.length; i++) {
            let info = HeroTransformLO.store.get(i);
            if (info.type) {
                let costs = JSON.parse(info.costs);
                if (costs?.length <= 0) return undefined;
                return [costs[0][0], costs[0][1]]
            }
        }
        return undefined;
    }

    /**获取当前正在改造英雄的总进度 */
    public getCurTransformHeroTotalProgress(): number {
        if (this._transformInfo) {
            return this._transformInfo.transformTotalProGress;
        }
        return 0;
    }

    /**获取当前正在改造英雄的当前进度 */
    public getCurTransformHeroCurProgress(): number {
        if (this._transformInfo) {
            return this._transformInfo.transformProGress;
        }
        return 0;
    }
}
