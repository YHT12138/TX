
import { ShopLO } from "../../config/ShopLO";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { BaseModule } from "../../extension/module/BaseModule";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { ShopType_Shop_Enum, RefreshGoods_Shop_C2S, GetShopInfo_Shop_C2S, BuyGoods_Shop_C2S, ShopRefreshP_Shop_S2C, SetAutoBuyGoods_Shop_C2S, SetAutoSwitch_Shop_C2S, BuyInfo_Shop_S2C, BuyGoodsBatch_Shop_C2S } from "../../proxy/proto/ShopProto";
import { ShopProxy } from "../../proxy/proxy/ShopProxy";
import { BagModule } from "../bag/BagModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { PlayerModule } from "../player/PlayerModule";
import { ShopConfig } from "./ShopConfig";
import { ShopMgr } from "./ShopMgr";
import { ShopModuleEventType } from "./types/ShopModuleEventType";
import { ShopCacheVo } from "./vos/ShopCacheVo";
import { SShopInfoVO } from "./vos/SShopInfoVO";

@MVCRegister
export class ShopModule extends BaseModule<ShopModuleEventType> {


    private static _ins: ShopModule;
    public static get Ins(): ShopModule {
        if (!this._ins) {
            this._ins = new ShopModule();
        }
        return this._ins;
    }
    public noticeShowOnceDict = {}
    /**
     * {
     * curShopInfo: [key: id , value: num]
     * {
     * 	id  商品id
     *	num 已兑换次数
        * }
        *}
        */
    public curShopGoodsBuyCount = []		//每个商品已兑换次数
    public curAutoBuyGoods = []
    public curShopInfo: SShopInfoVO;

    onLoad(): void {
    };

    onEnterGame(): void {
        this.loadCacheData();
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ShopMystical, () => {
            ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeRefresh });
        })
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ShopRaceGashapon, () => {
            ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeRaceGashapon });
        })
        JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.ShopMystical2, () => {
            ShopMgr.Ins.openByType({ shopType: ShopType_Shop_Enum.ShopTypeMystery });
        })


        this.addNotice()
        this.getShopInfo(ShopType_Shop_Enum.ShopTypeRefresh);
        // this.addMidAutumnNotice()
    };

    onExitGame(): void {
        this.curShopGoodsBuyCount = []
        this.curAutoBuyGoods = []
        this.curShopInfo = null
    };

    onUpdateData(): void {
        this.getShopInfo(ShopType_Shop_Enum.ShopTypeRefresh);
    }

    public addNotice() {
        let config = ShopConfig["ShopInfo"]
        if (!config) return
        for (let index in ShopType_Shop_Enum) {
            let item = ShopType_Shop_Enum[index]
            if (config[item] && config[item].NoticeTypes) {
                NoticeMgr.Ins.registerCB(config[item].NoticeTypes, this.noticeCheck.bind(this, item), this)
            }
        }
    }

    private noticeCheck(type) {
        if (this.curShopInfo && this.curShopInfo.type == type) {
            let config = ShopConfig.ShopInfo[type];
            if (config && config.checkRed) {
                return config.checkRed();
            }
        } else {
            return false
        }
    }

    /**
     * 更新信息数据
     */
    public updateShopInfo(params: any) {
        this.curShopGoodsBuyCount = [];
        let info = params.info
        if (info.buyRecords) {
            info.buyRecords.forEach(v => {
                this.curShopGoodsBuyCount.push(v);
            });
        }
        this.curAutoBuyGoods = [];
        if (info.autoBuyInfo?.autoBuyIds) {
            info.autoBuyInfo?.autoBuyIds.forEach(item => {
                this.curAutoBuyGoods.push(item);
            })
        }

        if (!this.curShopInfo)
            this.curShopInfo = new SShopInfoVO()

        this.curShopInfo.type = params.type
        this.curShopInfo.update(info)

        this.dispatchEvent(ShopModuleEventType.SHOP_INFO_UPDATE, { shopType: params.type })
        // this.updateMidAutumnRed()

        let config = ShopConfig.ShopInfo[params.type];
        if (config && config.NoticeTypes) {
            NoticeMgr.Ins.updateNotice(config.NoticeTypes)
        }
    }

    public refeshShop(type, cb?) {
        let c2s = new RefreshGoods_Shop_C2S();
        c2s.type = type;
        ShopProxy.Ins.RefreshGoodsRequest(c2s, [c2s, cb])
    }

    public buyRefreshCount(type, cb?) {
        let c2s = new ShopRefreshP_Shop_S2C();
        c2s.type = type;
        ShopProxy.Ins.RefreshGoodsRequest(c2s, [c2s, cb])
    }

    /**
     * <调用服务端接口>
     * 获取商品信息
     *  type  ShopType 商店类型
     */
    public getShopInfo(type: number, cb?: Function) {

        let c2s = new GetShopInfo_Shop_C2S();
        c2s.type = type;
        ShopProxy.Ins.GetShopInfoRequest(c2s, [c2s, cb])
    }

    /**
     * <调用服务端接口>
     * 兑换日常副本挑战次数
     * 		type  ShopType 商店类型
     * 		id	商品id
     * 		num 数量
     */
    public buy(type: number, id: number, num: number, grid?) {
        let c2s = new BuyGoods_Shop_C2S();
        c2s.type = type;
        c2s.id = id;
        c2s.num = num;
        c2s.grid = grid;
        ShopProxy.Ins.BuyGoodsRequest(c2s, [c2s]);
    }

    /**
     * <调用服务端接口>
     * 设置商品是否自动购买
     * @param autoBuyIds 
     */
    public setAutoBuyGoods(type: number, autoBuyIds: List<number>) {
        let c2s = new SetAutoBuyGoods_Shop_C2S();
        c2s.type = type;
        c2s.autoBuyIds = autoBuyIds;
        ShopProxy.Ins.SetAutoBuyGoodsRequest(c2s, [c2s]);
    }

    /**
     * <调用服务端接口>
     * 设置商品自动购买功能
     */
    public setAutoBuySwitch(type: number, autoSwitch: boolean) {
        let c2s = new SetAutoSwitch_Shop_C2S();
        c2s.type = type;
        c2s.autoSwitch = autoSwitch;
        ShopProxy.Ins.SetAutoSwitchRequest(c2s, [c2s]);
    }

    public BuyGoodsBatch(type: number, goods: List<BuyInfo_Shop_S2C>) {
        let c2s = new BuyGoodsBatch_Shop_C2S();
        c2s.type = type;
        c2s.goods = goods;
        ShopProxy.Ins.BuyGoodsBatchRequest(c2s, [c2s]);
    }

    /**已兑换数量 */
    public getPurchasedNum(id, grid?) {
        let num = 0
        for (let item of this.curShopGoodsBuyCount) {
            if (item.id == id && (item.grid && item.grid == grid || !item.grid && !grid)) {
                num = item.num
                break
            }
        }
        // let code = EActivityType.CommonShopSpecialItem
        // let codeList = [EActivityType.CommonShopSpecialItem, EActivityType.CommonShopSpecialItem1, EActivityType.CommonShopSpecialItem2,]
        // let py = <ActivityPy>game.AppFacade.getInstance().retrieveProxy(ActivityPy.N)
        // for (let i = 0; i < codeList.length; i++) {
        //     if (py.isOpen(codeList[i])) {
        //         code = codeList[i]
        //         break
        //     }
        // }
        // if (!num && py.isOpen(code)) {
        //     let info = py.allActivityData[code]
        //     if (info && info.data) {
        //         let record = JSON.parse(info.data.buyRecords)
        //         for (let index in record) {
        //             let item = record[index]
        //             if (item.id == id) num = item.num
        //         }
        //     }
        // }
        return num
    }


    /**理论最大兑换数量 */
    public getMaxNum(id: number) {
        let config = ShopLO.get(id)
        let max = 0
        if (config) {
            let playerInfo = PlayerModule.Ins.playerInfo;
            let vipInfo = PlayerModule.Ins.playerVip;
            let vipLevel = vipInfo.vipLevel || 0;
            let level = playerInfo.level || 0;
            let unlockCondition = config.unlock;

            if (unlockCondition[0] == 0
                || (unlockCondition[0] == 1 && level >= unlockCondition[1])
                || (unlockCondition[0] == 2 && vipLevel >= unlockCondition[1])) {
                let limit = config.limit;
                if (limit[0] == 0) {
                    max = 99999999;//无限
                } else {
                    max = limit[1]
                }
            }
        }
        return max
    }

    public getShopList(type: number, subType?: number) {
        let allShop = ShopLO.store;
        let ret = new Array();
        for (let i = 0; i < allShop.length; i++) {
            let key = allShop.getKeyByIndex(i);
            let v = allShop.getValueByIndex(i);
            if (v.type == type && (!subType || v.subType == subType)) {
                ret.push(v);
            }
        }
        return ret;
    }

    /**
     * 计算商品价格信息
     * @param id 商品id
     * @param num 商品个数，不传表示求max
     */
    public calPriceInfoById(id: number, num?: number) {
        let purchasedNum = this.getPurchasedNum(id);
        let config = ShopLO.get(id)
        let maxNum = this.getMaxNum(id)
        let targetNum = num || maxNum
        let ret = {
            unitPrice: 0,		// 当前num的单价
            totalPrice: 0,		// 总价
            num: 0,			// 个数
        };
        if (config) {
            let costInfo
            // let hasCard = GameMVC.activityPy.hasWholeLifeCard()
            // if (hasCard) {
            // costInfo = JSON.parse(config.wholeLifeCosts)[0]
            // } else {
            costInfo = config.costs.entites.get(0)
            // }
            ret.unitPrice = costInfo.num

            // 现有money
            let haveNum = costInfo.hasNum

            maxNum = Math.min(maxNum - purchasedNum, Math.floor(haveNum / ret.unitPrice))
            if (num == undefined) {
                ret.num = maxNum
            } else {
                ret.num = Math.min(num, maxNum)
            }
            ret.totalPrice = ret.num * ret.unitPrice
        }
        return ret;
    }

    public getShopCache(type: ShopType_Shop_Enum) {
        return this._cache.shopCache.getValue(type);
    }

    public setShopCache(type: ShopType_Shop_Enum, str: string) {
        this._cache.shopCache.setValue(type, str);
        this.saveCacheData();
    }

    //数据缓存
    private _cache!: ShopCacheVo;
    public get cacheVo(): ShopCacheVo {
        return this._cache;
    }

    /**
     * @description: 加载持久化数据
     */
    public loadCacheData() {
        let mVo = UserCacheMgr.Ins.getData<ShopCacheVo>("ShopCacheVo");
        if (mVo == undefined) {
            this._cache = new ShopCacheVo();
        } else {
            this._cache = mVo;
        }
    }
    /**
     * @description: 保存持久化数据
     */
    public saveCacheData() {
        UserCacheMgr.Ins.saveData("ShopCacheVo", this._cache);
    }

    public clearCacheData() {
        this._cache = undefined;
        super.clearCacheData();
    }





    // /**添加中秋红点结构 */
    // private addMidAutumnNotice() {
    //     NoticeMgr.Ins.setChildType(NoticeType.ACT_MIDAUTUMN_ENTRANCE, NoticeType.MIDAUTUMN_STORE)
    //     NoticeMgr.Ins.registerCB(NoticeType.MIDAUTUMN_STORE, this.checkStoreRedPoint, this)
    //     // this.requesetMidAutumuInfo()
    // }


    // /**红点管理器更新中秋商店 */
    // private updateMidAutumnRed() {
    //     if (this.curShopInfo && this.curShopInfo.type == ShopType_Shop_Enum.ShopTypeFestivalActivity) {
    //         NoticeMgr.Ins.updateNotice(NoticeType.MIDAUTUMN_STORE)
    //     }
    // }

    // /**中秋商店红点(更新前需拉取中秋商店数据) */
    // private checkStoreRedPoint() {
    //     if (this.curShopInfo && this.curShopInfo.type == ShopType_Shop_Enum.ShopTypeFestivalActivity) {
    //         let buyRecords = this.curShopInfo.buyRecords
    //         for (let item of buyRecords) {
    //             let c = ShopLO.get(item.id)
    //             let cost = c.costs.entites[0];
    //             let hasNum = cost.hasNum;
    //             let needNum = cost.num

    //             let maxNum = this.getMaxNum(item.id);
    //             let buyNum = item.num != undefined ? item.num : ShopModule.Ins.getPurchasedNum(item.id, item.grid);

    //             //道具足够并且还可以购买
    //             if ((hasNum >= needNum) && (buyNum < maxNum)) {
    //                 return true
    //             }
    //         }
    //     }
    //     return false
    // }

    // /**拉取中秋数据,只调用一次在进入游戏的时候,添加背包监听 */
    // private requesetMidAutumuInfo() {
    //     let shopType = ShopType_Shop_Enum.ShopTypeFestivalActivity
    //     ShopModule.Ins.getShopInfo(shopType, () => {
    //         let buyRecords = this.curShopInfo.buyRecords
    //         for (let item of buyRecords) {
    //             let c = ShopLO.get(item.id)
    //             let cost = c.costs.entites[0];
    //             let code = cost.code
    //             BagModule.Ins.addItemListen(code, this.requesetMidAutumuInfo_updateRed, this)
    //         }
    //     });
    // }


    // /**背包道具监听----->拉取商店信息----->更新红点 */
    // private requesetMidAutumuInfo_updateRed() {
    //     let shopType = ShopType_Shop_Enum.ShopTypeFestivalActivity
    //     ShopModule.Ins.getShopInfo(shopType)
    // }

}
