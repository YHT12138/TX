// 此代码自动生成,只允许修改处理方法. @version:24;
import { EntityDataParser } from "../../module/common/entites/EntityDataParser";
import { UIMgr } from "../../core/manager/UIMgr";
import { GashaponInfo_Gashapon_S2C, GetUserGashaponInfo_Gashapon_C2S, GetUserGashaponInfoR_Gashapon_S2C, MakeGashapon_Gashapon_C2S, MakeGashaponR_Gashapon_S2C, GashaponRecord_Gashapon_S2C, GetGashaponRecord_Gashapon_C2S, GetGashaponRecordR_Gashapon_S2C, ReFreeTimesP_Gashapon_S2C, GetUserGashaponInfos_Gashapon_C2S, GetUserGashaponInfosR_Gashapon_S2C, MakeProgressGashapon_Gashapon_C2S, MakeProgressGashaponR_Gashapon_S2C, GetTimesRewards_Gashapon_C2S, GetTimesRewardsR_Gashapon_S2C } from "../proto/GashaponProto";
import { SocketMgr } from "../../extension/socket/SocketMgr";
import { GashaponModule } from "../../module/gasha/GashaponModule";
import { CommonRankAndRewardPanel } from "../../module/rank/view/CommonRankAndRewardPanel";
import { CommonModule } from "../../module/common/CommonModule";
import { CommonModuleEventType } from "../../module/common/types/CommonModuleEventType";
import { EGashaEventType } from "../../module/gasha/type/EGashaEventType";
import { CommonRewardView } from "../../module/common/entites/view/CommonRewardView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { RewardList } from "../../module/common/entites/base/RewardList";
import { EntityDataLoader } from "../../module/common/entites/EntityDataLoader";
import { ICommonRewardData } from "../../module/common/entites/view/ICommonRewardData";
import { EEntityType_Common_Enum, GashaponType_Common_Enum } from "../proto/CommonProto";
import { GashaponConfig } from "../../module/gasha/type/GashaConfig";
import { GashaponEntryLO } from "../../config/GashaponEntryLO";
import { EPropertyType_Property_Enum } from "../proto/PropertyProto";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { GashaponDefine } from "../define/GashaponDefine";


export class GashaponProxy {
	private static m_Ins: GashaponProxy;
	public static get Ins(): GashaponProxy {
		if (this.m_Ins == null) {
			this.m_Ins = new GashaponProxy();
		}
		return this.m_Ins;
	}

	private _m: number = 9;
	private _s: SocketMgr = SocketMgr.Ins;

	public constructor() {
		this._s.registerModuleName(this._m, "GashaponProxy");
		this._s.register(this._m, 1, "GashaponInfo", GashaponInfo_Gashapon_S2C, GashaponDefine.GashaponInfo_Gashapon_S2C_Def);
		this._s.register(this._m, 2, "GetUserGashaponInfo", GetUserGashaponInfo_Gashapon_C2S, GashaponDefine.GetUserGashaponInfo_Gashapon_C2S_Def);
		this._s.register(this._m, 3, "GetUserGashaponInfoR", GetUserGashaponInfoR_Gashapon_S2C, GashaponDefine.GetUserGashaponInfoR_Gashapon_S2C_Def, this.GetUserGashaponInfoRResponse.bind(this));
		this._s.register(this._m, 4, "MakeGashapon", MakeGashapon_Gashapon_C2S, GashaponDefine.MakeGashapon_Gashapon_C2S_Def);
		this._s.register(this._m, 5, "MakeGashaponR", MakeGashaponR_Gashapon_S2C, GashaponDefine.MakeGashaponR_Gashapon_S2C_Def, this.MakeGashaponRResponse.bind(this), false, true);
		this._s.register(this._m, 6, "GashaponRecord", GashaponRecord_Gashapon_S2C, GashaponDefine.GashaponRecord_Gashapon_S2C_Def);
		this._s.register(this._m, 7, "GetGashaponRecord", GetGashaponRecord_Gashapon_C2S, GashaponDefine.GetGashaponRecord_Gashapon_C2S_Def);
		this._s.register(this._m, 8, "GetGashaponRecordR", GetGashaponRecordR_Gashapon_S2C, GashaponDefine.GetGashaponRecordR_Gashapon_S2C_Def, this.GetGashaponRecordRResponse.bind(this));
		this._s.register(this._m, 9, "ReFreeTimesP", ReFreeTimesP_Gashapon_S2C, GashaponDefine.ReFreeTimesP_Gashapon_S2C_Def, this.ReFreeTimesPPush.bind(this));
		this._s.register(this._m, 10, "GetUserGashaponInfos", GetUserGashaponInfos_Gashapon_C2S, null);
		this._s.register(this._m, 11, "GetUserGashaponInfosR", GetUserGashaponInfosR_Gashapon_S2C, GashaponDefine.GetUserGashaponInfosR_Gashapon_S2C_Def, this.GetUserGashaponInfosRResponse.bind(this));
		this._s.register(this._m, 12, "MakeProgressGashapon", MakeProgressGashapon_Gashapon_C2S, GashaponDefine.MakeProgressGashapon_Gashapon_C2S_Def);
		this._s.register(this._m, 13, "MakeProgressGashaponR", MakeProgressGashaponR_Gashapon_S2C, GashaponDefine.MakeProgressGashaponR_Gashapon_S2C_Def, this.MakeProgressGashaponRResponse.bind(this));
		this._s.register(this._m, 14, "GetTimesRewards", GetTimesRewards_Gashapon_C2S, GashaponDefine.GetTimesRewards_Gashapon_C2S_Def);
		this._s.register(this._m, 15, "GetTimesRewardsR", GetTimesRewardsR_Gashapon_S2C, GashaponDefine.GetTimesRewardsR_Gashapon_S2C_Def, this.GetTimesRewardsRResponse.bind(this));
	}
	//获取用户招募信息		
	public GetUserGashaponInfoRequest(c2s: GetUserGashaponInfo_Gashapon_C2S, args?: any[]) {
		this._s.send(this._m, 2, c2s, args);
	}

	//用户进行招募		
	public MakeGashaponRequest(c2s: MakeGashapon_Gashapon_C2S, args?: any[]) {
		this._s.send(this._m, 4, c2s, args);
	}

	// 获取全服记录		
	public GetGashaponRecordRequest(c2s: GetGashaponRecord_Gashapon_C2S, args?: any[]) {
		this._s.send(this._m, 7, c2s, args);
	}

	//获取用户招募信息		
	public GetUserGashaponInfosRequest(args?: any[]) {
		this._s.send(this._m, 10, null, args);
	}

	// 进度宝箱抽取		
	public MakeProgressGashaponRequest(c2s: MakeProgressGashapon_Gashapon_C2S, args?: any[]) {
		this._s.send(this._m, 12, c2s, args);
	}

	// 次数奖励领取		
	public GetTimesRewardsRequest(c2s: GetTimesRewards_Gashapon_C2S, args?: any[]) {
		this._s.send(this._m, 14, c2s, args);
	}

	//*************************************************************/
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//	以上代码由工具生成，将自动覆盖，禁止在上方区域内写代码 !!!
	//*************************************************************/@EndFlag



	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetUserGashaponInfoRResponse(s2c: GetUserGashaponInfoR_Gashapon_S2C, args: any[], cmd: number = 3) {

		GashaponModule.Ins.updateInfo(s2c.info);
		UIMgr.Ins.updateView(CommonRankAndRewardPanel);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MakeGashaponRResponse(s2c: MakeGashaponR_Gashapon_S2C, args: any[], cmd: number = 5) {
		if (s2c.err > 0) {
			this._s.showError(this._m, cmd, s2c.err);
			GashaponModule.Ins.dispatchEvent(EGashaEventType.GASHA_RESPONSE_ERR);
			return;
		}
		//处理数据
		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);
		// //展示
		// let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
		// let list: { showOnView: RewardList; showOnPop: RewardList } = EntityDataParser.Ins.processRewardList(rewardList.rewardList);

		let tempList = new RewardList();
		s2c.rewardShow.forEach((vo) => {
			let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: vo.type, code: vo.code, num: vo.num });
			GashaponModule.Ins.checkChipIsChangeHero(loaderInfo);
			if (loaderInfo) {
				tempList.addEntity(loaderInfo);
			}
		});

		let _curType = GashaponType_Common_Enum.High;
		let gashaConfig = undefined;
		for (let index in GashaponConfig) {
			let item = GashaponConfig[index];
			if (item.Type == _curType) {
				gashaConfig = item;
				break;
			}
		}
		
		let viewData: ICommonRewardData = {
			entityList: tempList,
			mulConfig: {
				toggleTag: "GashponToggleText",
				getCost1: () => {
					//道具
					let config = GashaponEntryLO.get(gashaConfig.Once);
					let costInfo = config.itemCosts && config.itemCosts.entites.get(0);
					if (args[2]) {
						return args[2];
					}
					return costInfo;
				},
				getCost2() {
					let config10 = GashaponEntryLO.get(gashaConfig.Ten);
					let data10 = undefined;
					if (config10.itemCosts) {
						data10 = config10.itemCosts.entites.get(0);
					}
					if (args[3]) {
						return args[3];
					}
					return data10;
				},
				getTip1: () => {
					return i18n("再来一次");
				},
				getTip2: () => {
					return i18n("再来十次");
				},
				getResourceBarData() {
					let config = GashaponEntryLO.get(gashaConfig.Once);
					let costInfo = config.itemCosts && config.itemCosts.entites.get(0);
					return [
						[costInfo.type, costInfo.code, true],
						[EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
					];
				},
				confirmHandle: (num: number) => {
					let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
					let isChecked = loaclData.get(0);
					if (num > 1) {
						GashaponModule.Ins.dispatchEvent(EGashaEventType.GashaponTen, isChecked);
					} else {
						GashaponModule.Ins.dispatchEvent(EGashaEventType.GashaponOnce, isChecked);
					}
					UIMgr.Ins.close(CommonRewardView);
				},
				toggleChangedCallBakc(isChecked) {
					GashaponModule.Ins.dispatchEvent(EGashaEventType.toggleEvent);
				},
			},
		};

		// UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: tempList, isGashaponView: true });
		UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
		GashaponModule.Ins.temData = { s2c: s2c, c2s: args[0], skipEffect: args[1] };
		GashaponModule.Ins.updateInfo(s2c.info);
		GashaponModule.Ins.dispatchEvent(EGashaEventType.GASHA_RESPONSE, s2c, ...args);
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetGashaponRecordRResponse(s2c: GetGashaponRecordR_Gashapon_S2C, args: any[], cmd: number = 8) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	// 免费次数恢复下推
	private ReFreeTimesPPush(s2c: ReFreeTimesP_Gashapon_S2C, args: any[]) {
		GashaponModule.Ins.updateInfo(s2c.info);

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetUserGashaponInfosRResponse(s2c: GetUserGashaponInfosR_Gashapon_S2C, args: any[], cmd: number = 11) {

		s2c.infos.forEach((e) => {
			GashaponModule.Ins.updateInfo(e);
		});
	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private MakeProgressGashaponRResponse(s2c: MakeProgressGashaponR_Gashapon_S2C, args: any[], cmd: number = 13) {

	}

	/* 协议发生变化时自动覆盖函数定义行，不要手动修改! */
	private GetTimesRewardsRResponse(s2c: GetTimesRewardsR_Gashapon_S2C, args: any[], cmd: number = 15) {

		EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, undefined);
		GashaponModule.Ins.updateInfo(s2c.info);
		CommonModule.Ins.dispatchEvent(CommonModuleEventType.AchieveDataUpdate);
	}
}