import { AgentConfig, HostType } from "../../AgentConfig";
import { ItemLO } from "../../config/ItemLO";
import { VipUpgradeLO } from "../../config/VipUpgradeLO";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType, os2Id } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { GameHttpMethodType } from "../../core/http/GameHttpMethodType";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../core/utils/SDKMgrEvents";
import { NativeSdk } from "../../core/utils/sdks/NativeSdk";
import { CmdType } from "../../core/utils/sdks/SdkInterface";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { HttpMgr } from "../../extension/http/HttpMgr";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { GetVipLevelGift_PlayerInfo_C2S } from "../../proxy/proto/PlayerInfoProto";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { BagProxy } from "../../proxy/proxy/BagProxy";
import { PlayerInfoProxy } from "../../proxy/proxy/PlayerInfoProxy";
import { ActivityModule } from "../activity/ActivityModule";
import { BagModule } from "../bag/BagModule";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { WelfareMall } from "../communityWelfare/view/WelfareMall";
import { ShenHeMgr } from "../login/ShenHeMgr";
import { PlayerModule } from "../player/PlayerModule";
import { QQIOSRechargePanel } from "./QQIOSRechargePanel";
import { RechargeModule } from "./RechargeMoudle";
import { RechargeView } from "./RechargeView";
import { ThirdRechargePanel } from "./ThirdRechargePanel";
import { RechargeModuleEventType } from "./types/RechargeModuleEventType";
import { PurchaseVO } from "./vos/PurchaseVO";

export class RechargeMgr {

    private static _ins: RechargeMgr
    public static get Ins(): RechargeMgr {
        if (this._ins == null) {
            this._ins = new RechargeMgr();
        }
        return this._ins;
    }

    private constructor() {

        SDKMgr.Ins.addListener(SDKMgrEvents.PayCB, this.sdkPayCallback, this);
        RechargeModule.Ins.addListener(RechargeModuleEventType.PushRechargeSuccessPPush, this._onBuyDone, this)
    }

    private _orderCallBack?: Function;
    private _lastGetOrderTime = 0

    public openRechargeView() {
        UIMgr.Ins.open(RechargeView, UILayerType.View, { index: 0 });
        // UIMgr.Ins.open(RechargeMainView, UILayerType.View, { viewType: RechargeMainView.VIEW_TYPE.RECHARGE });
    }


    public openRechargeVouchersView() {
        UIMgr.Ins.open(RechargeView, UILayerType.View, { index: 1 });
        // UIMgr.Ins.open(RechargeMainView, UILayerType.View, { viewType: RechargeMainView.VIEW_TYPE.RECHARGE });
    }


    public openVipView() {
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.VipPrivilege);
        // UIMgr.Ins.open(RechargeMainView, UILayerType.View, { viewType: RechargeMainView.VIEW_TYPE.PRIVILEGE });
    }


    public getGoodList() {
        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "pay_goods_list");
        argsDic.add("os_code", SDKMgr.Ins.sdk.getOsCode().toString());
        argsDic.add("platform", AgentMgr.Ins.platform);
        argsDic.add("area", AgentMgr.Ins.selectServer.s_id.toString());
        argsDic.add("server_id", AgentMgr.Ins.selectServer.s_id.toString());
        argsDic.add("playerId", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
        argsDic.add("is_shenhe", SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false) ? "1" : "0");
        argsDic.add("ext", SDKMgr.Ins.sdkInitExt);
        GameHttp.get(HostType.Recharge, argsDic, this._gooldListCallBack.bind(this));
    }


    private _gooldListCallBack(err: Error, jsonStr: string) {
        let data: any;
        try {
            data = JSON.parse(jsonStr);
            console.log("充值商品信息", data);
        } catch (e) {
            console.error("商品信息解析异常", jsonStr);
        }

        data && RechargeModule.Ins.updateGooldList(data);
    }

    /**
     *
     * @param goodInfo 商品信息
     * @param type RechargeType_Common_Enum
     * @param code 看具体需求，大概率是礼包标识
     * @param ext json字符串，代金券使用需要该参数，活动大致有3个参数：uuid(礼包标识)、code(礼包标识)、activityType(活动code)，activityType必须传，另两个应该传一个即可，具体看后端
     * @param modulePayExt 看具体需求
     * @param doneCB 充值完成回调，注意这里没办法确定是否充值成功
     * @returns 无
     */
    public purchase(goodInfo: any, type?: number, code = "", ext = "", modulePayExt?: any, doneCB?: Function): void {
        console.log("purchase", goodInfo.id, goodInfo.product_id);

        RechargeModule.Ins.purchaseInfo = undefined

        if (SDKMgr.Ins.getPerformConfig(PerformType.Coupon, 0) && goodInfo.module_id != 1012) {
            let itemcode = undefined;
            let costNum = 1;
            let id = parseInt(goodInfo.id);
            let allItemCfgs = ItemLO.store;
            for (let i = 0; i < allItemCfgs.length; ++i) {
                let item = allItemCfgs.getValueByIndex(i);
                if (item.type == EPropType_Prop_Enum.EPropTypeRecharge) {
                    let effect: number[] = JSON.parse(item.effect);
                    if (effect.indexOf(id) >= 0) {
                        let code = item.id;
                        if (EntityDataLoader.Ins.checkEnough([[EEntityType_Common_Enum.EEntityTypeItem, code, costNum]], false)) {
                            itemcode = code;
                            break;
                        }
                    }
                }
            }

            if (!itemcode) {
                // 新代金券，优先级在 EPropType_Prop_Enum.EPropTypeRecharge 之后
                let allRechargeGoldItems = BagModule.Ins.getItemByType(EPropType_Prop_Enum.EPropTypeRechargeGold);
                let price = goodInfo.price;
                // 这里应该只有一个道具的
                for (let i = 0; i < allRechargeGoldItems.length; ++i) {
                    let item = allRechargeGoldItems.get(i);
                    if (item.hasNum >= price) {
                        itemcode = item.code;
                        costNum = +price;
                        break;
                    }
                }
            }

            if (modulePayExt && modulePayExt.activityType && !modulePayExt.productName) {
                console.warn("活动充值未提供productName, code:", modulePayExt.activityType)
            }
            //这个活动不允许使用代金券
            // if (modulePayExt && modulePayExt.activityType == EActivityType.MidAutumn2020Recharge1) {
            //     itemcode = undefined
            // }


            if (itemcode) {
                let param: ICommonTipsDialogData = {
                    costTips: "进行兑换?",
                    cost: [[EEntityType_Common_Enum.EEntityTypeItem, itemcode, costNum]],
                    clickCB: (ret) => {
                        if (ret.type === 1) {
                            BagProxy.Ins.UsePropRequest({ code: itemcode, num: costNum, id: id, ext: ext }, [() => {
                                doneCB && doneCB();
                            }]);
                        }
                    }
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
                return;
            }
        }

        if (SDKMgr.Ins.getPerformConfig(PerformType.BlockRecharge, 0)) {
            PopMgr.Ins.show(i18n("暂未开启"));
            return;
        }

        if (this.isOpenWelfareMallQQ()) {
            UIMgr.Ins.open(WelfareMall, UILayerType.View)
            return
        }


        if (this._lastGetOrderTime) {
            let dt = TimerManager.Ins.getServerTime() - this._lastGetOrderTime
            if (dt < 2) {
                PopMgr.Ins.show(i18n`支付中，请稍后再试`)
                return
            }
        }
        this._lastGetOrderTime = TimerManager.Ins.getServerTime()


        if (RechargeModule.Ins.purchaseInfo) {
            MsgUtils.Ins.addMidMsg(i18n("有未完成的支付，请等待结果"));
        } else {
            let purchaseInfo = new PurchaseVO();
            purchaseInfo.count = 1;
            purchaseInfo.itemId = goodInfo.id;
            //QQ小游戏会使用到这个字段 且需求的值是goodInfo.product_id
            purchaseInfo.itemSDKId = goodInfo.product_id;
            purchaseInfo.itemName = goodInfo.product_name;
            purchaseInfo.itemPrice = goodInfo.price;
            purchaseInfo.gold = goodInfo.diamond;
            purchaseInfo.goldEx = 0;
            purchaseInfo.price_currency_code = goodInfo.price_currency_code || "";
            purchaseInfo.action = goodInfo.action || "buy";
            purchaseInfo.orderID = "";
            purchaseInfo.isMonthCard = goodInfo.isMonthCard ? goodInfo.isMonthCard : false;
            purchaseInfo.playerName = PlayerModule.Ins.playerInfo.name || "";
            purchaseInfo.playerId = PlayerModule.Ins.playerInfo.playerId || 0;
            purchaseInfo.serverId = AgentMgr.Ins.selectServer.s_id.toString();
            purchaseInfo.serverName = AgentMgr.Ins.selectServer.list_name || "";
            purchaseInfo.type = type == undefined ? 0 : type;
            purchaseInfo.userID = AgentMgr.Ins.account;
            purchaseInfo.code = code;
            purchaseInfo.modulePayExt = modulePayExt || {};
            purchaseInfo.purchaseCB = doneCB
            RechargeModule.Ins.purchaseInfo = purchaseInfo;

            //获取订单
            this.getOrder();
        }
    }


    private getOrder() {

        let purchaseInfo = RechargeModule.Ins.purchaseInfo;
        if (!purchaseInfo) return;

        let playerInfo = PlayerModule.Ins.playerInfo;
        let playerVip = PlayerModule.Ins.playerVip;

        let argsDic = new Dictionary<string, string>();

        let action = SDKMgr.Ins.getPerformConfig(PerformType.CustomPayAction, "getOrder")


        if (SDKMgr.Ins.getPerformConfig(PerformType.IosUrlRecharge, false)) {
            action = "get_order_gp"
        }
        argsDic.add("action", action);
        argsDic.add("device_id", "");
        argsDic.add("flag", "custom");

        if (AgentMgr.Ins.app_id != "") {
            argsDic.add(AgentMgr.app_id, AgentMgr.Ins.app_id);
            argsDic.add(AgentMgr.cch_id, AgentMgr.Ins.cch_id);
            argsDic.add(AgentMgr.package_id, AgentMgr.Ins.package_id);
            argsDic.add(AgentMgr.tokenKey, AgentMgr.Ins.sdkToken);
        }

        argsDic.add("gold", purchaseInfo.gold.toString());
        argsDic.add("goldEx", purchaseInfo.goldEx.toString());
        argsDic.add("level", (playerInfo.level || 0).toString());
        argsDic.add("money", purchaseInfo.itemPrice.toString());
        argsDic.add("name", purchaseInfo.playerName);
        argsDic.add("os_code", SDKMgr.Ins.sdk.getOsCode().toString());
        argsDic.add("platform", AgentMgr.Ins.platform);
        argsDic.add("player_id", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
        argsDic.add("product_id", purchaseInfo.itemId);
        argsDic.add("month_card", purchaseInfo.isMonthCard.toString());
        argsDic.add("purchase_type", purchaseInfo.type.toString());
        argsDic.add("regist_dt", (playerInfo.createDt || 0).toString());
        argsDic.add("server_id", AgentMgr.Ins.selectServer.s_id.toString());
        argsDic.add("server_name", purchaseInfo.serverName);
        argsDic.add("sub_platform", AgentMgr.Ins.subPlatform);
        argsDic.add("udid", AgentMgr.Ins.account);
        argsDic.add("user_id", purchaseInfo.userID);
        argsDic.add("code", purchaseInfo.code);
        argsDic.add("itemSDKId", purchaseInfo.itemSDKId);
        argsDic.add("itemName", purchaseInfo.itemName);
        argsDic.add("modulePayExt", encodeURIComponent(JSON.stringify(purchaseInfo.modulePayExt)));

        if (SDKMgr.Ins.getOrderExt)
            argsDic.add("ext", JSON.stringify(SDKMgr.Ins.getOrderExt));
        argsDic.add("session_key", AgentMgr.Ins.session_key);

        GameHttp.get(HostType.Recharge, argsDic, this._getOrderCallback.bind(this));

    }

    private _getOrderCallback(err: Error, str: string) {
        let data = JSON.parse(str);
        if (data && data.status == "ok") {

            let purchaseInfo = RechargeModule.Ins.purchaseInfo;
            if (purchaseInfo) {
                purchaseInfo.orderID = data.data.order_id;
                purchaseInfo.orderDt = data.data.order_time;
                purchaseInfo.sdkExt = data.data.ext;
                purchaseInfo.prepare_id = data.data.prepare_id;

                // // chl 部分渠道需要自己控制订单入口，然后用拿到的值才能去拉起支付
                // if (Utils.agentConfig.needGetOrderBySDK) {
                //     Utils.SDKMgr.cmd({
                //         type: "SetOrderBySDK",
                //         params: data.data,
                //     })
                // }

                if (SDKMgr.Ins.getPerformConfig(PerformType.IosUrlRecharge, false)) {
                    let params = {
                        url: data.data.url,
                        name: purchaseInfo.itemName,
                        price: purchaseInfo.itemPrice,
                    }
                    UIMgr.Ins.open(QQIOSRechargePanel, UILayerType.View, params)
                    RechargeModule.Ins.purchaseInfo = undefined;
                }
                //头条不需要二次确认了
                //  else if (SDKMgr.Ins.getPerformConfig(PerformType.TtRecharge, false)) {
                //     UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                //         commonTips: i18n`确定购买${purchaseInfo.itemName}?`,
                //         clickBtnClose: true,
                //         clickCB: (ret) => {
                //             if (ret.type === 1) {
                //                 RechargeMgr.Ins.buy();
                //             } else {
                //                 RechargeModule.Ins.purchaseInfo = undefined;
                //                 MsgUtils.Ins.addMidMsg(i18n("取消购买"));
                //             }
                //         }
                //     });
                // }
                else {
                    this.buy();
                }
            }
        } else {
            MsgUtils.Ins.addMidMsg(i18n("获取订单失败"));
            RechargeModule.Ins.purchaseInfo = undefined;
        }
    }

    public buy() {
        // 上报
        SDKMgr.Ins.nodeRecord(ReportType.Pay);
        if (AgentConfig.Ins.useThirdSystem) {
            if (SDKMgr.Ins.getPerformConfig(PerformType.RechargeThirdOpen, false)) {
                UIMgr.Ins.open(ThirdRechargePanel, UILayerType.View)
                return
            }
            this.sdkPurchase()
        } else {
            // 审核服独立入口
            if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false) && window.jsb && !DeviceUtils.Ins.IsXyx) {
                let purchaseInfo = RechargeModule.Ins.purchaseInfo;
                if (!purchaseInfo) return;
                SDKMgr.Ins.sdk.purchaseSS(purchaseInfo.itemSDKId);
            } else {
                this.testBuy()
            }
        }
    }

    public testBuy() {
        let purchaseInfo = RechargeModule.Ins.purchaseInfo;
        if (!purchaseInfo) return;

        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "test_pay");
        argsDic.add("order_id", purchaseInfo.orderID);
        argsDic.add("product_id", purchaseInfo.itemId);
        argsDic.add("playerID", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
        argsDic.add("server_id", purchaseInfo.serverId.toString());
        argsDic.add("money", purchaseInfo.itemPrice.toString());
        argsDic.add("os_code", SDKMgr.Ins.sdk.getOsCode().toString());
        argsDic.add("platform", AgentMgr.Ins.platform);
        argsDic.add("code", purchaseInfo.code.toString());
        argsDic.add(AgentMgr.ptIdKey, AgentConfig.Ins.PtId);
        argsDic.add(AgentMgr.signKey, GameHttp.calSign(argsDic, GameHttpMethodType.Get));

        HttpMgr.Ins.get(AgentConfig.Ins.getHost(HostType.Recharge), this._testBuyCallBack.bind(this), argsDic);
    }

    private _testBuyCallBack(err: Error, str: string) {
        let data = JSON.parse(str);
        if (data && data.msg == "success") {
            this.buyFinish({ res: 0 });
        } else {
            this.buyFinish({ res: 1 });
        }
    }

    private buyFinish(params) {
        let purchaseInfo = RechargeModule.Ins.purchaseInfo;
        if (purchaseInfo && purchaseInfo.purchaseCB) {
            purchaseInfo.purchaseCB()
        }

        if (params.res == 0) {
            // Utils.MsgUtils.addMidMsg("充值成功，请等待充值结果");
            // 上报充值成功
            SDKMgr.Ins.nodeRecord(ReportType.PaySuccess, RechargeModule.Ins.purchaseInfo);
            if (PlayerModule.Ins.playerVip.rechargeInfo.count == 1) {
                // 屏蔽首冲事件
                // SDKMgr.Ins.nodeRecord(ReportType.FirstRecharge);
            }
        } else {
            MsgUtils.Ins.addMidMsg(i18n("充值失败"));
        }
        RechargeModule.Ins.purchaseInfo = undefined;
    }


    public getVipLevelGift(vipLevel, doneCB?) {
        let playerInfo = PlayerModule.Ins.playerInfo;
        let vipConfig = VipUpgradeLO.get(vipLevel);
        let diamondCost = vipConfig.costs
        if (!diamondCost.checkEnough(false)) {
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                commonTips: i18n`很遗憾，您的勾玉不足，兑换失败`,
                cb: false,
                btnLabel: { cancel: i18n("取消"), sure: i18n("前往充值") },
                clickCB: (ret) => {
                    if (ret.type === 0) {

                    } else if (ret.type === 1) {
                        // let activityProxy = <ActivityPy>AppFacade.getInstance().retrieveProxy(ActivityPy.N);
                        // let data = activityProxy.allActivityData[EActivityType.FirstRecharge1]
                        // let playerProxy = <PlayerPy>AppFacade.getInstance().retrieveProxy(PlayerPy.N);
                        // let vipInfo = playerProxy.playerInfoVO.playerVip;
                        // let rechargeProxy = <RechargePy>AppFacade.getInstance().retrieveProxy(RechargePy.N);
                        // let goodlist = rechargeProxy.goodList;
                        // if (data && vipInfo.rechargeInfo.count <= 0 && goodlist.length > 0) {
                        //     //game.AppFacade.getInstance().sendNotification(CN.RECHARGE_OPEN);
                        //     MainJumpConfig.jumpTo(MODULE.VIP)
                        // }
                    }
                }
            })
            return;
        }

        let req = new GetVipLevelGift_PlayerInfo_C2S();
        req.vipLevel = vipLevel;
        PlayerInfoProxy.Ins.GetVipLevelGiftRequest(req, [this._getVipLevelGiftCallback.bind(this)])
    }

    private _getVipLevelGiftCallback() {
        // this.log("GetVipLevelGiftR", data);
        // // 有角色
        // let backpackProxy = <BackpackPy>(game.AppFacade.getInstance().retrieveProxy(BackpackPy.N));
        // // backpackProxy.handleClientReward(data.clientReward, 2);
        // backpackProxy.handleClientReward(data.clientReward)
        // let playerProxy = <PlayerPy>(game.AppFacade.getInstance().retrieveProxy(PlayerPy.N));
        // playerProxy.playerInfoVO.playerVip.update(data.playerVip);
        // game.AppFacade.getInstance().updateView(RechargeMediator.N, RechargeMediator.SV.MAIN, { isJump: true });
        // doneCB && doneCB()
    }

    // public recoverSubScription() {
    //     Utils.Http.toGet({
    //         action: "subscribeApi",
    //         username : this.loginProxy.userVO.uuid,
    //         player_id :this.playerProxy.playerInfoVO.playerId,
    //         server_id :this.loginProxy.serverSelect.s_id,

    //         platform: Utils.agentConfig.AgentCode,
    //     }).then((data: any) => {
    //         console.log("订阅恢复", data);
    //         switch(data.code){
    //             case 0:
    //             {
    //                 Utils.MsgUtils.addMidMsg(i18n("订阅恢复成功"));
    //                 break
    //             }case 2:{
    //                 Utils.MsgUtils.addMidMsg(i18n("订阅已过期"));
    //                 break
    //             }default:{
    //                 Utils.MsgUtils.addMidMsg(i18n("订阅恢复异常"));
    //                 break
    //             }
    //         }
    //     }).catch((data: any) => {
    //         Utils.MsgUtils.addMidMsg(i18n("订阅恢复异常"));
    //     });
    // }

    private sdkPayCallback(target, args: any) {
        let jsonData = args[0];
        if (jsonData && jsonData.payResult && jsonData.payResult < 0) {
            PopMgr.Ins.addMidMsg(i18n('兑换失败'));
        } else {
            PopMgr.Ins.addMidMsg(i18n('兑换成功，请稍后查收邮件'));
        }
    }

    // public registerReward(){
    //     this.log("registerReward");
    //     Utils.SDKMgr.registerReward({})
    // }
    public sdkPurchase() {
        console.log("sdkPurchase");
        let time = Date.now()
        let purchaseInfo = RechargeModule.Ins.purchaseInfo;

        let uuid = AgentMgr.Ins.account;

        // let strMd5 = `${purchaseInfo.orderID}${purchaseInfo.itemPrice}${time}${uuid}${AgentConfig.SERVER_KEY}`;
        // this.log("strMd5", strMd5);

        let ext = {
            player_id: PlayerModule.Ins.playerInfo.playerId,
            player_level: PlayerModule.Ins.playerInfo.level,
            area: purchaseInfo.serverId,
            areaName: purchaseInfo.serverName,
            item_id: purchaseInfo.itemId,
            platform: AgentMgr.Ins.platform,
            uuid: uuid
        }

        // let sign: string = new flamd5().hex_md5(strMd5);
        let params = {
            serialNumber: purchaseInfo.orderID,
            itemId: purchaseInfo.itemId,
            itemSDKId: purchaseInfo.itemSDKId,
            goodsName: purchaseInfo.itemName,
            game_uin: uuid,
            ext: encodeURI(JSON.stringify(ext)),
            prepare_id: purchaseInfo.prepare_id,
            time: time,
            price_currency_code: purchaseInfo.price_currency_code || "USD",
            money: purchaseInfo.itemPrice,
            name: PlayerModule.Ins.playerInfo.name,
            playerId: PlayerModule.Ins.playerInfo.playerId,
            level: PlayerModule.Ins.playerInfo.level,
            code: purchaseInfo.code,
            sdkExt: purchaseInfo.sdkExt,
        }

        // if(purchaseInfo.type == 3){
        //     //订阅类
        //     Utils.SDKMgr.goPaySubs(purchaseInfo.action, params)
        // }else{

        let jsonStr = JSON.stringify({
            method: 'goPurchase',
            itemId: params.itemId,
            itemSDKId: params.itemSDKId,
            itemPrice: params.money,
            // itemPrice: 0.01,
            localPrice: params.money,
            count: 1,
            orderId: params.serialNumber,
            itemOriginPrice: params.money,
            price_currency_code: params.price_currency_code,
            itemName: params.goodsName,
            itemDesc: params.goodsName,
            prepare_id: params.prepare_id,
            reserved: params.ext,
            playerId: params.playerId,
            name: params.name,
            serverId: AgentMgr.Ins.selectServer.s_id,
            serverName: AgentMgr.Ins.selectServer.s_name,
            rate: 10,
            uuid: params.game_uin,
            level: params.level,
            sdkExt: params.sdkExt,
            vipLevel: PlayerModule.Ins.playerVip.vipLevel,
            coinName: "",
        })

        SDKMgr.Ins.sdk.purchase(jsonStr);

    }


    public getRPayOrderAndPay() {
        let playerInfo = PlayerModule.Ins.playerInfo;

        let argsDic = new Dictionary<string, string>();

        argsDic.add("action", "get_order_activity");
        argsDic.add("device_id", "");
        argsDic.add("flag", "custom");

        if (AgentMgr.Ins.app_id != "") {
            argsDic.add(AgentMgr.app_id, AgentMgr.Ins.app_id);
            argsDic.add(AgentMgr.cch_id, AgentMgr.Ins.cch_id);
            argsDic.add(AgentMgr.package_id, AgentMgr.Ins.package_id);
            argsDic.add(AgentMgr.tokenKey, AgentMgr.Ins.sdkToken);
        }

        argsDic.add("level", (playerInfo.level || 0).toString());
        argsDic.add("os_code", SDKMgr.Ins.sdk.getOsCode().toString());
        argsDic.add("platform", AgentMgr.Ins.platform);
        argsDic.add("player_id", PlayerModule.Ins.playerInfo.playerId?.toString() || "");
        argsDic.add("regist_dt", (playerInfo.createDt || 0).toString());
        argsDic.add("server_id", AgentMgr.Ins.selectServer.s_id.toString());
        argsDic.add("sub_platform", AgentMgr.Ins.subPlatform);
        argsDic.add("udid", AgentMgr.Ins.account);
        argsDic.add("user_id", AgentMgr.Ins.account);
        argsDic.add("name", PlayerModule.Ins.playerInfo.name);

        argsDic.add("session_key", AgentMgr.Ins.session_key);

        GameHttp.get(HostType.Recharge, argsDic, this._getRPayOrderCallback.bind(this));
    }


    private _getRPayOrderCallback(err: Error, str: string) {
        if (!SDKMgr.Ins.getPerformConfig(PerformType.RPay, false)) {
            return
        }
        let data = JSON.parse(str);
        if (data && data.code == 200) {
            SDKMgr.Ins.sdk.cmd({
                type: CmdType.RPay,
                data: {
                    orderID: data.data.orderId,

                    server_id: AgentMgr.Ins.selectServer.s_id.toString(),
                    server_name: AgentMgr.Ins.selectServer.s_name,
                    role_id: PlayerModule.Ins.playerInfo.playerId?.toString() || "",
                    role_name: PlayerModule.Ins.playerInfo.name || "",
                    role_level: PlayerModule.Ins.playerInfo.level || 0,

                }
            })
        } else {
            MsgUtils.Ins.addMidMsg(i18n("获取订单失败"));
        }
    }

    public isOpenWelfareMallQQ(): boolean {

        let osCode = SDKMgr.Ins.sdk.getOsCode()
        if (osCode == os2Id[cc.sys.OS_ANDROID]) {
            let info = SDKMgr.Ins.getPerformConfig(PerformType.WelfareMall, "")
            if (info != "") {
                let limitLv = info[0] ?? 1000;
                let limitNum = info[1] ?? 3000;
                let playerLv = PlayerModule.Ins.playerInfo.level;
                if (playerLv >= limitLv) {
                    let num = PlayerModule.Ins.playerVip.rechargeInfo.totalMoney;
                    if (num >= limitNum) {
                        return true;
                    }
                }
            }
        }

        return false;
    }

    private _onBuyDone(source: RechargeModule, args: any[]) {
        let orderId = args && args[0] || ""
        if (RechargeModule.Ins.purchaseInfo && orderId && orderId == RechargeModule.Ins.purchaseInfo.orderID) {
            this.buyFinish({ res: 0 });
        }
    }

}