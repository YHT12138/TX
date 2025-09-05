import { UIMgr } from "../../../core/manager/UIMgr";
import { PosUtils } from "../../../core/utils/PosUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { EaseType } from "../../../extension/view/types/EaseType";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { EBattleResult_Battle_Enum, EBattleSide_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { BattleModule } from "../../battle/BattleModule";
import { BattleBaseWidget } from "../../battle/component/widget/BattleBaseWidget";
import { BattleCoinTweener } from "../../battle/component/widget/BattleCoinTweener";
import { BattleData, BattleEntityData } from "../../battle/data/BattleDataDefine";
import { BattleUtils } from "../../battle/utils/BattleUtils";
import { CommonModule } from "../../common/CommonModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CanyonBattleView } from "../CanyonBattleView";
import { CanyonModule } from "../CanyonModule";
import { CanyonEventType } from "../types/CanyonEventType";
import { CurStageRewardType } from "../types/CanyonType";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/CanyonBattleRewardAnimationWidget")
export class CanyonBattleRewardAnimationWidget extends BattleBaseWidget {
	@property(cc.Node)
	battle_view: cc.Node = undefined;

	@property(cc.Node)
	layer: cc.Node = undefined;

	@property(cc.Node)
	item: cc.Node = undefined;

	@property(cc.Node)
	skipBtn: cc.Node = undefined;

	// private _rewards: BattleCoinTweener[] = [];
	private _specialRewards: BattleCoinTweener[] = [];

	private _entityStore:Dictionary<number, BattleEntityData> = new Dictionary<number, BattleEntityData>();

	private _uuid = "";
	private pool: cc.NodePool = new cc.NodePool();

	private _collectTimer1 = 0;
	private _collectTimer2 = 0;

	private _rewardPos: cc.Vec3 = cc.v3(0, 0, 0);
	private _specialRewardPos: cc.Vec3 = cc.v3(0, 0, 0);

	protected onEnter(): void {
		// this._rewards = [];
		this._specialRewards = [];
		UIMgr.Ins.addListener(UIEventType.Open, this._onViewOpenHandler, this);
	}

	protected onExit(): void {
		if(this._handle){
			TimeMgr.Ins.remove(this._handle);
			this._handle = 0;
		}
		this.clear();
		UIMgr.Ins.removeListener(UIEventType.Open, this._onViewOpenHandler, this);
	}

	private _handle: number = 0;
	/**
	 * 界面打开
	 */
	private _onViewOpenHandler(target: UIMgr, args: any[]): void {
		// 领取获得奖励后关闭界面
		let name: string = args[0];
		if (name === ClassUtils.getClassName(CanyonBattleView)) {
			this._handle = TimeMgr.Ins.callLater(0.5, () => {
				this.layer.convertToNodeSpaceAR((<CanyonBattleView>UIMgr.Ins.getView(CanyonBattleView))?.getRrewardBtnPos(), this._rewardPos);
				this.layer.convertToNodeSpaceAR((<CanyonBattleView>UIMgr.Ins.getView(CanyonBattleView))?.getSpecialRewardBtnPos(), this._specialRewardPos);
			});
		}
	}

	// private _rewards: CurStageRewardType = undefined;
	public onBattleDataChanged(battleData: BattleData) {
		if (this._uuid != battleData.uuid) {
			this._uuid = battleData.uuid;

			// let customParams = BattleModule.Ins.getCustomParamsByBattleUUID(battleData.uuid);
			// this._rewards = customParams.args.playRewardEntitys;
		}
	}

	public onEntitiesDataChanged(entityDatas: List<BattleEntityData>) {
		this._entityStore.clear();
		for (let i = 0; i < entityDatas.length; i++) {
			let entity = entityDatas[i];
// <<<<<<< .mine
			if (entity.camp == EBattleSide_Battle_Enum.EBattleSideDefence) {
				this._entityStore.add(entity.entityId, entity);
			}
			
// ||||||| .r20761
// 			let entityPos = BattleUtils.getPosTagByID(entity.entityId);
// 			if (this.playRewardEntitys[entityPos]) {
// 				this._typeInfo[entity.entityId] = entity;
// 			}
// =======
// 			let camp = BattleUtils.GetCampByID(entity.entityId) as EBattleSide_Battle_Enum;
// 			let entityPos = BattleUtils.getPosTagByID(entity.entityId);
// 			if (this.playRewardEntitys[entityPos] && camp == EBattleSide_Battle_Enum.EBattleSideDefence) {
// 				this._typeInfo[entity.entityId] = entity;
// 			}
// >>>>>>> .r20869
		}
	}

	public onDead(entityID: number, skinType: number): void {

		// let entity = this._entityStore[entityID] as BattleEntityData;
		let entity = this._entityStore.remove(entityID);

		if (this.isBackground) {
			return;
		}

		// if (entity) {
		if (entity != null && this._entityStore.length <= 0) {

			CanyonModule.Ins.dispatchEvent(CanyonEventType.BattleResultWin, CanyonModule.Ins.stageInfo?.lastestRewardInfo, this.hud.convertToWorldSpaceAR(entity.initPos));
			
			// let entityPos = BattleUtils.getPosTagByID(entityID);
			// let entityData = this.playRewardEntitys[entityPos];
			// let entityLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(entityData.type, entityData.code);

			// let type = entity.skinType;
			// let pos = PosUtils.Ins.impl(entity.initPos);
			// if (type == 5) {
			// 	// 小怪
			// 	this.playReward(pos, entityData.num, entityLoader.icon, this._rewards);
			// } else if (type == 6) {
			// 	// boss
			// 	this.playReward(pos, entityData.num, entityLoader.icon, this._specialRewards);
			// }

			// // this._entityStore[entityID] = undefined; //不处理多次
			// PosUtils.Ins.recover(pos);
		}
	}

	public onBattleEnd(): void {
		this._entityStore.clear();
	}

	// private collectCoin(delay: number) {
	// 	if (this._collectTimer1 > 0) {
	// 		TimeMgr.Ins.remove(this._collectTimer1);
	// 		this._collectTimer1 = 0;
	// 	}
	// 	if (this._collectTimer2 > 0) {
	// 		TimeMgr.Ins.remove(this._collectTimer2);
	// 		this._collectTimer2 = 0;
	// 	}

	// 	// let type = entity.skinType;
	// 	// if (type == 5) {
	// 	// 	// 小怪
	// 	// 	this.playReward(pos, entityData.num, entityLoader.icon, this._rewards);
	// 	// } else if (type == 6) {
	// 	// 	// boss
	// 	// 	this.playCoin(pos, count);
	// 	// }

	// 	let num1 = this._rewards.length;
	// 	let num2 = this._specialRewards.length;
	// 	if (delay > 0) {
	// 		this._collectTimer1 = TimeMgr.Ins.callLater(delay / this.timeScale, this.playReward2.bind(this), RandomUtils.getRandomNumber(0, 0.3), this._rewardPos, this._rewards, this._rewardPlayComplete.bind(this, num1));
	// 		this._collectTimer2 = TimeMgr.Ins.callLater(delay / this.timeScale, this.playReward2.bind(this), RandomUtils.getRandomNumber(0, 0.3), this._specialRewardPos, this._specialRewards, this._specialRewardPlayDone.bind(this, num2));
	// 	} else {
	// 		this.playReward2(0, this._rewardPos, this._rewards, this._rewardPlayComplete.bind(this, num1));

	// 		this.playReward2(0, this._specialRewardPos, this._specialRewards, () => {
	// 			CanyonModule.Ins.dispatchEvent(CanyonEventType.specialRewardPlayDone, this._specialRewardPlayDone.bind(this, num2));
	// 		});
	// 	}
	// }

	// private _rewardPlayComplete(num: number) {
	// 	CanyonModule.Ins.dispatchEvent(CanyonEventType.rewardPlayDone, num);
	// }

	// private _specialRewardPlayDone(num: number) {
	// 	CanyonModule.Ins.dispatchEvent(CanyonEventType.specialRewardPlayDone, num);
	// }

	/**
	 * @description: 掉落奖励。魂火或者武器啥的
	 * @param {cc} pos
	 * @param {number} num
	 */
	private playReward(pos: cc.Vec3, num: number, source: string, rewardStore: BattleCoinTweener[]) {
		// num = 1;
		for (let i = 0; i < num; i++) {
			let obj = this.getObj();
			let icon = obj.getComponent(GameSprite);
			icon.source = source;
			icon.scale = 0.36;
			icon.node.angle = 0;
			obj.position = pos.clone();
			this.layer.addChild(obj);

			let coin = new BattleCoinTweener(obj, RandomUtils.getRandomInt(30, 60), 0.36);
			let tween = cc.tween(coin);
			rewardStore.push(coin);

			tween.to(RandomUtils.getRandomNumber(0.5, 0.9) / this.timeScale, { t: 1 }, EaseUtils.GetEaseData(EaseType.OutBounce));
			tween.start();
		}
	}

	/**
	 * @description: 收起魂火
	 * @return {*}
	 */
	public playReward2(delay: number = 0, pos: cc.Vec3 = cc.Vec3.ZERO, rewardStore: BattleCoinTweener[], playCompleyeCb: () => void) {
		if (rewardStore.length <= 0) {
			return;
		}

		let playAllTime = 0;
		for (let i = 0; i < rewardStore.length; i++) {
			let tween = rewardStore[i];
			tween.stopAllActions();
			let pos3 = pos;
			let playTime = RandomUtils.getRandomNumber(0.4, 0.6) / this.timeScale;
			if (playTime > playAllTime) {
				playAllTime = playTime;
			}
			cc.tween(tween)
				// .delay(RandomUtils.getRandomNumber(0, 0.3))
				.delay(delay)
				.to(playTime, { position: pos3, angle: RandomUtils.getRandomInt(180, -180), scale: 0.5 }, EaseUtils.GetEaseData(EaseType.InCubic))
				.call(() => {
					this.putObj(tween.root);
				})
				.start();
		}

		TimeMgr.Ins.callLater(playAllTime + delay, () => {
			playCompleyeCb && playCompleyeCb();
		});

		rewardStore = [];
	}

	private getObj(): cc.Node {
		let obj = this.pool.get();
		if (!obj) {
			obj = cc.instantiate(this.item);
		}
		return obj;
	}

	private putObj(obj: cc.Node) {
		this.pool.put(obj);
	}

	public clear(): void {
		this._entityStore.clear();
		this.node.stopAllActions();

		if (this._collectTimer1 > 0) {
			TimeMgr.Ins.remove(this._collectTimer1);
			this._collectTimer1 = 0;
		}

		if (this._collectTimer2 > 0) {
			TimeMgr.Ins.remove(this._collectTimer2);
			this._collectTimer2 = 0;
		}

		// for (let index = 0; index < this._rewards.length; index++) {
		// 	let obj = this._rewards[index];
		// 	if (obj && obj.isValid) {
		// 		obj.destroy();
		// 	}
		// }
		// this._rewards = [];
		this.pool.clear();
	}

	public reset(): void {}

	public onBackgroundStatusChanged() {
		if (CommonModule.Ins.isSkipBattleBtn) {
			this.skipBtn.active = true;
		} else {
			this.skipBtn.active = false;
		}
	}
}
