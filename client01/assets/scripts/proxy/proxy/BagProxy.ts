// 此代码自动生成,只允许修改处理方法. @version:24;
import { List } from "../../extension/basecore/List";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { BagModule } from "../../module/bag/BagModule";
import { BagModuleEventType } from "../../module/bag/types/BagModuleEventType";
import { IEntityData } from "../../module/common/entites/base/IEntityData";
import { EntityDataLoader } from "../../module/common/entites/EntityDataLoader";
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { ICrystalUseParams } from "../../module/crystal_tower/types/CrystalTowerType";
import { NoticeMgr } from "../../module/notice/NoticeMgr";
import { NoticeOrder } from "../../module/notice/NoticeOrder";
import { WalletModule } from "../../module/wallet/WalletModule";
import { BagDefine } from "../define/BagDefine";
import { BagFullInfoP_Bag_S2C, CompoundR_Bag_S2C, Compound_Bag_C2S, ExpandEquipBagR_Bag_S2C, ExpandEquipBag_Bag_C2S, GetPlayerEquipR_Bag_S2C, GetPlayerEquip_Bag_C2S, GetPlayerItemR_Bag_S2C, GetPlayerItem_Bag_C2S, GetRechargeBoxInfoR_Bag_S2C, GetRechargeBoxInfo_Bag_C2S, GetTimeItemListR_Bag_S2C, GetTimeItemList_Bag_C2S, ItemLevelInfo_Bag_S2C, Item_Bag_S2C, ModifyBagP_Bag_S2C, SellPropR_Bag_S2C, SellProp_Bag_C2S, SyncItemMoneyP_Bag_S2C, UsePropBySortR_Bag_S2C, UsePropBySort_Bag_C2S, UsePropR_Bag_S2C, UseProp_Bag_C2S, UseRechargeBoxR_Bag_S2C, UseRechargeBox_Bag_C2S } from "../proto/BagProto";
import { SReward_GameDef_S2C } from "../proto/GameDefProto";


export class BagProxy {
	private static m_Ins:BagProxy;
	public static get Ins():BagProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new BagProxy();
		}
		return this.m_Ins;
	}

	private _m:number = 3;
	private _s:SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "BagProxy");
		this._s.register(this._m, 1, "Item", Item_Bag_S2C, BagDefine.Item_Bag_S2C_Def);
		this._s.register(this._m, 2, "GetPlayerItem", GetPlayerItem_Bag_C2S, null);
		this._s.register(this._m, 3, "GetPlayerItemR", GetPlayerItemR_Bag_S2C, BagDefine.GetPlayerItemR_Bag_S2C_Def, this.GetPlayerItemRResponse.bind(this));
		this._s.register(this._m, 4, "GetPlayerEquip", GetPlayerEquip_Bag_C2S, null);
		this._s.register(this._m, 5, "GetPlayerEquipR", GetPlayerEquipR_Bag_S2C, BagDefine.GetPlayerEquipR_Bag_S2C_Def, this.GetPlayerEquipRResponse.bind(this));
		this._s.register(this._m, 6, "ExpandEquipBag", ExpandEquipBag_Bag_C2S, null);
		this._s.register(this._m, 7, "ExpandEquipBagR", ExpandEquipBagR_Bag_S2C, BagDefine.ExpandEquipBagR_Bag_S2C_Def, this.ExpandEquipBagRResponse.bind(this));
		this._s.register(this._m, 8, "UseProp", UseProp_Bag_C2S, BagDefine.UseProp_Bag_C2S_Def);
		this._s.register(this._m, 9, "UsePropR", UsePropR_Bag_S2C, BagDefine.UsePropR_Bag_S2C_Def, this.UsePropRResponse.bind(this));
		this._s.register(this._m, 10, "Compound", Compound_Bag_C2S, BagDefine.Compound_Bag_C2S_Def);
		this._s.register(this._m, 11, "CompoundR", CompoundR_Bag_S2C, BagDefine.CompoundR_Bag_S2C_Def, this.CompoundRResponse.bind(this));
		this._s.register(this._m, 12, "SellProp", SellProp_Bag_C2S, BagDefine.SellProp_Bag_C2S_Def);
		this._s.register(this._m, 13, "SellPropR", SellPropR_Bag_S2C, BagDefine.SellPropR_Bag_S2C_Def, this.SellPropRResponse.bind(this));
		this._s.register(this._m, 14, "ItemLevelInfo", ItemLevelInfo_Bag_S2C, BagDefine.ItemLevelInfo_Bag_S2C_Def);
		this._s.register(this._m, 15, "GetRechargeBoxInfo", GetRechargeBoxInfo_Bag_C2S, null);
		this._s.register(this._m, 16, "GetRechargeBoxInfoR", GetRechargeBoxInfoR_Bag_S2C, BagDefine.GetRechargeBoxInfoR_Bag_S2C_Def, this.GetRechargeBoxInfoRResponse.bind(this));
		this._s.register(this._m, 17, "ModifyBagP", ModifyBagP_Bag_S2C, BagDefine.ModifyBagP_Bag_S2C_Def, this.ModifyBagPPush.bind(this));
		this._s.register(this._m, 18, "UseRechargeBox", UseRechargeBox_Bag_C2S, BagDefine.UseRechargeBox_Bag_C2S_Def);
		this._s.register(this._m, 19, "UseRechargeBoxR", UseRechargeBoxR_Bag_S2C, BagDefine.UseRechargeBoxR_Bag_S2C_Def, this.UseRechargeBoxRResponse.bind(this));
		this._s.register(this._m, 20, "GetTimeItemList", GetTimeItemList_Bag_C2S, null);
		this._s.register(this._m, 21, "GetTimeItemListR", GetTimeItemListR_Bag_S2C, BagDefine.GetTimeItemListR_Bag_S2C_Def, this.GetTimeItemListRResponse.bind(this));
		this._s.register(this._m, 22, "BagFullInfoP", BagFullInfoP_Bag_S2C, BagDefine.BagFullInfoP_Bag_S2C_Def, this.BagFullInfoPPush.bind(this));
		this._s.register(this._m, 23, "UsePropBySort", UsePropBySort_Bag_C2S, BagDefine.UsePropBySort_Bag_C2S_Def);
		this._s.register(this._m, 24, "UsePropBySortR", UsePropBySortR_Bag_S2C, BagDefine.UsePropBySortR_Bag_S2C_Def, this.UsePropBySortRResponse.bind(this), false, true);
		this._s.register(this._m, 25, "SyncItemMoneyP", SyncItemMoneyP_Bag_S2C, BagDefine.SyncItemMoneyP_Bag_S2C_Def, this.SyncItemMoneyPPush.bind(this));
	}
	//获取玩家所有道具
	public GetPlayerItemRequest(args?:any[]) {
		this._s.send(this._m, 2, null, args);
	}

	//获取所有装备
	public GetPlayerEquipRequest(args?:any[]) {
		this._s.send(this._m, 4, null, args);
	}

	//拓展装备背包
	public ExpandEquipBagRequest(args?:any[]) {
		this._s.send(this._m, 6, null, args);
	}

	//使用道具
	public UsePropRequest(c2s:UseProp_Bag_C2S, args?:any[]) {
		this._s.send(this._m, 8, c2s, args);
	}

	//合成道具
	public CompoundRequest(c2s:Compound_Bag_C2S, args?:any[]) {
		this._s.send(this._m, 10, c2s, args);
	}

	// 道具出售
	public SellPropRequest(c2s:SellProp_Bag_C2S, args?:any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	public GetRechargeBoxInfoRequest(args?:any[]) {
		this._s.send(this._m, 15, null, args);
	}

	public UseRechargeBoxRequest(c2s:UseRechargeBox_Bag_C2S, args?:any[]) {
		this._s.send(this._m, 18, c2s, args);
	}

	// 获取限时道具
	public GetTimeItemListRequest(args?:any[]) {
		this._s.send(this._m, 20, null, args);
	}

	//使用道具（带使用顺序）
	public UsePropBySortRequest(c2s:UsePropBySort_Bag_C2S, args?:any[]) {
		this._s.send(this._m, 23, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 同步部分财产
	private SyncItemMoneyPPush(s2c:SyncItemMoneyP_Bag_S2C, args:any[]) {
		WalletModule.Ins.updateForm(s2c.playerMoney);

		s2c.items?.forEach((item: Item_Bag_S2C) => {
			BagModule.Ins.updateItem(item);
		});
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerItemRResponse(s2c:GetPlayerItemR_Bag_S2C, args:any[], cmd:number = 3) {

		if (s2c.items) {
			BagModule.Ins.updateItemInfo(s2c.items);
		}
		NoticeMgr.Ins.orderDone(NoticeOrder.BagData);
		BagModule.Ins.initDataComplete = true;
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetPlayerEquipRResponse(s2c:GetPlayerEquipR_Bag_S2C, args:any[], cmd:number = 5) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ExpandEquipBagRResponse(s2c:ExpandEquipBagR_Bag_S2C, args:any[], cmd:number = 7) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UsePropRResponse(s2c:UsePropR_Bag_S2C, args:any[], cmd:number = 9) {


		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
		BagModule.Ins.dispatchEvent(BagModuleEventType.UseBagItem);
		if (args[0] instanceof Function) args[0]();
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private CompoundRResponse(s2c:CompoundR_Bag_S2C, args:any[], cmd:number = 11) {

		// 第0个参数可传递blockShowReward字段，用于确定是否阻止显示获得奖励页面
		let blockShowReward = args[0]?.blockShowReward ?? false;
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, !blockShowReward);
		BagModule.Ins.dispatchEvent(BagModuleEventType.CompoundBagItem, s2c);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private SellPropRResponse(s2c:SellPropR_Bag_S2C, args:any[], cmd:number = 13) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetRechargeBoxInfoRResponse(s2c:GetRechargeBoxInfoR_Bag_S2C, args:any[], cmd:number = 16) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private ModifyBagPPush(s2c:ModifyBagP_Bag_S2C, args:any[]) {}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UseRechargeBoxRResponse(s2c:UseRechargeBoxR_Bag_S2C, args:any[], cmd:number = 19) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTimeItemListRResponse(s2c:GetTimeItemListR_Bag_S2C, args:any[], cmd:number = 21) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 背包满错误码下推
	private BagFullInfoPPush(s2c:BagFullInfoP_Bag_S2C, args:any[]) {} /* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private UsePropBySortRResponse(s2c:UsePropBySortR_Bag_S2C, args:any[], cmd:number = 24) {
		if (s2c.err > 0) {
			if (s2c.err == 10006) {
				// TODD 临时处理道具不足bug
				this.GetPlayerItemRequest([]);
			}
			this._s.showError(this._m, cmd, s2c.err);
			return;
		}

		// 先处理消耗
		EntityDataParser.Ins.handleClientRewardAndCost(null, s2c.clientCost, false);

		let extPramas: ICrystalUseParams = args[0];
		if (extPramas?.isUseCrystal) {
			// 魂火道具先处理背包
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, false);

			let callback = extPramas.rewardCallback;
			if (callback != null) {
				let entityData: List<IEntityData> = new List<IEntityData>();
				s2c.rewardShow.forEach((info: SReward_GameDef_S2C) => {
					entityData.push({
						type: info.type,
						code: info.code,
						num: info.num,
					});
				});
				let rewardList = EntityDataLoader.Ins.getRewardList(entityData);
				callback(rewardList, extPramas.useCount, extPramas.useItemCode);
			} else {
			}
		} else {
			// 其他道具
			EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, null, true);
		}

		BagModule.Ins.dispatchEvent(BagModuleEventType.UseBagItem);
	}
}