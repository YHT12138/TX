import { UIMgr } from "../../core/manager/UIMgr";
import { MsgUtils } from "../../core/utils/MsgUtils";
import { Listener } from "../../extension/eventListener/Listener";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { BattleModule } from "./BattleModule";
import { BattleModuleEventType } from "./types/BattleModuleEventType";
import { BattleFrame } from "./view/BattleFrame";
import { BattleResultView } from "./view/BattleResultView";
import { BattleRuntimeData } from "./vos/BattleRuntimeData";
import { BattleShellView } from "./view/BattleShellView";
import { BattleRoundVo } from "./vos/BattleRoundVo";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { RefClass } from "../../extension/basecore/RefDecorator";

/*
 * 出入口都需要通过BattleMgr
 * BattleRuntime 只处理运行时数据
 * BattleFrame 只处理渲染数据
*/

@RefClass
export class BattleMgr extends Listener<EBattleType_Battle_Enum, BattleMgr> {
	private static _ins: BattleMgr;

	private _liveRoot: cc.Node;

	/**
	 * static Instance:BattleMgr
	 */
	public static get Ins(): BattleMgr {
		if (this._ins == null) {
			this._ins = new BattleMgr();
		}
		return this._ins;
	}

	public init(viewRoot: cc.Node) {
		BattleModule.Ins.addListener(BattleModuleEventType.ReceiveNewBattle, this.receiveBattle, this);
		BattleModule.Ins.addListener(BattleModuleEventType.ReciveRepoetRes, this.updateBattle, this);

		//创建一个可执行的节点
		this._liveRoot = viewRoot;
		viewRoot.position = cc.v3(-10000, -10000, 0);
	}

	public getRuntime(battleType: EBattleType_Battle_Enum): BattleRuntimeData {
		let runtime = BattleModule.Ins.getRuntime(battleType);
		if (!runtime) {
			let config = BattleModule.Ins.getConfig(battleType);
			let frameClass = config?.frameClass ? ClassUtils.getClass(config.frameClass) : BattleFrame;
			let battleFrame = new frameClass(config.viewPrefab, battleType);
			runtime = new BattleRuntimeData(battleType, battleFrame);
			BattleModule.Ins.setRuntime(battleType, runtime);
		}
		return runtime;
	}

	/* 业务开启战斗 【统一入口】【战报下推触发】
	 */
	public startBattle(battleType: EBattleType_Battle_Enum) {
		let runtime = BattleModule.Ins.getRuntime(battleType);
		if (runtime) {
			this.log(`战斗2：startBattle 类型:${battleType}`);
			this.willShowBattle(battleType);
		}
	}

	/*
	* 
	*/
	private _removeBattle(uuid: string) {
		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		let runtime = BattleModule.Ins.getRuntime(curBattle.battleType);
		this.log(`战斗8：endBattle 类型:${curBattle.battleType}`);
		if (runtime) {
			runtime.removeBattle(uuid);
		}
		this.handleReward(curBattle.uuid);
		BattleModule.Ins.removeBattle(uuid);
	}

	/* 业务结束战斗【统一入口】【统一结束】
	 */
	public endBattle(uuid: string) {
		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		let config = BattleModule.Ins.getConfig(curBattle.battleType);
		if (config.closeView) {
			config.closeView();
		} else {
			let runtime = BattleModule.Ins.getRuntime(curBattle.battleType);
			if (runtime.isFocus) {
				UIMgr.Ins.close(BattleShellView, true);
			} else {
				runtime.destory();
			}
		}
		this._removeBattle(uuid);
	}

	/* 战斗回放
	 */
	public replayBattle(uuid: string) {
		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		if (!curBattle.isValid) return;
		let runtime = BattleModule.Ins.getRuntime(curBattle.battleType);
		if (runtime && runtime.viewInitDone) {
			this.log("开始战斗界面-战斗数据", curBattle);
			runtime.replay();
		} else {
			this.startBattle(curBattle.battleType)
		}
	}

	/* 战斗结果【统一入口】
	 */
	public showBattleResulet(uuid: string) {
		let curBattle = BattleModule.Ins.getBattleByUUID(uuid);
		if (!curBattle) {
			return;
		}
		BattleModule.Ins.dispatchEvent(BattleModuleEventType.OneBattleOver, uuid);
		let config = BattleModule.Ins.getConfig(curBattle.battleType);
		if (config.openResultView) {
			let abort = config.openResultView(uuid);
			if (!abort) {
				//自己关闭
				//该事件发送不能放在onClose函数中，否则在界面自动销毁时也会发送该事件，与预期（战斗结束后发送事件）不符
				BattleModule.Ins.dispatchEvent(BattleModuleEventType.BattleViewClose, curBattle);
				// BattleModule.Ins.removeFormResultCache(uuid);
				this.endBattle(uuid);
			}
			return;
		}

		if (BattleModule.Ins.checkIsUseCustomResultViewByBattleType(curBattle.battleType)) {
			BattleModule.Ins.dispatchEvent(BattleModuleEventType.CustomResultView, uuid);
		} else {
			if (UIMgr.Ins.isOpen(BattleResultView)) {
				// this.log("战斗6：加入了结算缓存", uuid);
				// BattleModule.Ins.cacheShowResult(uuid);
				BattleModule.Ins.dispatchEvent(BattleModuleEventType.ForceCloseBattleResultView);
				setTimeout(() => {
					UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: uuid });
				}, 200);
			} else {
				UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: uuid });
			}
		}
	}

	// public showNextBattleResulet() {
	// 	let uuid = BattleModule.Ins.peekFormResultCache();
	// 	this.log("战斗7：发起下一个uuid", uuid);
	// 	if (uuid) {
	// 		UIMgr.Ins.open(BattleResultView, UILayerType.View, { uuid: uuid });
	// 	}
	// }

	/* 失去焦点
	 */
	public onBattleFourceChanged(battleType: EBattleType_Battle_Enum, value: boolean) {
		let runtime = BattleModule.Ins.getRuntime(battleType);
		if (runtime) {
			runtime.focus(value);
		}
	}

	/* 业务进入战斗 【统一入口】【进入界面触发】
	 */
	public onViewShow(battleType: EBattleType_Battle_Enum) {
		this.log(`战斗3：onViewShow 类型:${battleType}`);
		this.willShowBattle(battleType);
	}

	/* 业务关闭 【统一入口】【退出界面触发】
	 */
	public onViewHide(battleType: EBattleType_Battle_Enum) {
		this.log(`战斗7：onViewHide 类型:${battleType}`);
		this.willHideBattle(battleType);
	}

	public get liveRoot(): cc.Node {
		return this._liveRoot;
	}

	public updateBattle(target: any, args: any[]) { }

	public isInBattle(battleTyep?: EBattleType_Battle_Enum | undefined): boolean {
		if (battleTyep == undefined) {
			//全部战斗类型
			let list = Object.values(EBattleType_Battle_Enum);
			for (let index = 0; index < list.length; index++) {
				let t = Number(list[index]);
				if (!isNaN(t)) {
					let runtime = BattleModule.Ins.getRuntime(t);
					if (runtime && runtime.isInBattle) {
						return true;
					}
				}
			}
			return false;
		} else {
			let runtime = BattleModule.Ins.getRuntime(battleTyep);
			if (runtime) {
				return runtime.isInBattle;
			} else {
				return false;
			}
		}
	}

	//TODO
	public isInBattleExceptHangup(): boolean {
		//全部战斗类型
		let list = Object.values(EBattleType_Battle_Enum);
		for (let index = 0; index < list.length; index++) {
			let t = Number(list[index]);
			if (!isNaN(t)) {
				if (t == EBattleType_Battle_Enum.EBattleTypeHangUpSystem) {
					continue;
				}
				let runtime = BattleModule.Ins.getRuntime(t);
				if (runtime && runtime.isInBattle) {
					return true;
				}
			}
		}
		return false;
	}

	/* 业务关闭 【统一入口】【】
	 */
	private willShowBattle(battleType: EBattleType_Battle_Enum) {
		let runtime = BattleModule.Ins.getRuntime(battleType);
		if (runtime) {
			let config = BattleModule.Ins.getConfig(battleType);
			if (config.keepOnlyOne) {
				//新增
				//实时播放最新一场，除了最后一场全部清掉
				this.clearBattleExpectNewOne(runtime)
			}
			if (config.keepOnlyOneGroup) {
				//新增
				//实时播放最新一场，除了最后一场全部清掉
				this.clearBattleExpectNewOneGroup(runtime)
			}
			if (runtime.hasBattle()) {
				this.log(`战斗3：willShowBattle 开始 类型:${battleType}`)
				let config = BattleModule.Ins.getConfig(battleType);
				if (config.openView) {
					config.openView();
				} else {
					if (config.isModal) {
						UIMgr.Ins.open(BattleShellView, UILayerType.View, { battleType: battleType });
					} else {
						UIMgr.Ins.open(BattleShellView, UILayerType.Battle, { battleType: battleType });
					}

				}
			} else {
				this.log(`战斗3：willShowBattle 无有效战斗 类型:${battleType}`)
				//不做处理
				// runtime.destory();
			}
		}
	}

	private willHideBattle(battleType: EBattleType_Battle_Enum) {
		let config = BattleModule.Ins.getConfig(battleType);
		if (config && config.closeView) {
			let runtime = BattleModule.Ins.getRuntime(battleType);
			if (runtime && runtime.isFocus) {
				config.closeView();
			}
		} else {
			let runtime = BattleModule.Ins.getRuntime(battleType);
			if (runtime && runtime.isFocus) {
				UIMgr.Ins.close(BattleShellView, true);
			}
		}
	}

	private receiveBattle(target: any, args: any[]) {
		let battleID = args[0];
		let battleVo = BattleModule.Ins.getBattleByUUID(battleID);
		let battleType = battleVo.battleType;
		if (battleVo.escaped) {
			// 怪物逃跑的情况
			MsgUtils.Ins.addMidMsg(i18n("怪物吓跑了"));
			this.showBattleResulet(battleVo.uuid);
		} else if (battleVo.isValid) {
			let runtime = this.getRuntime(battleType);
			this.log(`战斗1：receiveBattle 类型:${battleType}`);
			runtime.addBattle(battleVo.uuid);
			this.dispatchEvent(battleType, battleVo.uuid);
		} else {
			//战斗异常
			let config = BattleModule.Ins.getConfig(battleType);
			if (config?.handleFightAbnormal) {
				config.handleFightAbnormal(battleID);
			} else {
				this.endBattle(battleVo.uuid);
			}
		}
	}

	private handleReward(uuid: string) {
		let battleVo = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVo && !battleVo.isRewadHanled()) {
			battleVo.markHandleRewarded();
			if (battleVo.clientReward) {
				let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(battleVo.clientReward);
				if (rewardList && rewardList.rewardList) {
					rewardList.handleClientReward();
				}
			}
		}
	}

	private clearBattleExpectNewOne(runtime: BattleRuntimeData) {
		let uuid = runtime.nextBattle();
		if (uuid != "") {
			runtime.reset()
			while (uuid != "") {
				let tuid = runtime.firstBattle();
				this._removeBattle(tuid);
				runtime.removeBattle(tuid);
				uuid = runtime.nextBattle();
			}
		}
	}

	public clearBattleExpectNewOneGroup(runtime: BattleRuntimeData) {
		let uuid1 = runtime.firstBattle();
		let battleVo1 = BattleModule.Ins.getBattleByUUID(uuid1);
		let uuid2 = runtime.lastBattle();
		let battleVo2 = BattleModule.Ins.getBattleByUUID(uuid2);

		let isChanged = false;
		if (battleVo1 && battleVo2 && battleVo2.groupId != "" && battleVo2.groupId != battleVo1.groupId) {
			BattleModule.Ins.dispatchEvent(BattleModuleEventType.ForceCloseBattleResultView);
			runtime.reset();
			isChanged = true;
			while (battleVo1 && battleVo1.groupId != battleVo2.groupId) {
				let tuid = runtime.firstBattle();
				this._removeBattle(tuid);
				runtime.removeBattle(tuid);
				uuid1 = runtime.nextBattle();
				battleVo1 = BattleModule.Ins.getBattleByUUID(uuid1);
			}
		}
		return isChanged;
	}

	public destory() {
		BattleModule.Ins.removeListener(BattleModuleEventType.ReceiveNewBattle, this.receiveBattle, this);
		BattleModule.Ins.removeListener(BattleModuleEventType.ReciveRepoetRes, this.updateBattle, this);
	}

	public debugPrint(uuid: string, round: number = 0) {
		let battleVO = BattleModule.Ins.getBattleByUUID(uuid);
		if (battleVO) {
			let printRound = (roundVo: BattleRoundVo) => {
				if (roundVo.beforeBattleRes) {
					for (let i = 0; i < roundVo.beforeBattleRes.length; i++) {
						let res = roundVo.beforeBattleRes.get(i);
						this.log(`回合${roundVo.roundNum}:${i} 结算前：${res.toString()}`);
					}
				}
				if (roundVo.roundRes) {
					for (let i = 0; i < roundVo.roundRes.length; i++) {
						let res = roundVo.roundRes.get(i);
						this.log(`回合${roundVo.roundNum}:${i} 结算中：${res.toString()}`);
					}
				}
				if (roundVo.afterBattleRes) {
					for (let i = 0; i < roundVo.afterBattleRes.length; i++) {
						let res = roundVo.afterBattleRes.get(i);
						this.log(`回合${roundVo.roundNum}:${i} 结算后：${res.toString()}`);
					}
				}
			};

			if (round > 0) {
				if (round >= battleVO.rounds.length) {
					this.log("回合数异常", uuid, round);
				} else {
					printRound(battleVO.rounds.get(round));
				}
			}
			for (let i = 0; i < battleVO.rounds.length; i++) {
				let round = battleVO.rounds[i];
				printRound(round);
			}
		} else {
			this.log("战斗不存在uuid:" + uuid);
		}
	}
}
