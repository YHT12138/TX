import { ConstLO } from "../../config/ConstLO";
import { VehiclesLO } from "../../config/VehiclesLO";
import { VehiclesRefineLO } from "../../config/VehiclesRefineLO";
import { VehiclesSectionLO } from "../../config/VehiclesSectionLO";
import { VehiclesUpgradeLO } from "../../config/VehiclesUpgradeLO";
import { VehiclesUpgradeTotalLO } from "../../config/VehiclesUpgradeTotalLO";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { BaseModule } from "../../extension/module/BaseModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Summoner_GameDef_S2C, VehicleInfo_GameDef_S2C, Vehicle_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { getVehicleInfoR_Vehicle_S2C } from "../../proxy/proto/VehicleProto";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "../summoner/SummonerModule";
import { HorseEventType } from "./comp/HorseEventType";

@MVCRegister
@RefClass
export class HorseModule extends BaseModule<HorseEventType> {

    private _horseMainLevel: number = 1;
    get horseMainLevel() {
        return this._horseMainLevel
    }
    set horseMainLevel(value: number) {
        this._horseMainLevel = value
    }

    public getReallyLevel(): number {
        return this.getReallyLevelByNum(this._horseMainLevel);
    }
    public getReallyLevelByNum(level: number): number {
        let store = VehiclesUpgradeTotalLO.store;
        let reallyLevel = 0;
        for (let i = 0; i < store.length; i++) {
            let one = store.get(i);
            if (level >= one.times && reallyLevel == one.level) {
                reallyLevel += 1;
                level -= one.times;

            }
        }
        if (reallyLevel > store.get(store.length - 1).level) {
            reallyLevel = store.get(store.length - 1).level;
        }

        return reallyLevel;
    }


    private _horseMainRefineLevel: number = 0;
    get horseMainRefineLevel() {
        return this._horseMainRefineLevel
    }
    set horseMainRefineLevel(value: number) {
        this._horseMainRefineLevel = value
    }





    //升级升星配置
    private _upLevelConfig: { [key: number]: VehiclesUpgradeLO } = {};
    get upLevelConfig() {
        return this._upLevelConfig;
    }
    private _upStarConfig: { [key: number]: { [key: number]: VehiclesSectionLO } } = {};
    private _horseRefineConfig: { [key: number]: VehiclesRefineLO } = {};



    private _horseActCodeArr: number[] = [];

    private _horseDic: Dictionary<number, Vehicle_GameDef_S2C> = new Dictionary<number, Vehicle_GameDef_S2C>();

    private _isRequest: boolean = false;

    private static _ins: HorseModule;
    public static get Ins(): HorseModule {
        if (!this._ins) {
            this._ins = new HorseModule();
        }
        return this._ins;
    }

    onLoad(): void { }
    onUpdateData(isPassDay: boolean): void { }

    onEnterGame(): void {
        this._clearInfo();
        this._requestHorseData();


        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHorseData, this);

        NoticeMgr.Ins.setChildType(NoticeType.Summoner_Right_Top, NoticeType.HorseActRed);

        NoticeMgr.Ins.registerCB(NoticeType.HorseActRed, this._checkActRed, this);

        //升星数据缓存
        VehiclesSectionLO.store.forEach((value) => {
            let horseCode = value.code;
            let starNum = value.id;
            if (!this._upStarConfig[horseCode]) {
                this._upStarConfig[horseCode] = {};

            }
            if (!this._upStarConfig[horseCode][starNum]) this._upStarConfig[horseCode][starNum] = value;
        })

        //升级数据缓存
        VehiclesUpgradeLO.store.forEach((value) => {
            let horseLevel = value.level;
            if (!this._upLevelConfig[horseLevel]) this._upLevelConfig[horseLevel] = value;
        })

        //激活道具监听红点
        VehiclesLO.store.foreach((key, value) => {
            if (value && value.reward) {
                let rew = JSON.parse(value.reward);
                let code = rew[0][1];
                if (!this._horseActCodeArr.includes(code)) {
                    this._horseActCodeArr.push(code);
                    BagModule.Ins.addItemListen(code, this._updateHorseActRed, this);
                }
            }
        })

        //精炼
        VehiclesRefineLO.store.forEach((value) => {
            let level = value.level;
            if (!this._horseRefineConfig[level]) this._horseRefineConfig[level] = value;
        })

    }

    onExitGame(): void {

        NoticeMgr.Ins.removeCB(NoticeType.HorseActRed);

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHorseData, this);

        if (this._horseActCodeArr.length > 0) {
            this._horseActCodeArr.forEach((value) => {
                BagModule.Ins.removeItemListen(value, this._updateHorseActRed, this);
            })
        }

        this._clearInfo();
    }

    private _clearInfo() {
        this._upLevelConfig = {};
        this._upStarConfig = {};
        this._horseRefineConfig = {};

        this._horseDic.clear();
        this._horseActCodeArr = [];
        this._isRequest = false;
        this._horseMainLevel = 1;
        this._horseMainRefineLevel = 0;
    }

    private _requestHorseData() {
        //请求数据
        if (!this._isRequest && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, false).allow) {
            this._isRequest = true;
            VehicleProxy.Ins.getVehicleInfoRequest();
        }
    }


    private _updateHorseActRed() {
        NoticeMgr.Ins.updateNotice(NoticeType.HorseActRed);
    }




    private _checkActRed(): boolean {
        let configArr = VehiclesLO.store;
        for (let i = 0; i < configArr.length; i++) {
            let one = configArr.getValueByIndex(i);
            if (!this.getHorseByCode(one.code)) {
                if (this.checkHorseCanAct(one.code)) {
                    return true;
                }
            }
        }
        return false;
    }





    public getHorseByCode(code: number): Vehicle_GameDef_S2C {
        return this._horseDic.getValue(code);
    }

    //检测宠物能不能激活
    public checkHorseCanAct(code: number): boolean {
        let config = VehiclesLO.get(code);
        if (config && config.reward) {
            let rew = JSON.parse(config.reward);
            return EntityDataLoader.Ins.checkEnough(rew);
        }
        return false;
    }

    //检测宠物能不能升级
    public checkHorseCanUpLevel(code: number): boolean {
        let one = this._horseDic.getValue(code);
        if (!one) return false;
        let upLevelConifg = this.getHorseUpLevelDataByCodeAndLevel(this._horseMainLevel);
        if (upLevelConifg && upLevelConifg.costs) {
            let cost = JSON.parse(upLevelConifg.costs);
            if (EntityDataLoader.Ins.checkEnough(cost)) {
                return true
            }
        }
        return false;
    }

    //宠物能不能升星
    public checkHorseCanUpStar(code: number): boolean {
        let one = this._horseDic.getValue(code);
        if (!one) return false;
        let upStarConifg = this.getHorseUpStarDataByCodeAndStar(one.code, one.starLv);
        if (upStarConifg && upStarConifg.costs) {
            let cost = JSON.parse(upStarConifg.costs);
            if (EntityDataLoader.Ins.checkEnough(cost)) {
                return true
            }
        }
        return false;
    }
    //宠物能不能精炼
    public chechHorseCanRefine(code: number): boolean {
        let one = this._horseDic.getValue(code);
        if (!one) {
            return false;
        }
        let refineConfig = this.getHorseRefineConfig(this._horseMainRefineLevel);
        if (refineConfig && refineConfig.costs) {
            let cost = JSON.parse(refineConfig.costs);
            if (EntityDataLoader.Ins.checkEnough(cost)) {
                return true
            }
        }
        return false;
    }

    //获取升级配置
    public getHorseUpLevelDataByCodeAndLevel(level: number): VehiclesUpgradeLO {
        return this._upLevelConfig[level];
    }

    //获取升星配置
    public getHorseUpStarDataByCodeAndStar(code: number, star: number): VehiclesSectionLO {
        return this._upStarConfig[code][star];
    }

    //获取精炼配置
    public getHorseRefineConfig(level: number): VehiclesRefineLO {
        return this._horseRefineConfig[level];
    }


    //处理新增宠物奖励
    public updateOneHorse(horse: Vehicle_GameDef_S2C, needRed: boolean = true) {
        if (horse && horse.code) {
            this._horseDic.setValue(horse.code, horse);
        }
        this.dispatchEvent(HorseEventType.horseUpdate, { isAct: true });
        if (needRed) {
            this._updateHorseMainRed();
        }
    }

    //等级提升
    public levelUpdate(lv: number) {
        this._horseMainLevel = lv;
        this.dispatchEvent(HorseEventType.horseUpdate);
        this._updateHorseMainRed();
    }
    //精炼提升
    public refineUpdate(lv: number) {
        this._horseMainRefineLevel = lv;
        this.dispatchEvent(HorseEventType.horseUpdate);
        this._updateHorseMainRed();
    }



    public updateHorseList(list: List<Vehicle_GameDef_S2C>, needEvent = true, needClear = false) {
        if (needClear) {
            this._horseDic.clear();
        }
        if (list && list.length > 0) {
            list.forEach((value) => {
                this._horseDic.setValue(value.code, value);
            })
        }
        if (needEvent) {
            this.dispatchEvent(HorseEventType.horseUpdate);
        }
        this._updateHorseMainRed();
    }

    public firstUpdate(s2c: getVehicleInfoR_Vehicle_S2C) {
        if (s2c && s2c.vehicleInfo) {
            this._horseMainLevel = s2c.vehicleInfo?.level ?? 1;
            this._horseMainRefineLevel = s2c.vehicleInfo?.refineLv ?? 0
            if (s2c.vehicleInfo.vehicleList && s2c.vehicleInfo.vehicleList.length > 0) {
                this.updateHorseList(s2c.vehicleInfo.vehicleList);
            }
        }
    }

    private _updateHorseMainRed() {

        NoticeMgr.Ins.updateNotice(NoticeType.HorseActRed);
    }

    /**获取英雄身上的宠物 */
    public getHeroPosHorse(herouuid: string): Vehicle_GameDef_S2C {
        for (let i = 0; i < this._horseDic.length; i++) {
            let one = this._horseDic.getValueByIndex(i);
            if (one.heroUuid == herouuid) {
                return one
            }
        }
        return undefined;
    }



    public getHorseList(): Dictionary<number, Vehicle_GameDef_S2C> {
        return this._horseDic
    }

    /**英雄装备界面有没有宠物红点，有可穿戴的给红点，穿戴的可培养给红 */
    public checkHeroEquipHorseHaveRed(heroUUid: string): boolean {
        let info = this.getHeroPosHorse(heroUUid);
        if (info) {
            //可以培养给个红点
            return this.isHorseCanUpLvAndStar(info);
        }
        else {
            return this.isHaveUnWearHorse();
        }
    }



    /**宠物能不能升级或者升星或者精炼 */
    public isHorseCanUpLvAndStar(horse: Vehicle_GameDef_S2C): boolean {
        if (!horse) return false;
        if (this.checkHorseCanUpLevel(horse.code)) return true;
        if (this.checkHorseCanUpStar(horse.code)) return true;
        if (this.chechHorseCanRefine(horse.code)) return true;

        return false;
    }

    /**是否有未装备的宠物 */
    public isHaveUnWearHorse(): boolean {
        let store = this._horseDic;
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            if (!one.heroUuid) {
                return true
            }
        }
        return false;
    }

    //获取当前宠物的模型路径
    public getCurWearHorseSource(): string[] {
        let horseCode = HorseModule.Ins.getSummonerHorseCode();
        let config = VehiclesLO.get(horseCode);
        let highSpineSource = '';
        let lowSpineSource = '';
        if (config) {
            if (config.model1) {
                highSpineSource = ResPathUtils.getModelPath(`${config.model1}/${config.model1}`);
            }
            if (config.model2) {
                lowSpineSource = ResPathUtils.getModelPath(`${config.model2}/${config.model2}`);
            }
        }
        return [highSpineSource, lowSpineSource]
    }

    //获取主角穿戴的宠物code
    public getSummonerHorseCode(): number {
        let sum = SummonerModule.Ins.info;
        return sum?.vehicleCode;
    }

    public summonerPutOnAndDown(s2c: Summoner_GameDef_S2C) {
        if (s2c) {
            SummonerModule.Ins.updateOneInfo(s2c);
            this.dispatchEvent(HorseEventType.summonerWear);
        }
    }

    /**主角有没有红点 */
    public summonerHaveRed(): boolean {

        return this._checkActRed();
    }


    /**返回宠物对应星级的属性 */
    public getHorseStarArrDic(code: number, star: number): Dictionary<number, number> {
        let info = this.getHorseUpStarDataByCodeAndStar(code, star);
        let dic = new Dictionary<number, number>();
        if (info.attr) {
            JSON.parse(info.attr).forEach((value) => {
                let type = value[0];
                let num = value[1];
                dic.setValue(type, num);
            })
        }
        return dic;
    }

    /**获取宠物技能和对应解锁的等级*/
    public getHorseSkillState(code: number): { [key: number]: number } {
        let info = this._horseDic.getValue(code);
        let haveSkill = {};
        if (!info) return haveSkill;
        let star = info.starLv;
        let horseCode = info.code;
        let config = VehiclesLO.get(horseCode);
        let skillLock: number[] = JSON.parse(config.unlock);

        let starConfig = this.getHorseUpStarDataByCodeAndStar(horseCode, star);
        let skillArr: number[] = JSON.parse(starConfig.skill);
        skillArr.forEach((value, index) => {
            haveSkill[value] = skillLock[index];
        })
        return haveSkill;
    }

    /**获取宠物技能和对应解锁的等级*/
    public getHorseSkillStateByCodeAndStar(horseCode: number, star: number): { [key: number]: number } {
        let haveSkill = {};
        let config = VehiclesLO.get(horseCode);
        let skillLock: number[] = JSON.parse(config.unlock);

        let starConfig = this.getHorseUpStarDataByCodeAndStar(horseCode, star);
        let skillArr: number[] = JSON.parse(starConfig.skill);
        skillArr.forEach((value, index) => {
            haveSkill[value] = skillLock[index];
        })
        return haveSkill;
    }


    /**根据主角是否穿戴宠物然后隐藏模型的阴影 */
    public hideSummonerShadow(spine: GameSpine, forceHorseCode?: number, needLoadFun?: boolean) {
        let yyName = ['yinying', 'yy', 'YY'];
        let horseCode = this.getSummonerHorseCode();
        if (forceHorseCode != undefined) {
            horseCode = forceHorseCode;
        }

        for (let i = 0; i < yyName.length; i++) {
            let bo = spine.findBone(yyName[i]);
            if (bo) {
                bo.active = !horseCode;
                break
            }
        }

        if (needLoadFun) {
            spine.setLoadCompletedHandle(() => {
                for (let i = 0; i < yyName.length; i++) {
                    let bo = spine.findBone(yyName[i]);
                    if (bo) {
                        bo.active = !horseCode;
                        break
                    }
                }
                spine.setLoadCompletedHandle(null);
            })
        }

    }


    /**
     * 
     * @param horseCode 宠物code
     * @param lowSpine 宠物底层
     * @param highSpine 宠物上层
     * @returns 
     */
    public updateHorseModuleByCode(horseCode: number, lowSpine: GameSpine, highSpine: GameSpine) {
        if (!horseCode) {
            lowSpine.node.active = false;
            highSpine.node.active = false;
            lowSpine.source = '';
            highSpine.source = '';
            return
        }
        let config = VehiclesLO.get(horseCode);
        let highSpineSource = undefined;
        let lowSpineSource = undefined;
        if (config) {
            if (config.model1) {
                highSpineSource = ResPathUtils.getModelPath(`${config.model1}/${config.model1}`);
            }
            if (config.model2) {
                lowSpineSource = ResPathUtils.getModelPath(`${config.model2}/${config.model2}`);
            }
        }

        if (highSpineSource) {
            highSpine.qualityLevel = MODEL_QUALITY.HIGH;
            highSpine.node.active = true;
            highSpine.source = highSpineSource;
            highSpine.play(ROLE_ACTION.DJ, true, true);
        }
        else {
            highSpine.node.active = false;
        }
        if (lowSpineSource) {
            lowSpine.qualityLevel = MODEL_QUALITY.HIGH;
            lowSpine.node.active = true;
            lowSpine.source = lowSpineSource;
            lowSpine.play(ROLE_ACTION.DJ, true, true);
        }
        else {
            lowSpine.node.active = false;
        }
    }

    public updateHorseModuleByCodeSprite(horseCode: number, lowSpine: GameSprite, highSpine: GameSpine) {
        if (!horseCode) {
            lowSpine.node.active = false;
            lowSpine.source = '';
            return
        }
        let config = VehiclesLO.get(horseCode);
        let lowSpineSource = undefined;
        if (config) {
            if (config.icon2) {
                lowSpineSource = ResPathUtils.getShuzhiPath(`${config.icon2}`);
            }
        }
        if (lowSpineSource) {
            lowSpine.source = lowSpineSource;
        }
        else {
            lowSpine.node.active = false;
        }
    }

    public getOneHeroHorseMainInfo(uuid: string): VehicleInfo_GameDef_S2C {
        let heroHorse = this.getHeroPosHorse(uuid);
        if (heroHorse) {
            let info = new VehicleInfo_GameDef_S2C();
            info.level = this._horseMainLevel;
            info.refineLv = this.horseMainRefineLevel;
            let list = new List<Vehicle_GameDef_S2C>();
            list.push(heroHorse)
            info.vehicleList = list;
            return info;
        }
        return undefined;
    }



    /**品质和对应升星万能碎片code映射表 */
    private _horseColor2UpStarItemCodeMap: { [color: number]: number };
    public get heroColor2UpStarItemCodeMap() {
        if (!this._horseColor2UpStarItemCodeMap) {
            this._horseColor2UpStarItemCodeMap = {};
            (JSON.parse(ConstLO.get('UniversalVehiclesChip').constValue) as number[][])?.forEach((info) => {
                this._horseColor2UpStarItemCodeMap[info[0]] = info[1];
            });
        }
        return this._horseColor2UpStarItemCodeMap;
    }

}