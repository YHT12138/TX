import { AvatarLO } from "../../config/AvatarLO";
import { SummonerDermaLO } from "../../config/SummonerDermaLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { BaseModule } from "../../extension/module/BaseModule";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { SummonerDerma_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { DermaHistoryInfo_SummonerDerma_S2C, PutOnSummonerDermaR_SummonerDerma_S2C } from "../../proxy/proto/SummonerDermaProto";
import { SummonerDermaProxy } from "../../proxy/proxy/SummonerDermaProxy";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HandBookOriginalData } from "../hand_book/selector/IHandBoolSelector";
import { HeroModule } from "../hero/HeroModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "./SummonerModule";
import { SummonerModuleEventType } from "./types/SummonerModuleEventType";


@RefClass
@MVCRegister
export class SummonerSkinModule extends BaseModule<SummonerModuleEventType> {

    private static _instance: SummonerSkinModule;
    public static get Ins(): SummonerSkinModule {
        if (!SummonerSkinModule._instance) {
            SummonerSkinModule._instance = new SummonerSkinModule();
        }
        return SummonerSkinModule._instance;
    }


    onLoad() {

    }

    onUpdateData() {

    }




    public onEnterGame(): void {
        SummonerDermaProxy.Ins.GetSummonerDermaInfoRequest([]);

        this._HeroBookConfig = [];
        //存数据
        SummonerDermaLO.store.foreach((key, value) => {
            let data: HandBookOriginalData = {
                type: EEntityType_Common_Enum.EEntityTypeSummonerDerma,
                code: value.code,
                color: value.color
            }
            this._HeroBookConfig.push(data)
            //原皮不存
            if (value.startDerma != 1) {
                let cost = JSON.parse(value.costs)
                this._skinCostDic.setValue(value.code, cost);
                BagModule.Ins.addItemListen(cost[0][1], this.udpateSkinEntrance, this)
            }
        })


        NoticeMgr.Ins.registerCB(NoticeType.handBookSkin_Summoner, this.checkSkinHasUnReceive, this);
        NoticeMgr.Ins.setChildType(NoticeType.handBookSkin, NoticeType.handBookSkin_Summoner)


        NoticeMgr.Ins.registerCB(NoticeType.Summoner_Skin, this.skinCanActRedPoint, this)

    }

    public onExitGame(): void {
        this._HeroBookConfig = [];
        this.historyList.clear();
        this._skinCostDic.clear();
        this._curHaveSkinDic.clear()
        this.handbookList.clear()
    }

    /**皮肤可以激活红点 */
    skinCanActRedPoint() {

        for (let i = 0; i < this._HeroBookConfig.length; i++) {
            let value = this._HeroBookConfig[i]
            let info = this.historyList.getValue(value.code)
            if (!info) {
                let cost = this._skinCostDic.getValue(value.code);
                if (cost && EntityDataLoader.Ins.checkEnough(cost)) {
                    return true
                }
            }
        }
        return false

    }

    /**更新入口红点 */
    udpateSkinEntrance() {
        NoticeMgr.Ins.updateNotice(NoticeType.Summoner_Skin)
    }


    /**皮肤历史表 */
    private historyList = new Dictionary<number, DermaHistoryInfo_SummonerDerma_S2C>();
    /**获取历史信息表 */
    getHisToryList() {
        return this.historyList
    }

    /**更新历史皮肤表 */
    updateHisTorySummonerSkin(skinList: List<DermaHistoryInfo_SummonerDerma_S2C>, EventType?: boolean) {
        if (skinList) {
            skinList.forEach((value) => {
                this.historyList.setValue(value.code, value)
            })
            //激活后发事件去更新页面(这里只会下推一只(我们只需要更新那一只的状态))
            EventType && this.dispatchEvent(SummonerModuleEventType.SummonerSkinActive, skinList[0].code)
            NoticeMgr.Ins.updateNotice(NoticeType.PLAYER_AVATAR_SUMMONERSKIN)
            this.udpateSkinEntrance()
        }

    }

    /**检查是否获得 */
    checkSkinHasGet(code: number) {
        if (this.historyList.getValue(code)) {
            return true
        }
        return false
    }

    /**皮肤消耗对应表，不会变的 */
    private _skinCostDic = new Dictionary<number, Array<Array<number>>>();
    /**消耗表 */
    getSkinCostDic() {
        return this._skinCostDic
    }

    /**图鉴的初始数据，不会变的 */
    private _HeroBookConfig: HandBookOriginalData[] = []

    /**拿到图鉴初始数据 */
    getHandBookConfig() {
        return this._HeroBookConfig
    }

    /**检查皮肤能不能激活 */
    checkSkinCanActived(code: number) {
        let cost = this._skinCostDic.getValue(code);
        return EntityDataLoader.Ins.checkEnough(cost)
    }

    /**当前全部皮肤数据 */
    private _curHaveSkinDic = new Dictionary<string, SummonerDerma_GameDef_S2C>();
    /**更新当前全部皮肤数据 */
    updateCurSkinList(curList: List<SummonerDerma_GameDef_S2C>, EventType?: boolean) {
        if (curList) {
            curList.forEach((value) => {
                this._curHaveSkinDic.setValue(value.uuid, value);
                if (EventType) {
                    //更新列表的item
                    this.dispatchEvent(SummonerModuleEventType.SummonerSkinPutOn, value)
                }
            })
        }
    }



    /**检查皮肤是否在穿戴 */
    checkSkinIsPos(code: number) {
        let summonInfo = SummonerModule.Ins.info
        return summonInfo.dermaCode == code
    }

    /**获取主角正在穿戴的皮肤 */
    getSummonCurWearSkin() {
        let summonInfo = SummonerModule.Ins.info
        let skinCode = summonInfo.dermaCode
        return this.getSummonerSkinByCode(skinCode);
    }

    public getSummonerSkinByCode(skinCode: number): string {
        if (skinCode == 0) {
            let store = SummonerDermaLO.store.getValues();
            for (let i = 0; i < store.length; i++) {
                let info = store[i]
                if (info.startDerma == 1) {
                    return AvatarLO.get(info.code).model
                }
            }
        }
        let skinConfig = SummonerDermaLO.get(skinCode)
        let avaConfig = AvatarLO.get(skinConfig.code)
        return avaConfig.model
    }

    /**拿到uuid*/
    getSkinUUidByCode(code: number) {
        let list = this._curHaveSkinDic.getValues();
        for (let i = 0; i < list.length; i++) {
            let info = list[i];
            if (info.code == code) {
                return info.uuid
            }
        }
    }

    /**穿戴回调 */
    putOnCallBack(s2c: PutOnSummonerDermaR_SummonerDerma_S2C) {
        SummonerModule.Ins.updateSummonerInfo(s2c.summonerInfo);
        this.updateCurSkinList(s2c.dermaList, true);

    }

    /**拿皮肤 */
    getSkin(uuid: string) {
        return this._curHaveSkinDic.getValue(uuid)

    }

    /**处理奖励 */
    updateRewrd(value: SummonerDerma_GameDef_S2C) {
        this._curHaveSkinDic.setValue(value.uuid, value);
        this.dispatchEvent(SummonerModuleEventType.SummonerSkinPutOn, value)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Summoner)
    }

    /**消耗 */
    updateCost(value: UuidCostInfo_GameDef_S2C) {
        this._curHaveSkinDic.remove(value.uuid)

    }



    /**图鉴激活列表 */
    public handbookList: List<number>;


    /**更新列表(用于进入游戏) */
    updateHandBookList(HandBookList: List<number>) {
        this.handbookList = HandBookList ?? new List<number>()
        NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Summoner)
    }



    /**图鉴积分领取回调 */
    summonerSkinHandbookActivateCallBack(HandBookList: List<number>, num: number, args?) {
        HeroModule.Ins.addCommonInfoStarExp(num)
        this.handbookList = HandBookList ?? new List<number>()
        this.dispatchEvent(SummonerModuleEventType.SkinStarHandBookPoint, args)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookSkin_Summoner)
        NoticeMgr.Ins.updateNotice(NoticeType.handBookRewardRedpoint)

    }

    /**遍历全部找没有领取的积分(用于红点入口) */
    checkSkinHasUnReceive() {
        let list = this.historyList.getValues()
        for (let i = 0; i < list.length; i++) {
            let info = list[i];
            if (!this.handbookList.contains(info.code)) {
                return true
            }
        }
        return false
    }


    // /**
    //  * 
    //  * @param spine 
    //  * @param skinCode 默认为当前穿戴的
    //  * @param skinName 
    //  */
    // public changeSkin(spine: GameSpine, skinCode?: number, skinName = 'pifu01') {
    //     if (!skinCode) {
    //         skinCode = SummonerModule.Ins.info.dermaCode;
    //     }
    //     if (skinCode == 100014) {
    //         //只能这样子处理，不能破坏改spine原有的加载函数
    //         let id = TimeMgr.Ins.callLater(0.2, () => {
    //             TimeMgr.Ins.remove(id);
    //             //@ts-ignore
    //             let info = spine._skeleton;
    //             if (info && info.data && info.data.skins) {
    //                 let skins: any[] = info.data.skins;
    //                 if (skins.length > 0) {
    //                     for (let i = 0; i < skins.length; i++) {
    //                         let one = skins[i]
    //                         if (one.name == skinName) {
    //                             spine.setSkin(skinName);
    //                             return;
    //                         }
    //                     }
    //                 }
    //             }
    //         })
    //     }
    // }


    /**检查皮肤有没有领取过(领取过返回true) */
    checkSkinHasReceive(code: number) {
        return this.handbookList.contains(code)
    }

}