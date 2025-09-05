import { ConstLO } from "../../../config/ConstLO";
import { PerformType } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../../proxy/proto/PropertyProto";
import { BuyChallengeCount_SeasonArena_C2S } from "../../../proxy/proto/SeasonArenaProto";
import { SeasonArenaProxy } from "../../../proxy/proxy/SeasonArenaProxy";
import { BagModule } from "../../bag/BagModule";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { TouchGoldView } from "../../touchGold/touchGoldView";
import { WalletModule } from "../../wallet/WalletModule";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { ItemDataLoader } from "../entites/loader/ItemDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../view/CommonBuyTimesPanel";

export const RESOURCE_BAR_WAY_CONFIG: {
	[key: number]: {
		[key: number]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => void;
			openWay?: () => void;
			isOpen?: () => boolean;
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => void
		}
	}
} = {
	[EEntityType_Common_Enum.EEntityTypeMoney]: {
		[EPropertyType_Property_Enum.EPropertyTypeDiamond]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, fun, target);
				WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, fun, target);
			},
			isOpen: () => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.BlockRecharge, 0)) {
					return false
				}
				return true
			},
			openWay: () => {
				if (SDKMgr.Ins.getPerformConfig(PerformType.BlockRecharge, 0)) {
					PopMgr.Ins.show(i18n`暂未开启`)
					return
				}

				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Recharge, true).allow) {
					//审核服配置 屏蔽充值界面
		            if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
						RechargeMgr.Ins.openRechargeView();
		            }
				}
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, fun, target);
				WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeDiamond, fun, target);
			},
		},
		[EPropertyType_Property_Enum.EPropertyTypeGold]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeGold, fun, target);
			},
			//版署屏蔽
			openWay: () => {
				//关卡挑战解锁模块
				if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.TouchGoldHand, true).allow) {
					UIMgr.Ins.open(TouchGoldView, UILayerType.View);
				}
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeGold, fun, target);
			},
		},
		[EPropertyType_Property_Enum.EPropertyTypeDevote]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => { },
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => { },
		},
		[EPropertyType_Property_Enum.EPropertyTypeFishGold]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeFishGold, fun, target);
			},
			isOpen: () => {
				return true
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeFishGold, fun, target);
			},
		},
		[EPropertyType_Property_Enum.EPropertyTypeFishGoldMoney]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeFishGoldMoney, fun, target);
			},
			isOpen: () => {
				return true
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeFishGoldMoney, fun, target);
			},
		},
	},
	[EEntityType_Common_Enum.EEntityTypeItem]: {
		[30000116]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000116, fun, target);
			},
			openWay: () => {
				let SeasonArenaChallengeCosts = JSON.parse(ConstLO.get("SeasonArenaChallengeCosts").constValue)[0];
				let costLoader: ItemDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(SeasonArenaChallengeCosts[0], SeasonArenaChallengeCosts[1]) as ItemDataLoader;
				let viewData: CommonBuyTimesData = {
					moduleId: MODULE_Common_Enum.SeasonArena,
					curNum: costLoader.hasNum,
					maxNum: costLoader.config.maxNum == 0 ? Number.MAX_VALUE : costLoader.config.maxNum,
					hasBuyNum: 0,
					itemCfg: { type: EEntityType_Common_Enum.EEntityTypeItem, code: 30000116 },
					buyCB: (num: number) => {
						let c2s: BuyChallengeCount_SeasonArena_C2S = new BuyChallengeCount_SeasonArena_C2S();
						c2s.num = num;
						SeasonArenaProxy.Ins.BuyChallengeCountRequest(c2s, []);
					},
				};
				UIMgr.Ins.open(CommonBuyTimesPanel, UILayerType.View, viewData);
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000116, fun, target);
			},
		},
		[30000002]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000002, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000002).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000002, fun, target);
			},
		},
		[30000117]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000117, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000117).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000117, fun, target);
			},
		},
		[30000020]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000020, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000020).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000020, fun, target);
			},
		},
		[30000127]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000127, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000127).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000127, fun, target);
			},
		},
		[30000016]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000016, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000016).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000016, fun, target);
			},
		},
		[30000136]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000136, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000136).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000136, fun, target);
			},
		},
		[30000156]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000156, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000156).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000156, fun, target);
			},
		},
		[30000227]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000227, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000227).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000227, fun, target);
			},
		},
		[30000226]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000226, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000226).showBuyView();
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000226, fun, target);
			},
		},
		[30000131]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000131, fun, target);
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000131, fun, target);
			},
		},
		[30000138]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000138, fun, target);
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000138, fun, target);
			},
		},
		[34800001]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(34800001, fun, target);
			},
			openWay: () => {
				RechargeMgr.Ins.openRechargeVouchersView()
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(34800001, fun, target);
			},
			isOpen: () => {
				return RechargeModule.Ins.canShowVouchersBuyView()
			}
		},
		[30000170]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000170, fun, target);
			},
			openWay: () => {
				RechargeMgr.Ins.openRechargeVouchersView()
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000170, fun, target);
			},
		},
		[30000171]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000171, fun, target);
			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000171, fun, target);
			},
		},
		[30000186]: {
			addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.addItemListen(30000186, fun, target);
			},
			openWay: () => {
				EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000186).showBuyView();

			},
			removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
				BagModule.Ins.removeItemListen(30000186, fun, target);
			},
		},
	},
};