import { SummonerTitleLO } from "../../config/SummonerTitleLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { SummonerTitle_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PutOnSummonerTitleR_SummonerTitle_S2C } from "../../proxy/proto/SummonerTitleProto";
import { SummonerTitleProxy } from "../../proxy/proxy/SummonerTitleProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "./SummonerModule";
import { SummonerModuleEventType } from "./types/SummonerModuleEventType";



@RefClass
@MVCRegister
export class SummonerTittleModule extends BaseModule<SummonerModuleEventType> {

    private static _instance: SummonerTittleModule;
    public static get Ins(): SummonerTittleModule {
        if (!SummonerTittleModule._instance) {
            SummonerTittleModule._instance = new SummonerTittleModule();
        }
        return SummonerTittleModule._instance;
    }


    onLoad() {

    }

    onUpdateData() {

    }


    public onEnterGame(): void {



        SummonerTitleProxy.Ins.GetSummonerTitleInfoRequest([]);





        SummonerTitleLO.store.foreach((key, value) => {
            let cost = JSON.parse(value.costs)
            BagModule.Ins.addItemListen(cost[0][1], this.udpateTittleEntrance, this)

        })





        NoticeMgr.Ins.registerCB(NoticeType.Summoner_Tittle, this.tittleCanActRedPoint, this)


    }

    public onExitGame(): void {

        NoticeMgr.Ins.removeCB(NoticeType.Summoner_Tittle)

        SummonerTitleLO.store.foreach((key, value) => {
            let cost = JSON.parse(value.costs)
            BagModule.Ins.removeItemListen(cost[0][1], this.udpateTittleEntrance, this)

        })



    }



    ///////////////////////////////////////称号////////////////////////////////////
    private _curTittleDic: Dictionary<string, SummonerTitle_GameDef_S2C> = new Dictionary<string, SummonerTitle_GameDef_S2C>()


    public getTittleList(): List<SummonerTitle_GameDef_S2C> {
        return this._curTittleDic.getValues()
    }

    public updateAllList(curList: List<SummonerTitle_GameDef_S2C>) {
        this._curTittleDic.clear()
        if (curList && curList.length > 0) {
            curList.forEach((value) => {
                this._curTittleDic.setValue(value.uuid, value);
            })
        }
        this.udpateTittleEntrance();
        this.dispatchEvent(SummonerModuleEventType.SummonerTittlePass)

    }

    public updateCurTittleList(curList: List<SummonerTitle_GameDef_S2C>, EventType: boolean = false) {
        if (curList) {
            curList.forEach((value) => {
                this._curTittleDic.setValue(value.uuid, value);

            })
            if (EventType) {
                //更新列表的item
                this.dispatchEvent(SummonerModuleEventType.SummonerTittlePutOn)
            }
            this.udpateTittleEntrance()
        }
    }

    public checkTittleIsGet(code: number): SummonerTitle_GameDef_S2C {
        for (let i = 0; i < this._curTittleDic.length; i++) {
            let one = this._curTittleDic.getValueByIndex(i)
            if (one.code == code) {
                return one
            }
        }
        return undefined
    }

    public getTittleUUidByCode(code: number): string {
        for (let i = 0; i < this._curTittleDic.length; i++) {
            let one = this._curTittleDic.getValueByIndex(i)
            if (one.code == code) {
                return one.uuid
            }
        }
        return undefined

    }

    public putOnTittleCallBack(s2c: PutOnSummonerTitleR_SummonerTitle_S2C) {
        SummonerModule.Ins.updateSummonerInfo(s2c.summonerInfo);
        this.updateCurTittleList(s2c.titleList, true);


    }


    public updateTittleRewrd(value: SummonerTitle_GameDef_S2C) {
        this._curTittleDic.setValue(value.uuid, value);
        this.dispatchEvent(SummonerModuleEventType.SummonerTittleAct, value.code)
        this.udpateTittleEntrance()
    }

    public updateTittleCost(value: UuidCostInfo_GameDef_S2C) {
        this._curTittleDic.remove(value.uuid)
    }


    public tittleCanActRedPoint(): boolean {
        let store = SummonerTitleLO.store
        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i)
            let cost = JSON.parse(one.costs)
            let uuid = this.getTittleUUidByCode(one.code)
            if (!uuid) {
                if (EntityDataLoader.Ins.checkEnough(cost, false)) {
                    return true
                }
            }
        }


        return false
    }

    private udpateTittleEntrance() {
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Tittle)
    }


    getTittle(uuid: string): SummonerTitle_GameDef_S2C {
        return this._curTittleDic.getValue(uuid)
    }


    getTittleByCode(code: number) {
        let uuid = this.getTittleUUidByCode(code)
        if (uuid) {
            return this._curTittleDic.getValue(uuid)
        }

    }




}