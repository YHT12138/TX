
import { HaloBlessingLO } from "../../config/HaloBlessingLO";
import { HaloLO } from "../../config/HaloLO";
import { HaloUpgradeLO } from "../../config/HaloUpgradeLO";
import { HaloUpgradeTotalLO } from "../../config/HaloUpgradeTotalLO";
import { HaloUpstarLO } from "../../config/HaloUpstarLO";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Halo_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { GetHaloInfoR_Halo_S2C } from "../../proxy/proto/HaloProto";
import { HeroArtifactLockSlot_HeroArtifact_S2C } from "../../proxy/proto/HeroArtifactProto";
import { HaloProxy } from "../../proxy/proxy/HaloProxy";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HangUpModule } from "../hangup/HangUpModule";
import { HangUpModuleEventType } from "../hangup/HangUpModuleEventType";
import { HaloEventType } from "./comp/HaloEventType";

@MVCRegister
@RefClass
export class HaloModule extends BaseModule<HaloEventType> {


    public _slotExchange: List<HeroArtifactLockSlot_HeroArtifact_S2C> = null;

    public uuidBless: number;



    private _haloDic = new Dictionary<string, Halo_GameDef_S2C>();

    onLoad(): void { }
    onUpdateData(isPassDay: boolean): void { }

    private _isRequest: boolean = false;

    //升级升星配置
    private _upLevelConfig: { [key: number]: HaloUpgradeLO } = {};
    get upLevelConfig() {
        return this._upLevelConfig;
    }
    private _upStarConfig: { [key: number]: { [key: number]: HaloUpstarLO } } = {};
    private _haloblessConfig: { [key: number]: HaloBlessingLO } = {};
    private _haloActCodeArr: number[] = [];

    public _haloProselectitem: List<string> = new List<string>();

    public getHaloList(): Dictionary<string, Halo_GameDef_S2C> {
        return this._haloDic
    }

    public getReallyLevel(): number {
        return this.getReallyLevelByNum(this._haloMainLevel);
    }



    public getReallyLevelByNum(level: number): number {
        let store = HaloUpgradeTotalLO.store;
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


    onEnterGame(): void {

        this._clearInfo();
        this._requestHaloData();

        HangUpModule.Ins.addListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHaloData, this);

        //升级数据缓存
        HaloUpgradeLO.store.foreach((key, value) => {
            let haloLevel = value.level;
            if (!this._upLevelConfig[haloLevel]) this._upLevelConfig[haloLevel] = value;
        })

        //升星数据缓存
        HaloUpstarLO.store.forEach((value) => {
            let haloCode = value.code;
            let starNum = value.id;
            if (!this._upStarConfig[haloCode]) {
                this._upStarConfig[haloCode] = {};

            }
            if (!this._upStarConfig[haloCode][starNum]) this._upStarConfig[haloCode][starNum] = value;
        })


        //护佑数据缓存
        HaloBlessingLO.store.forEach((value) => {
            let level = value.level;
            if (!this._haloblessConfig[level]) this._haloblessConfig[level] = value;
        })
    }
    onExitGame(): void {

        HangUpModule.Ins.removeListener(HangUpModuleEventType.ChallengeInfoUpdate, this._requestHaloData, this);
    }
    private _haloMainLevel: number = 1;

    get haloMainLevel() {
        return this._haloMainLevel
    }

    set haloMainLevel(value: number) {
        this._haloMainLevel = value
    }

    private static _ins: HaloModule;

    public static get Ins(): HaloModule {
        if (!this._ins) {
            this._ins = new HaloModule();
        }
        return this._ins;
    }

    //获取升级配置
    public getHaloUpLevelDataByCodeAndLevel(level: number): HaloUpgradeLO {
        return this._upLevelConfig[level];
    }

    //获取升星配置
    public getHaloUpStarDataByCodeAndStar(code: number, star: number): HaloUpstarLO {
        return this._upStarConfig[code][star];
    }

    //获取护佑配置
    public getHaloBlessConfig(level: number): HaloBlessingLO {
        return this._haloblessConfig[level];
    }

    public firstUpdate(s2c: GetHaloInfoR_Halo_S2C) {
        if (s2c && s2c.haloList) {
            if (s2c.haloList && s2c.haloList.length > 0) {
                this.updateHaloList(s2c.haloList);
            }
        }
    }

    //检测光环能不能激活
    // public checkHaloCanAct(code: number): boolean {
    //     let config = HaloLO.get(code);
    //     if (config && config.reward) {
    //         let rew = JSON.parse(config.reward);
    //         return EntityDataLoader.Ins.checkEnough(rew);
    //     }
    //     return false;
    // }


    public updateHaloList(list: List<Halo_GameDef_S2C>, needEvent = true, needClear = false) {
        if (needClear) {
            this._haloDic.clear();
        }
        if (list && list.length > 0) {
            list.forEach((value) => {
                this._haloDic.setValue(value.uuid, value);
            })
        }
        if (needEvent) {
            this.dispatchEvent(HaloEventType.haloUpdate);
        }

    }



    private _requestHaloData() {
        //请求数据
        if (!this._isRequest) {
            this._isRequest = true;
            HaloProxy.Ins.GetHaloInfoRequest();
        }

    }

    private _clearInfo() {

        this.uuidBless = 0
        this._haloDic.clear();
        this._isRequest = false;
        this._upLevelConfig = {};
        this._haloblessConfig = {}
        this._upStarConfig = {};
        this._haloActCodeArr = [];
        this._isRequest = false;
        this._haloMainLevel = 1;
    }

    /**获取英雄身上的光环 */
    public getHeroPosHalo(herouuid: string): Halo_GameDef_S2C {
        for (let i = 0; i < this._haloDic.length; i++) {
            let one = this._haloDic.getValueByIndex(i);
            if (one.heroUuid == herouuid) {
                return one
            }
        }
        return undefined;
    }

    /**英雄装备界面有没有光环红点，有可穿戴的给红点，穿戴的可培养给红 */
    public checkHeroEquipHaloHaveRed(heroUUid: string): boolean {
        let info = this.getHeroPosHalo(heroUUid);
        if (info) {
            //可以培养给个红点
            return this.isHaloCanUpLvAndStar(info);
        }
        else {
            return this.isHaveUnWearHalo();
        }
    }


    /**是否有未装备的 */
    public isHaveUnWearHalo(): boolean {
        let store = this._haloDic;
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            if (!one.heroUuid) {
                return true
            }
        }
        return false;
    }

    /**光环能不能升级或者升星 */
    public isHaloCanUpLvAndStar(halo: Halo_GameDef_S2C): boolean {
        if (!halo) return false;
        if (this.checkHaloCanUpLevel(halo.uuid)) return true;
        if (this.checkHaloCanUpStar(halo.uuid)) return true;

        return false;
    }

    //检测光环能不能升级
    public checkHaloCanUpLevel(uuid: string): boolean {
        let one = this._haloDic.getValue(uuid);
        if (!one) return false;
        let upLevelConifg = this.getHaloUpLevelDataByCodeAndLevel(this._haloMainLevel);
        if (upLevelConifg && upLevelConifg.costs) {
            let cost = JSON.parse(upLevelConifg.costs);
            if (EntityDataLoader.Ins.checkEnough(cost)) {
                return true
            }
        }
        return false;
    }

    public updateTittleCost(value: UuidCostInfo_GameDef_S2C) {
        this._haloDic.remove(value.uuid)
    }

    //光环能不能升星
    public checkHaloCanUpStar(uuid: string): boolean {
        let one = this._haloDic.getValue(uuid);
        if (!one) return false;
        let upStarConifg = this.getHaloUpStarDataByCodeAndStar(one.code, one.starLevel);
        if (upStarConifg && upStarConifg.costs) {
            let cost = JSON.parse(upStarConifg.costs);
            if (EntityDataLoader.Ins.checkEnough(cost)) {
                return true
            }
        }
        return false;
    }

    /**返回光环对应星级的属性 */
    public getHaloStarArrDic(code: number, star: number): Dictionary<number, number> {
        let info = this.getHaloUpStarDataByCodeAndStar(code, star);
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


    //通过uuid获取光环的code
    public getHaloCodeByUuid(uuid: string): number {
        for (let i = 0; i < this._haloDic.length; i++) {
            let one = this._haloDic.getValueByIndex(i);
            if (one.uuid == uuid) {
                return one.code;
            }
        }
        return 0;
    }

    //获取光环的护佑等级
    public haloBlessgetLv(uuid: string): number {
        let one = this._haloDic.getValue(uuid);
        if (one) {
            return one.blessPoint;
        }

    }

    //处理新增光环奖励
    public updateOneHalo(halo: Halo_GameDef_S2C, needRed: boolean = true) {
        if (halo && halo.uuid) {
            this._haloDic.setValue(halo.uuid, halo);
        }
        this.dispatchEvent(HaloEventType.haloUpdate, { isAct: true });
        // if (needRed) {
        //     this._updateHorseMainRed();
        // }
    }


    //通过uuid获取光环的信息
    public getHaloByUuid(uuid: string): Halo_GameDef_S2C {
        for (let i = 0; i < this._haloDic.length; i++) {
            let one = this._haloDic.getValueByIndex(i);
            if (one.uuid == uuid) {
                return one;
            }
        }
        return undefined;
    }

    //通过code获取光环的信息
    public getHaloByCode(code: number): Halo_GameDef_S2C {
        for (let i = 0; i < this._haloDic.length; i++) {
            let one = this._haloDic.getValueByIndex(i);
            if (one.code == code) {
                return one;
            }
        }
        return undefined;
    }

    //获得光环最大培养度等级
    public getHaloMaxBlessLv(): number {
        let store = HaloBlessingLO.store;
        let maxLv = 0;
        store.forEach((value) => {
            if (value.level > maxLv) {
                maxLv = value.level;
            }
        })
        return maxLv;
    }

    //获得当前光环最大升星等级
    public getHaloMaxStarLv(code:number): number {
        let store = HaloUpstarLO.store;
        let maxLv = 0;
        store.forEach((value) => {
            if (value.code == code && value.id > maxLv) {
                maxLv = value.id;
            }
        })
        return maxLv;
    }





}