/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-05-17 14:48:13
 * @LastEditors: yf
 * @LastEditTime: 2023-08-02 15:17:42
 */

import { UIMgr } from "../../manager/UIMgr";
import { BagView } from "../../../module/bag/BagView";
import { CanyonBattleView } from "../../../module/canyon/CanyonBattleView";
import { CanyonMainView } from "../../../module/canyon/CanyonMainView";
import { CommonModule } from "../../../module/common/CommonModule";
import { CrystalTowerMainView } from "../../../module/crystal_tower/CrystalTowerMainView";
import { DailyFortressMainView } from "../../../module/daily_fortress/DailyFortressMainView";
import { CommonEntranceView } from "../../../module/entrance/CommonEntranceView";
import { HangUpView } from "../../../module/hangup/HangUpView";
import { HeroMainView } from "../../../module/hero/HeroMainView";
import { HeroEquipMainView } from "../../../module/heroEquip/HeroEquipMainView";
import { SeasonArenaMainView } from "../../../module/season_arena/SeasonArenaMainView";
import { TrialBossMainView } from "../../../module/trial_boss/TrialBossMainView";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { LayerMgrBaseComponent } from "./LayerMgrBaseComponent";
import { MineClearanceView } from "../../../module/MineClearance/MineClearanceView";
import { QualifyingMainView } from "../../../module/qualifying/views/QualifyingMainView";
import { MinePreView } from "../../../module/MineClearance/MinePreView";
import { QualifyHonourRankView } from "../../../module/qualifying/views/QualifyHonourRankView";
import { TowerEntranceView } from "../../../module/profTower/views/TowerEntranceView";
import { ChampionView } from "../../../module/champion/ChampionView";
import { ProfTowerView } from "../../../module/profTower/ProfTowerView";
import { HighPVPEntranceView } from "../../../module/higtPVP/HighPVPEntranceView";
import { HighPVPHistoryRankView } from "../../../module/higtPVP/HighPVPHistoryRankView";
import { HighPVPMainView } from "../../../module/higtPVP/HighPVPMainView";
import { TournamentEntranceView } from "../../../module/Tournament/views/TournamentEntranceView";
import { TournamentView } from "../../../module/Tournament/views/TournamentView";
import { EndlessTowerView } from "../../../module/endlessTower/EndlessTowerView";

const { ccclass } = cc._decorator
@ccclass
export class LayerFullScreenComponent extends LayerMgrBaseComponent {

	protected _layer: number = UILayerType.FullScreen;
	private _curViewName = ""

	private _tween: cc.Tween
	private _closeTime = 0.2
	private _curViewStack: { name: string, x: number }[] = [];
	// private name2index = {
	// 	"HeroMainView": 1,
	// 	"HeroEquipMainView": 2,
	// 	"HangUpView": 3,
	// 	"CrystalTowerMainView": 4,
	// 	"CommonEntranceView": 5,
	// 	"ChampionView": 6,
	// 	"SeasonArenaMainView": 7,
	// 	"TrialBossMainView": 8,
	// 	"DailyFortressMainView": 9,
	// }

	private _nameToIndexDic: Dictionary<string, number> = new Dictionary<string, number>();

	constructor() {
		super();

		//这里决定了页面的顺序 会相应改动切换滑动动作的顺序
		let list = new List<string>()
			.add(ClassUtils.getClassName(HeroMainView))
			.add(ClassUtils.getClassName(CrystalTowerMainView))
			.add(ClassUtils.getClassName(HangUpView))
			.add(ClassUtils.getClassName(HeroEquipMainView))
			.add(ClassUtils.getClassName(BagView))
			.add(ClassUtils.getClassName(CommonEntranceView))
			.add(ClassUtils.getClassName(TowerEntranceView))
			.add(ClassUtils.getClassName(ChampionView))
			.add(ClassUtils.getClassName(ProfTowerView))
			.add(ClassUtils.getClassName(SeasonArenaMainView))
			.add(ClassUtils.getClassName(TrialBossMainView))
			.add(ClassUtils.getClassName(DailyFortressMainView))
			.add(ClassUtils.getClassName(CanyonMainView))
			.add(ClassUtils.getClassName(CanyonBattleView))
			.add(ClassUtils.getClassName(MinePreView))
			.add(ClassUtils.getClassName(MineClearanceView))
			.add(ClassUtils.getClassName(QualifyingMainView))
			.add(ClassUtils.getClassName(QualifyHonourRankView))
			.add(ClassUtils.getClassName(HighPVPEntranceView))
			.add(ClassUtils.getClassName(HighPVPHistoryRankView))
			.add(ClassUtils.getClassName(HighPVPMainView))
			.add(ClassUtils.getClassName(TournamentEntranceView))
			.add(ClassUtils.getClassName(TournamentView))
			.add(ClassUtils.getClassName(EndlessTowerView))
			
			



		for (let i = 0; i < list.length; i++) {
			this._nameToIndexDic.add(list[i], i);
		}

	}


	// private name2module = {
	// 	"HeroMainView": MODULE_Common_Enum.Hero,
	// 	"HeroEquipMainView": MODULE_Common_Enum.Equip,
	// 	"HangUpView": MODULE_Common_Enum.CrystalTower,
	// 	"CrystalTowerMainView": MODULE_Common_Enum.Risk,
	// 	"CommonEntranceView": MODULE_Common_Enum.Campaign,
	// }
	protected onViewOpen(source: UIMgr, args: any[]) {
		let layer = args[1]
		if (layer == this._layer) {
			let name = args[0]
			if (this._nameToIndexDic[name] == null) {
				return
			}
			if (!this._curViewName) {
				//第一次打开
				this._curViewName = name;
				this._curViewStack.push({ name: name, x: 0 })
				return
			}
			if (this._curViewName == name) return

			if (this._tween) this._tween.stop()

			this.addView(this._curViewName, name)
			this.startTween(this._curViewName, name)
			this._curViewName = name
		}

	}

	protected onViewLoadDone(source: UIMgr, args: any[]) {
		let layer = args[1]
		if (layer == this._layer) {
			let name = args[0]
			if (this._nameToIndexDic[name] == null) {
				return
			}

			let newView = UIMgr.Ins.getView(name)
			if (newView != null) {
				let root = newView.root;
				let widget = root.getComponent(cc.Widget)
				let data = this._curViewStack.find(e => { return e.name == name })
				if (!data) {
					data = { name: name, x: this.addView(this._curViewName, name) }
				}
				if (widget && widget.isAbsoluteHorizontalCenter) {
					widget.horizontalCenter = data.x
					root.x = data.x
				} else {
					root.x = data.x
				}
				// console.log("x", name, data.x)
			}
		}
	}


	private addView(curViewName: string, newViewName: string) {
		let offect = 0
		let find = false
		this._curViewStack.forEach(e => {
			if (e.name == newViewName) {
				find = true
				offect = e.x
			}
		})
		if (!find) {
			if (this._nameToIndexDic[curViewName] < this._nameToIndexDic[newViewName]) {
				offect = this._curViewStack[this._curViewStack.length - 1].x + 720
				this._curViewStack.push({
					name: newViewName,
					x: offect
				})
			} else {
				offect = this._curViewStack[0].x - 720
				this._curViewStack.unshift({
					name: newViewName,
					x: offect
				})
			}
		}
		return offect
	}

	private startTween(curViewName: string, newViewName: string) {
		let offect = this.addView(curViewName, newViewName)
		this._tween = new cc.Tween(this.node).to(this._closeTime, { x: -offect }, {
			progress: (start: number, end: number, current: number, t: number) => {
				this._curViewStack.forEach((e, index) => {

				})
				current = start + (end - start) * t;
				// LogMgr.log(this.node.name);
				return current;
			}
		}).call(() => {
			let newArr = []
			this._curViewStack.forEach((e, index) => {
				if (e.x + this.node.x >= 720 || e.x + this.node.x <= -720) {
					// this._curViewStack.splice(index, 1)
					UIMgr.Ins.close(e.name, false)
				} else {
					newArr.push(e)
				}
			})
			this._curViewStack = newArr

			UIMgr.Ins.dispatchEvent(UIEventType.TweenPlayDone, curViewName)
			// CommonModule.Ins.dispatchEvent(CommonModuleEventType.SwitchMainViewSubView, this.name2module[this._curViewName]);
		})
		this._tween.start()
	}

	protected onViewOpenDone(source: UIMgr, args: any[]) {

	}

	protected onViewCloseAnimationStart(source: UIMgr, args: any[]) {

	}

	protected onViewCloseDone(source: UIMgr, args: any[]) {
		let name = args[0]
		if (this._nameToIndexDic[name] == null) {
			return
		}
		let newArr = []
		this._curViewStack.forEach((e, index) => {
			if (e.name != name) {
				newArr.push(e)
			}
		})
		this._curViewStack = newArr

	}

	protected onBeforeRestart(source: CommonModule, args: any[]) {
		this._curViewName = ""
		this.node.x = 0
	}

}