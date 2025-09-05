import { NihilityLO } from "../../config/NihilityLO";
import { PerformType } from "../../core/constant/ClientEnum";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { Getpassreward_Nihility_C2S } from "../../proxy/proto/NihilityProto";
import { NihilityProxy } from "../../proxy/proxy/NihilityProxy";
import { MinGameModuleEventType } from "./types/MinGameModuleEventType";
import { MinGameCache } from "./vos/MinGameCache";
import { MinGameChapterData, MinGameData } from "./vos/MinGameData";

@RefClass
@MVCRegister
export class MinGameModule extends BaseModule<MinGameModuleEventType>  {
    onLoad(): void {
    }

    onUpdateData(): void {
    }

    private static _ins: MinGameModule;
    public static get Ins(): MinGameModule {
        if (!this._ins) {
            this._ins = new MinGameModule();
        }
        return this._ins;
    }

    private _minGameID: number = 0;
    private _minGameCache: number = 0;
    private _curMinData: MinGameData;
    private _curLevel: number;

    public get minGameCache(): number {
        return this._minGameCache;
    }
    public set minGameCache(value: number) {
        if (value != this._minGameCache) {
            this._minGameCache = value;
            this.saveCacheData();
            this.dispatchEvent(MinGameModuleEventType.MinGameCacheUpdate);
        }
    }


    private constructor() {
        super();
    }

    public getMinGameData(): MinGameData {

        if (this._minGameID > 0 && !this._curMinData) {
            this._curMinData = new MinGameData();
            this._curMinData.id = this._minGameID;
            this._curMinData.chapters = [];
            let stort = NihilityLO.store;
            for (let i = 0; i < stort.length; i++) {
                let info = stort.getValueByIndex(i);
                if (!this._curMinData.chapters[info.chapterID - 1]) {
                    let c = new MinGameChapterData();
                    c.name = info.towerName;
                    c.cid = info.chapterID;
                    this._curMinData.chapters[info.chapterID - 1] = c;
                }
                this._curMinData.chapters[info.chapterID - 1].layers.push(info);
            }
        }
        if (this._curMinData) {
            this._curMinData.level = this._curLevel;
        }
        return this._curMinData
    }

    public setMinGameLevel(level: number) {
        // if(gameID > 0){
        this._curLevel = level;
        this.dispatchEvent(MinGameModuleEventType.DataUpdate)
    }


    public onEnterGame() {
        this.addEvents();
        this.loadCacheData();
        this._minGameID = SDKMgr.Ins.getPerformConfig(PerformType.MinGame, 0);
    }


    public onExitGame() {
        this.removeEvents();
        this.clearCacheData();
        this._minGameID = 0;
    }

    private addEvents() {
        SDKMgr.Ins.addListener(SDKMgrEvents.XYXCB, this.minGameCallBack, this);
    }

    private removeEvents() {
        SDKMgr.Ins.removeListener(SDKMgrEvents.XYXCB, this.minGameCallBack, this);
    }


    public minGameCallBack(target, args) {

        let jsonInfo = args[0];
        if (jsonInfo) {
            if (jsonInfo.isSuccess) {
                MsgUtils.Ins.addMidMsg(i18n("通关成功"))
                //领取奖励
                let c2s = new Getpassreward_Nihility_C2S();
                c2s.id = jsonInfo.level;
                NihilityProxy.Ins.GetpassrewardRequest(c2s);
            } else {
                MsgUtils.Ins.addMidMsg(i18n("通关失败"))
            }
        }
    }


    //数据缓存
    /**
    * @description: 加载持久化数据
    */
    public loadCacheData() {
        this._minGameCache = UserCacheMgr.Ins.getBaseTypeData("MinGameCache") as number;
        if (this._minGameCache == null) {
            this._minGameCache = 0;
        }
    }


    /**
    * @description: 保存持久化数据
    */
    public saveCacheData() {
        UserCacheMgr.Ins.saveBaseTypeData("MinGameCache", this._minGameCache);
    }
}
