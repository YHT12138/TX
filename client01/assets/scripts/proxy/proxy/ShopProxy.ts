// 此代码自动生成,只允许修改处理方法. @version:24;
import { ShopRefreshP_Shop_S2C, ShopType_Shop_Enum, RefreshGoodsR_Shop_S2C, RefreshGoods_Shop_C2S, BuyGoodsR_Shop_S2C, BuyGoods_Shop_C2S, GetShopInfoR_Shop_S2C, GetShopInfo_Shop_C2S, SShopInfo_Shop_S2C, SBuyRecord_Shop_S2C, BuyInfo_Shop_S2C, BuyGoodsBatch_Shop_C2S, BuyGoodsBatchR_Shop_S2C, SetAutoBuyGoods_Shop_C2S, SetAutoBuyGoodsR_Shop_S2C, SetAutoSwitch_Shop_C2S, SetAutoSwitchR_Shop_S2C, AutoBuyInfo_Shop_S2C, RefreshGoodsByAD_Shop_C2S, RefreshGoodsByADR_Shop_S2C } from "../proto/ShopProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { ShopModule } from "../../module/shop/ShopModule";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { ShopBuyNumView } from "../../module/shop/ShopBuyNumView";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { MODULE_Common_Enum } from "../proto/CommonProto";
import { ShopDefine } from "../define/ShopDefine";
import { ShopModuleEventType } from "../../module/shop/types/ShopModuleEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ICommonRewardData } from "../../module/common/entites/view/ICommonRewardData";
import { MsgUtils } from "../../core/utils/MsgUtils";


export class ShopProxy {
	private static m_Ins:ShopProxy;
	public static get Ins():ShopProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new ShopProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 20;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "ShopProxy");
		this._s.register(this._m, 1, "SBuyRecord", SBuyRecord_Shop_S2C, ShopDefine.SBuyRecord_Shop_S2C_Def);
		this._s.register(this._m, 2, "SShopInfo", SShopInfo_Shop_S2C, ShopDefine.SShopInfo_Shop_S2C_Def);
		this._s.register(this._m, 3, "GetShopInfo", GetShopInfo_Shop_C2S, ShopDefine.GetShopInfo_Shop_C2S_Def);
		this._s.register(this._m, 4, "GetShopInfoR", GetShopInfoR_Shop_S2C, ShopDefine.GetShopInfoR_Shop_S2C_Def, this.GetShopInfoRResponse.bind(this));
		this._s.register(this._m, 5, "BuyGoods", BuyGoods_Shop_C2S, ShopDefine.BuyGoods_Shop_C2S_Def);
		this._s.register(this._m, 6, "BuyGoodsR", BuyGoodsR_Shop_S2C, ShopDefine.BuyGoodsR_Shop_S2C_Def, this.BuyGoodsRResponse.bind(this));
		this._s.register(this._m, 7, "RefreshGoods", RefreshGoods_Shop_C2S, ShopDefine.RefreshGoods_Shop_C2S_Def);
		this._s.register(this._m, 8, "RefreshGoodsR", RefreshGoodsR_Shop_S2C, ShopDefine.RefreshGoodsR_Shop_S2C_Def, this.RefreshGoodsRResponse.bind(this));
		this._s.register(this._m, 9, "ShopRefreshP", ShopRefreshP_Shop_S2C, ShopDefine.ShopRefreshP_Shop_S2C_Def, this.ShopRefreshPPush.bind(this));
		this._s.register(this._m, 10, "BuyInfo", BuyInfo_Shop_S2C, ShopDefine.BuyInfo_Shop_S2C_Def);
		this._s.register(this._m, 11, "BuyGoodsBatch", BuyGoodsBatch_Shop_C2S, ShopDefine.BuyGoodsBatch_Shop_C2S_Def);
		this._s.register(this._m, 12, "BuyGoodsBatchR", BuyGoodsBatchR_Shop_S2C, ShopDefine.BuyGoodsBatchR_Shop_S2C_Def, this.BuyGoodsBatchRResponse.bind(this));
		this._s.register(this._m, 13, "SetAutoBuyGoods", SetAutoBuyGoods_Shop_C2S, ShopDefine.SetAutoBuyGoods_Shop_C2S_Def);
		this._s.register(this._m, 14, "SetAutoBuyGoodsR", SetAutoBuyGoodsR_Shop_S2C, ShopDefine.SetAutoBuyGoodsR_Shop_S2C_Def, this.SetAutoBuyGoodsRResponse.bind(this));
		this._s.register(this._m, 15, "SetAutoSwitch", SetAutoSwitch_Shop_C2S, ShopDefine.SetAutoSwitch_Shop_C2S_Def);
		this._s.register(this._m, 16, "SetAutoSwitchR", SetAutoSwitchR_Shop_S2C, ShopDefine.SetAutoSwitchR_Shop_S2C_Def, this.SetAutoSwitchRResponse.bind(this));
		this._s.register(this._m, 17, "AutoBuyInfo", AutoBuyInfo_Shop_S2C, ShopDefine.AutoBuyInfo_Shop_S2C_Def);
		this._s.register(this._m, 18, "RefreshGoodsByAD", RefreshGoodsByAD_Shop_C2S, ShopDefine.RefreshGoodsByAD_Shop_C2S_Def);
		this._s.register(this._m, 19, "RefreshGoodsByADR", RefreshGoodsByADR_Shop_S2C, ShopDefine.RefreshGoodsByADR_Shop_S2C_Def, this.RefreshGoodsByADRResponse.bind(this));
	}
	public GetShopInfoRequest(c2s:GetShopInfo_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 3, c2s, args);
	}

	public BuyGoodsRequest(c2s:BuyGoods_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 5, c2s, args);
	}

	// 手动刷新商店		
	public RefreshGoodsRequest(c2s:RefreshGoods_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	public BuyGoodsBatchRequest(c2s:BuyGoodsBatch_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 11, c2s, args);
	}

	public SetAutoBuyGoodsRequest(c2s:SetAutoBuyGoods_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 13, c2s, args);
	}

	public SetAutoSwitchRequest(c2s:SetAutoSwitch_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 15, c2s, args);
	}

	// 看广告刷新商店		
	public RefreshGoodsByADRequest(c2s:RefreshGoodsByAD_Shop_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyGoodsRResponse(s2c:BuyGoodsR_Shop_S2C, args:any[], cmd:number = 6) {

		let c2s = args[0] as BuyGoods_Shop_C2S;
		if(c2s.type==ShopType_Shop_Enum.ShopTypeNihility){
			//小游戏商店，层级修改
				let data:ICommonRewardData={
					specialLayer:UILayerType.Tooltip
				}
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true,true,data);

		}
		else{
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);

		}
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })
		UIMgr.Ins.close(ShopBuyNumView)
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshGoodsRResponse(s2c:RefreshGoodsR_Shop_S2C, args:any[], cmd:number = 8) {

		let c2s = args[0] as RefreshGoods_Shop_C2S;
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })
		EntityDataParser.Ins.handleClientRewardAndCost(undefined, s2c.clientCost, true);
		if (args[1]) {
			args[1]();
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetShopInfoRResponse(s2c:GetShopInfoR_Shop_S2C, args:any[], cmd:number = 4) {

		let c2s = args[0] as GetShopInfo_Shop_C2S;
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })
		if (args[1]) {
			args[1](s2c);
		}
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 商店刷新下推		
	private ShopRefreshPPush(s2c:ShopRefreshP_Shop_S2C, args:any[]) {

		console.log("山高月小选", s2c);
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ShopMystical, false).allow) {
			switch (s2c.type) {
				case ShopType_Shop_Enum.ShopTypeHeroChallenge: {
					let beforeNum
					let proxy = ShopModule.Ins;
					if (proxy.curShopInfo && proxy.curShopInfo.type == ShopType_Shop_Enum.ShopTypeHeroChallenge) {
						beforeNum = proxy.curShopInfo.buyRecords.length
					}
					proxy.getShopInfo(ShopType_Shop_Enum.ShopTypeHeroChallenge, (data) => {
						let curLength = data && data.shopInfo && data.shopInfo.buyRecords.length
						if (curLength && curLength > 0) {		// 避免跨天清空商品的下推也会触发特效
							if (beforeNum == undefined || beforeNum < curLength) {

								// GameMVC.fightPy.addDelayCBAfterFightExit(() => {
								// 	DragonBoneTools.playOnce({
								// 		"effectName": "common_chuxian",
								// 		"parent": GameRootLayer.gameLayer().popMsgLayer,
								// 		"y": Utils.DeviceUtils.curHeight() / 3,
								// 		"scaleX": 1.5,
								// 		"scaleY": 1.5,
								// 	})
								// 	GameMVC.fightPy.queueExceExitCB()
								// }, "HC2ShopRefresh")
							}
						}
					})
					break
				}
			}
		}
	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private BuyGoodsBatchRResponse(s2c:BuyGoodsBatchR_Shop_S2C, args:any[], cmd:number = 12) {
		let c2s = args[0] as BuyGoodsBatch_Shop_C2S;
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetAutoBuyGoodsRResponse(s2c:SetAutoBuyGoodsR_Shop_S2C, args:any[], cmd:number = 14) {
		let c2s = args[0] as SetAutoBuyGoods_Shop_C2S;
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })

	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SetAutoSwitchRResponse(s2c:SetAutoSwitchR_Shop_S2C, args:any[], cmd:number = 16) {
		let c2s = args[0] as SetAutoSwitch_Shop_C2S;
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })


	}	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private RefreshGoodsByADRResponse(s2c:RefreshGoodsByADR_Shop_S2C, args:any[], cmd:number = 19) {
		let c2s = args[0] as RefreshGoodsByAD_Shop_C2S;
		MsgUtils.Ins.addMidMsg(i18n("刷新成功"));
		ShopModule.Ins.updateShopInfo({ info: s2c.shopInfo, type: c2s.type })
	}
}