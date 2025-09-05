import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MVCRegister } from "../../extension/basecore/MVCRegister";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseModule } from "../../extension/module/BaseModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CrystalTowerEventType } from "./types/CrystalTowerEventType";
import { CrystalTowerProxy } from "../../proxy/proxy/CrystalTowerProxy";
import { SCrystalTower_CrystalTower_S2C } from "../../proxy/proto/CrystalTowerProto";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { PlayerModule } from "../player/PlayerModule";
import { CrystalTowerTargetLO } from "../../config/CrystalTowerTargetLO";
import { List } from "../../extension/basecore/List";
import { BagModule } from "../bag/BagModule";
import { WalletModule } from "../wallet/WalletModule";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { ItemChangeListener } from "../bag/ItemListener";
import { JumpMgr } from "../../core/manager/JumpMgr";
import { CommonModule } from "../common/CommonModule";
import { CrystalTowerLO } from "../../config/CrystalTowerLO";
import { NoticeOrder } from "../notice/NoticeOrder";

@RefClass
@MVCRegister
export class CrystalTowerModule extends BaseModule<CrystalTowerEventType> {

	private static _instance: CrystalTowerModule;
	private constructor() {
		super();
	}

	public static get Ins() {
		if (!CrystalTowerModule._instance) {
			CrystalTowerModule._instance = new CrystalTowerModule();
		}
		return CrystalTowerModule._instance;
	}

	onEnterGame() {
		JumpMgr.Ins.addModuleJumpConfig(MODULE_Common_Enum.CrystalTower, this.jumpToCrystalTowerView);

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.CrystalTower, false).allow) {
			CrystalTowerProxy.Ins.GetCrystalTowerInfoRequest([]);
		}

		PlayerModule.Ins.addListener(PlayerModuleEventType.LevelUp, this.onPLayerLevelUp, this);
		CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
			BagModule.Ins.addItemListen(cfg.costs.entites.get(0).code, this._boxUpdateHandler, this);
		});
		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeCrystalTower, this._onMoneyUpdate, this);

		// start 注册红点
		NoticeMgr.Ins.setChildType(NoticeType.CrystalMenu, [NoticeType.CrystalTower]);
		// NoticeMgr.Ins.setNoticeShowType(NoticeType.CrystalMenu, { showNum: true, onlyCountOne: false });
		NoticeMgr.Ins.registerCB(NoticeType.CrystalTower, this.checkCrystalTowerRed, this);

		NoticeMgr.Ins.addOrderUpdateConfig([NoticeOrder.BagData], [NoticeType.CrystalMenu]);
		// end 注册红点
	}

	onExitGame() {
		JumpMgr.Ins.remoModuleJumpConfig(MODULE_Common_Enum.CrystalTower, this.jumpToCrystalTowerView);

		PlayerModule.Ins.removeListener(PlayerModuleEventType.LevelUp, this.onPLayerLevelUp, this);
		CrystalTowerLO.store.foreach((code: number, cfg: CrystalTowerLO) => {
			BagModule.Ins.removeItemListen(cfg.costs.entites.get(0).code, this._boxUpdateHandler, this);
		});
		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeCrystalTower, this._onMoneyUpdate, this);

		NoticeMgr.Ins.removeCB(NoticeType.CrystalTower);

		// 清除数据
		this._info = null;
		// this._curIndex = -1;
	}

	onLoad() {}

	onUpdateData(): void {
	}

	private jumpToCrystalTowerView() {
		CommonModule.Ins.switchMainState(MODULE_Common_Enum.CrystalTower);
	}

	/**
	 * 升级
	 */
	private onPLayerLevelUp() {
		if (this._info) {
			return;
		}
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.CrystalTower, false).allow) {
			CrystalTowerProxy.Ins.GetCrystalTowerInfoRequest([]);
		}
	}

	/**
	 * 箱子道具更新
	 */
	private _boxUpdateHandler(target: ItemChangeListener, args: [number]) {
		NoticeMgr.Ins.updateNotice(NoticeType.CrystalTower);
	}

	/**
	 * 货币更新
	 */
	private _onMoneyUpdate() {
		NoticeMgr.Ins.updateNotice(NoticeType.CrystalTower);
	}

	/**
	 * 获取当前目标箱子
	 * @returns
	 */
	public getCurTargetCfg(): CrystalTowerTargetLO | null {
		if (!this?.info?.targeted) {
			return null;
		}

		let target: List<number> = this.info.targeted;
		let targetCfg: CrystalTowerTargetLO = CrystalTowerTargetLO.get(1);

		if (target?.length) {
			let curTargetCode = target.sort().get(target.length - 1);
			if (CrystalTowerTargetLO.get(curTargetCode + 1)) {
				targetCfg = CrystalTowerTargetLO.get(curTargetCode + 1);
			} else {
				targetCfg = CrystalTowerTargetLO.get(1);
			}
		}

		return targetCfg;
	}

	private _info: SCrystalTower_CrystalTower_S2C = null;
	public set info(info: SCrystalTower_CrystalTower_S2C) {
		this._info = info;
		NoticeMgr.Ins.updateNotice(NoticeType.CrystalTower);
		this.dispatchEvent(CrystalTowerEventType.InfoUpdate);
	}
	public get info() {
		return this._info;
	}

	// 是否在飘动中
	// private _drifting: boolean = false;
	// public get drifting() {
	// 	return this._drifting;
	// }
	// public set drifting(drifting: boolean) {
	// 	this._drifting = drifting;
	// }

	// 当前选中魂火 code = curIndex + 1
	// private _curIndex: number = -1;
	// public get curIndex() {
	// 	return this._curIndex;
	// }
	// public set curIndex(curIndex: number) {
	// 	this._curIndex = curIndex;
	// }

	/////////////////////////////红点检测////////////////////////////////
	private checkCrystalTowerRed() {
		// 是否有可以开的箱子
		let find = false;
		let hasNum = 0;
		for (let i = 0, len = CrystalTowerLO.store.length; i < len; i++) {
			let cfg = CrystalTowerLO.store.getValueByIndex(i);
			let costEntity = cfg.costs.entites.get(0);
			if (costEntity.hasNum > 0) {
				//return true;
				find = true;
				hasNum += costEntity.hasNum;
			}
		}

		// 是否可领取箱子奖励
		let targetCfg = this.getCurTargetCfg();
		if (targetCfg?.costs.entites.get(0)) {
			let costEntity = targetCfg.costs.entites.get(0);
			if (costEntity.hasNum >= costEntity.num) {
				find = true;
				hasNum++;
			}
		}

		return find ? hasNum : false;
	}
	//-----------------------------------------------------------------
}
