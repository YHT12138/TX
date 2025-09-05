/**
 * 商店配置 
 */

import { TimerManager } from "../../core/manager/TimerManager"
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto"
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto"
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto"
import { NoticeType } from "../notice/NoticeType"
import { ShopModule } from "./ShopModule"

export class ShopConfig {
    static ShopInfo: any = {
        [ShopType_Shop_Enum.ShopTypeArena]: {
            "name": "竞技商店",
            "title": "竞技商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    { up: "common_yeqian_shangdian_2_png", down: "common_yeqian_shangdian_1_png" },
                    { up: "common_yeqian_jiangli_2_png", down: "common_yeqian_jiangli_1_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeArena],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeGuild]: {
            "moduleId": MODULE_Common_Enum.GuildShop,
            "name": "蝶屋商店",
            "title": "蝶屋商店",
            "refreshShop": true,
            "tabbar": function () {
                return [
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeGuild],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeRefresh]: {
            "moduleId": MODULE_Common_Enum.ShopMystical,
            "name": "神秘商店",
            "title": "神秘商店",
            "refreshShop": true,
            "tabbar": function () {

            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            "checkRed": function () {
                let info = ShopModule.Ins.curShopInfo
                if(info.type == ShopType_Shop_Enum.ShopTypeRefresh){
                    let t = ShopModule.Ins.getShopCache(info.type);
                    let sec = new Date().getTime()/ 1000;
                    let str = TimerManager.Ins.getFormatBySecond4(sec);
                    if(t == undefined || t != str){
                        return true;
                    }else{
                        return false;
                    }
                }else{
                    return false;
                }
            },
            "NoticeTypes": NoticeType.SHOP_ShopTypeRefresh,
        },
        [ShopType_Shop_Enum.ShopTypeTeamArena]: {
            "name": "组队竞技场商店",
            "title": "组队竞技场商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    // { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeChampion],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeExpedition]: {
            "moduleId": MODULE_Common_Enum.ShopExpedition,
            "name": "英雄的远征商店",
            "title": "英雄的远征商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeChampion],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeTeamExpedition]: {
            "moduleId": MODULE_Common_Enum.ShopTeamExpedition,
            "name": "组队副本商店",
            "title": "组队副本商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    // { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    // { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeChampion],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeDecompose]: {
            "moduleId": MODULE_Common_Enum.ShopDecompose,
            "name": "分解商店",
            "title": "分解商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    // { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    // { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeChampion],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeRaceGashapon]: {
            "moduleId": MODULE_Common_Enum.ShopRaceGashapon,
            "name": "时空商店",
            "title": "时空商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    // { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    // { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeChampion],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeShare]: {
            "moduleId": undefined,
            "name": "分享商店",
            "title": "分享商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    // { up: "shop_btn_shangdian_02_png", down: "shop_btn_shangdian_01_png" },
                    // { up: "shop_btn_jiangli_02_png", down: "shop_btn_jiangli_01_png" },
                ]
            },
            "money": [1, 1, 0],
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "checkRed": function () {
            //     let py = <ShopPy>game.AppFacade.getInstance().retrieveProxy(ShopPy.N)
            //     let config = py.getShopList(ShopType.ShopTypeShare)
            //     let list = []
            //     let array = new Array();
            //     let playerProxy = <PlayerPy>game.AppFacade.getInstance().retrieveProxy(PlayerPy.N);
            //     let backpackPy = <BackpackPy>game.AppFacade.getInstance().retrieveProxy(BackpackPy.N);
            //     let vipLevel = playerProxy.playerInfoVO.playerVip.vipLevel;
            //     let notice = false
            //     config.forEach(element => {
            //         let buyNum = py.getPurchasedNum(element.id);
            //         let maxNum = py.getMaxNum(element.id)
            //         let pushData = {
            //             isFull: maxNum > buyNum,
            //             data: element,
            //             shopType: this.curShopType,
            //             grid: element.grid,
            //             type: 2 //2:通用商店，1:神秘商店
            //         }
            //         array.push(pushData)
            //         let costs = JSON.parse(element.costs)
            //         if (backpackPy.checkEnough(costs, false)) {
            //             notice = true
            //         }
            //     });
            //     return notice

            // },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeShare],
        },
        [ShopType_Shop_Enum.ShopTypeHeroChallenge]: {
            "moduleId": MODULE_Common_Enum.ShopHeroChallenge,
            "name": "英雄挑战商店",
            "title": "英雄挑战商店",
            "refreshShop": true,
            "tabbar": function () {
                return [
                ]
            },
            "money": [1, 4, 0],
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "checkRed": function () {
            //     let py = GameMVC.shopPy
            //     return py.curShopType == ShopType.ShopTypeHeroChallenge && py.curShopInfo && py.curShopInfo.buyRecords.length && true || false
            // },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeHeroChallenge],
        },
        [ShopType_Shop_Enum.ShopTypeManor]: {
            "moduleId": MODULE_Common_Enum.Manor,
            "name": "商店",
            "title": "商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                ]
            },
            "money": [1, EPropertyType_Property_Enum.EPropertyTypeManor, 0],
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            "checkRed": function () {
                return false
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeManor],
        },
        [ShopType_Shop_Enum.ShopTypePeakWar]: {
            "moduleId": MODULE_Common_Enum.PeakWar,
            "name": "巅峰战场商店",
            "title": "巅峰战场商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeHeroSpirit]: {
            "moduleId": MODULE_Common_Enum.ShopHeroSpirit,
            "name": "英魂商店",
            "title": "英魂商店",
            "refreshShop": true,
            "tabbar": function () {
                return [
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "checkRed": function () {
            //     let py = GameMVC.shopPy
            //     return py.curShopType == ShopType.ShopTypeHeroSpirit && py.curShopInfo && py.curShopInfo.buyRecords.length && true || false
            // },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeHeroSpirit],
        },
        [ShopType_Shop_Enum.ShopTypeNationalDay]: {
            "moduleId": MODULE_Common_Enum.ShopNationalDay,
            "name": "菜谱",
            "title": "菜谱",
            "refreshShop": true,
            "tabbar": function () {
                return [
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "checkRed": function () {
            //     let py = GameMVC.shopPy
            //     return py.curShopType == ShopType.ShopTypeNationalDay && py.curShopInfo && py.curShopInfo.buyRecords.length && true || false
            // },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeNationalDay],
            "heroModel": { model: "model/hero_skin_052_01/hero_skin_052_01", isStatic: true }
        },
        [ShopType_Shop_Enum.ShopTypeMystery]: {
            "name": "神秘商店",
            "title": "神秘商店",
            "refreshShop": false,
            "tabbar": function () {
                return [
                    { up: "common_yeqian_shangdian_2_png", down: "common_yeqian_shangdian_1_png" },
                    { up: "common_yeqian_jiangli_2_png", down: "common_yeqian_jiangli_1_png" },
                ]
            },
            "getTargetTips": () => {
                return i18n("最新商品已上架!\n快来抢购吧!")
            },
            // "NoticeTypes": NT.COMMON_SHOP[ShopType_Shop_Enum.ShopTypeArena],
            "heroModel": { model: "model/hero_105_01/hero_105_01", isStatic: true }
        },
    }
}