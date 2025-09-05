import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CanyonModule } from "./CanyonModule";
import { CanyonHeroBagView } from "./CanyonHeroBagView";
import { CommonModule } from "../common/CommonModule";
import { CanyonBuffListView } from "./CanyonBuffListView";
import { CanyonFormationView } from "./CanyonFormationView";
import { GameButton } from "../../extension/game/GameButton";
import { IBattleShellView } from "../battle/view/IBattleShellView";
import { BattleMgr } from "../battle/BattleMgr";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { BattleShellController } from "../battle/view/BattleShellController";
import { CanyonEventType } from "./types/CanyonEventType";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { CanyonLastestRewardInfo_Canyon_S2C, CanyonRewardType_Canyon_Enum, ReceiveRewards_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { SClientReward_GameDef_S2C, SReward_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { Mathf } from "../../extension/basecore/Mathf";
import { GameSprite } from "../../extension/game/GameSprite";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { EaseType } from "../../extension/view/types/EaseType";
import { List } from "../../extension/basecore/List";
import { CanyonSelectBuffView } from "./CanyonSelectBuffView";
import { CanyonSelectBuffViewVo } from "./vos/CanyonSelectBuffViewVo";

@RefClass
export class CanyonBattleView extends BaseView implements IBattleShellView {
	private _battle_layer: cc.Node;

	private back_btn: CommonButtonComponent;
	private pet_btn: GameButton;
	private formation_btn: GameButton;
	private talent_btn: GameButton;
	private sq_btn: GameButton;
	private sq_num_lb: cc.Label;
	private reward_btn: GameButton;
	private reward_num_lb: cc.Label;
	private other_btn: GameButton;
	private other_num_lb: cc.Label;
	private stage_lb: cc.Label;

	//
	private _module: CanyonModule = CanyonModule.Ins;

	private _shellController: BattleShellController;

	private _startPos: cc.Vec3 = cc.Vec3.ZERO;
	private _crystalMidPos: cc.Vec3 = cc.Vec3.ZERO;
	private _crystalEndPos: cc.Vec3 = cc.Vec3.ZERO;

	private _tweenNodes: List<cc.Node> = new List<cc.Node>();
	private _otherRewardNum: number = 0;
	private _normalRewardNum: number = 0;
	private _specialRewardNum: number = 0;

	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_battle_shell_view";
		this.alwaysCache = true;
		this.isOpaque = true;
	}

	onStartLoadResources(): void { }
	onFinishLoadResources(): void { }
	onBattleFrameShow(): void { }
	onBattleFrameHide(): void { }

	public init(root: cc.Node) {
		super.init(root);
		this._battle_layer = this.ResBase.getNode("battle_layer");
		this.back_btn = this.ResBase.getComponent("back_btn", CommonButtonComponent);
		this.pet_btn = this.ResBase.getComponent("pet_btn", GameButton);
		this.formation_btn = this.ResBase.getComponent("formation_btn", GameButton);
		this.talent_btn = this.ResBase.getComponent("talent_btn", GameButton);
		this.sq_btn = this.ResBase.getComponent("sq_btn", GameButton);
		this.sq_num_lb = this.ResBase.getComponent("sq_num_lb", cc.Label);
		this.reward_btn = this.ResBase.getComponent("reward_btn", GameButton);
		this.reward_num_lb = this.ResBase.getComponent("reward_num_lb", cc.Label);
		this.other_btn = this.ResBase.getComponent("other_btn", GameButton);
		this.other_num_lb = this.ResBase.getComponent("other_num_lb", cc.Label);
		this.stage_lb = this.ResBase.getComponent("stage_lb", cc.Label);

		let runtime = BattleMgr.Ins.getRuntime(EBattleType_Battle_Enum.EBattleTypeCanyon);
		this._shellController = new BattleShellController(runtime);
	}

	public initRunData() {
		super.initRunData();
		this._updateReward();

		this.stage_lb.string = i18n`第${this._module.stageInfo.stageId}波`;

		if (!UIMgr.Ins.isOpenAndShowed(CanyonSelectBuffView) && this._module.buffPool.length > 0) {
			let viewVo: CanyonSelectBuffViewVo = new CanyonSelectBuffViewVo();
			viewVo.isShowQuickSelectBtn = false;
			UIMgr.Ins.open(CanyonSelectBuffView, UILayerType.View, viewVo);
		}
	}

	protected addEvents() {
		super.addEvents();
		this.pet_btn.addListener(BtnEventType.OnTouchEnd, this._onPetBtnTouchEndHandler, this);
		this.back_btn.addListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.formation_btn.addListener(BtnEventType.OnTouchEnd, this._onFormationBtnTouchEndHandler, this);
		this.talent_btn.addListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);
		this.reward_btn.addListener(BtnEventType.OnTouchEnd, this._onRewardBtnTouchEndHandler, this);
		this.other_btn.addListener(BtnEventType.OnTouchEnd, this._onOtherRewardBtnTouchEndHandler, this);
		this.sq_btn.addListener(BtnEventType.OnTouchEnd, this._onSqBtnTouchEndHandler, this);

		CanyonModule.Ins.addListener(CanyonEventType.BattleStart, this.battleStart, this);
		// CanyonModule.Ins.addListener(CanyonEventType.rewardPlayDone, this._onRewardPlayDoneHandler, this);
		// CanyonModule.Ins.addListener(CanyonEventType.specialRewardPlayDone, this._onSpecialRewardPlayDone, this);
		CanyonModule.Ins.addListener(CanyonEventType.ReceiveRewardsRResponse, this._onReceiveRewardsRResponse, this);
		CanyonModule.Ins.addListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.BattleResultWin, this.onBattleWin, this);

		setTimeout(() => {
			this._shellController.link(this, this._battle_layer);
		}, 1);
	}

	protected removeEvents() {
		super.removeEvents();
		this.pet_btn.removeListener(BtnEventType.OnTouchEnd, this._onPetBtnTouchEndHandler, this);
		this.back_btn.removeListener(BtnEventType.OnTouchEnd, this._onBackBtnTouchEndHandler, this);
		this.formation_btn.removeListener(BtnEventType.OnTouchEnd, this._onFormationBtnTouchEndHandler, this);
		this.talent_btn.removeListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);
		this.reward_btn.removeListener(BtnEventType.OnTouchEnd, this._onRewardBtnTouchEndHandler, this);
		this.other_btn.removeListener(BtnEventType.OnTouchEnd, this._onOtherRewardBtnTouchEndHandler, this);
		this.sq_btn.removeListener(BtnEventType.OnTouchEnd, this._onSqBtnTouchEndHandler, this);

		CanyonModule.Ins.removeListener(CanyonEventType.BattleStart, this.battleStart, this);
		// CanyonModule.Ins.removeListener(CanyonEventType.rewardPlayDone, this._onRewardPlayDoneHandler, this);
		// CanyonModule.Ins.removeListener(CanyonEventType.specialRewardPlayDone, this._onSpecialRewardPlayDone, this);
		CanyonModule.Ins.removeListener(CanyonEventType.ReceiveRewardsRResponse, this._onReceiveRewardsRResponse, this);
		CanyonModule.Ins.removeListener(CanyonEventType.StageInfoUpdate, this._onStageInfoUpdateHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.BattleResultWin, this.onBattleWin, this);

		this._shellController.unlink(this, BattleMgr.Ins.liveRoot);
	}

	private onBattleWin(target: CanyonModule, args: any[]) {
		if (args == null && args.length < 2) return;

		// this._crystalEndPos = this.reward_btn.node.position;
		// this._crystalMidPos = cc.v3(this._crystalEndPos.x, this._startPos.y + 200);

		let rewards: CanyonLastestRewardInfo_Canyon_S2C = args[0];
		if (rewards == null) return;

		let startPos = args[1];
		if (rewards.rewards != null && rewards.rewards.rewards != null && rewards.rewards.rewards.length > 0) {
			this.createRewardIcon(rewards.rewards.rewards, startPos, this.reward_btn.node, this._onCrystalRewardPlayDoneHandler.bind(this));
		}

		if (rewards.specialRewards != null && rewards.specialRewards.rewards != null && rewards.specialRewards.rewards.length > 0) {
			this.createRewardIcon(rewards.specialRewards.rewards, startPos, this.sq_btn.node, this._onSpecialRewardPlayDone.bind(this));
		}

		if (rewards.extRewards != null && rewards.extRewards.rewards != null && rewards.extRewards.rewards.length > 0) {
			this.createRewardIcon(rewards.extRewards.rewards, startPos, this.other_btn.node, this._onOtherRewardPlayDoneHandler.bind(this));
		}
	}

	private createRewardIcon(rewards: List<SReward_GameDef_S2C>, startPos: cc.Vec3, target: cc.Node, donFun: (num: number) => void) {
		if (!rewards || rewards.length == 0) {
			return;
		}
		let sp = new cc.Node().addComponent(GameSprite);
		sp.node.scale = 1.2;
		sp.source = EntityDataLoader.Ins.getDataLoaderByTypeCode(rewards[0].type, rewards[0].code).icon;
		this._tweenNodes.add(sp.node);

		sp.node.position = this.root.convertToNodeSpaceAR(startPos);
		this.root.addChild(sp.node);

		cc.tween(sp.node)
			.to(0.5, { position: target.position, scale: 0.5 }, EaseUtils.GetEaseData(EaseType.OutCirc))
			.call(() => {
				sp.node.stopAllActions();
				sp.node.removeFromParent();
				sp.node.destroy();

				target.stopAllActions();
				cc.tween(target).to(0.2, { scale: 1.2 }, EaseUtils.GetEaseData(EaseType.OutCirc)).to(0.1, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutCirc)).start();

				let num = 0;
				rewards.forEach((r: SReward_GameDef_S2C) => {
					num += r.num;
				})

				donFun(num);
			})
			.start();
	}

	private stopAllTweens() {
		while (this._tweenNodes.length > 0) {
			let node = this._tweenNodes.removeAt(0);
			node.stopAllActions();
			node.destroy();
		}
	}

	/**
	 * 宠物
	 */
	private _onPetBtnTouchEndHandler() {
		UIMgr.Ins.open(CanyonHeroBagView, UILayerType.View);
	}

	/**
	 * 返回按钮
	 */
	private _onBackBtnTouchEndHandler() {
		if (CommonModule.Ins.state == MODULE_Common_Enum.Risk) {
			// 从挂机界面进来就回到挂机界面
		} else {
			CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
		}
		this.close();
	}

	/**
	 * 布阵
	 */
	private _onFormationBtnTouchEndHandler() {
		UIMgr.Ins.open(CanyonFormationView, UILayerType.View);
	}

	/**
	 * 获取普通奖励
	 */
	private _onRewardBtnTouchEndHandler() {
		if (this._module.stageInfo.rewards?.rewards?.length <= 0) {
			PopMgr.Ins.show(i18n("没有可领取的奖励"));
			return;
		}
		this._getReward(CanyonRewardType_Canyon_Enum.Zero);
	}

	/**
	 * 领取其他奖励
	 */
	private _onOtherRewardBtnTouchEndHandler() {
		if (this._module.stageInfo.extRewards?.rewards?.length <= 0) {
			PopMgr.Ins.show(i18n("没有可领取的奖励"));
			return;
		}
		this._getReward(CanyonRewardType_Canyon_Enum.Ext);
	}

	/**
	 * 获取特殊奖励
	 */
	private _onSqBtnTouchEndHandler() {
		if (this._module.stageInfo.specialRewards?.rewards?.length <= 0) {
			PopMgr.Ins.show(i18n("没有可领取的奖励"));
			return;
		}
		this._getReward(CanyonRewardType_Canyon_Enum.Special);
	}

	private _onStageInfoUpdateHandler() {
		this.stage_lb.string = i18n`第${this._module.stageInfo.stageId}波`;
	}

	/**
	 * 通过获取类型，获取挑战奖励
	 * @param type
	 */
	private _getReward(type: CanyonRewardType_Canyon_Enum) {
		let c2s: ReceiveRewards_Canyon_C2S = new ReceiveRewards_Canyon_C2S();
		c2s.rewardType = type;
		CanyonProxy.Ins.ReceiveRewardsRequest(c2s, [c2s]);
	}

	/**
	 * 天赋(buff)
	 */
	private _onTalentBtnTouchEndHandler() {
		if (CanyonModule.Ins.buffList.length > 0) {
			UIMgr.Ins.open(CanyonBuffListView, UILayerType.View);
		} else {
			PopMgr.Ins.show(i18n("暂无相关增益天赋"));
		}
	}

	private battleStart() {
		if (this._shellController) {
			this._shellController.start();
		}
	}

	/**
	 * 普通奖励飘完
	 * @param target
	 * @param num
	 */
	private _onCrystalRewardPlayDoneHandler(num: number) {
		// let originNum = Number(this.reward_num_lb.string.slice(1));
		this._normalRewardNum += num;
		this.reward_num_lb.string = "x" + this._normalRewardNum;

		if (this._normalRewardNum > 0) {
			this.reward_btn.node.active = true;
		}
	}

	/**
	 * 其他奖励飘完
	 * @param target
	 * @param num
	 */
	private _onOtherRewardPlayDoneHandler(num: number) {
		// let originNum = Number(this.reward_num_lb.string.slice(1));
		this._otherRewardNum += num;
		this.other_num_lb.string = "x" + this._otherRewardNum;

		if (this._otherRewardNum > 0) {
			this.other_btn.node.active = true;
		}
	}

	/**
	 * 特殊奖励飘完
	 * @param target
	 * @param args
	 */
	private _onSpecialRewardPlayDone(num: number) {
		this._specialRewardNum += num;
		this.sq_num_lb.string = "x" + this._specialRewardNum;

		if (this._specialRewardNum > 0) {
			this.sq_btn.node.active = true;
		}
	}

	/**
	 * 领取奖励回调
	 */
	private _onReceiveRewardsRResponse(target: CanyonModule, args: [ReceiveRewards_Canyon_C2S, SClientReward_GameDef_S2C]) {
		// let c2s: ReceiveRewards_Canyon_C2S = args[0];
		// let clientReward: SClientReward_GameDef_S2C = args[1];

		// if (clientReward == null) return;

		// if (c2s.rewardType == CanyonRewardType_Canyon_Enum.Special) {
		// 	// 领取特殊奖励
		// 	let viewVo: CanyonMagicalListViewVo = {
		// 		clientReward: clientReward,
		// 	};
		// 	UIMgr.Ins.open(CanyonMagicalListView, UILayerType.View, viewVo);
		// } else if (c2s.rewardType == CanyonRewardType_Canyon_Enum.Zero || c2s.rewardType == CanyonRewardType_Canyon_Enum.Total) {
		// 	// 领取普通奖励
		// 	EntityDataParser.Ins.handleClientRewardAndCost(clientReward, null, false);
		// }
		this._updateReward();
	}

	public updateView(args?: any) {
		super.updateView(args);
	}

	/**
	 * 获取奖励按钮位置
	 * @returns
	 */
	public getRrewardBtnPos() {
		return this.reward_btn?.node.convertToWorldSpaceAR(cc.Vec3.ZERO) || cc.Vec3.ZERO;
	}

	/**
	 * 获取普通奖励按钮位置
	 * @returns
	 */
	public getSpecialRewardBtnPos() {
		return this.sq_btn?.node.convertToWorldSpaceAR(cc.Vec3.ZERO) || cc.Vec3.ZERO;
	}

	/**
	 * 获取天赋按钮位置
	 * @returns
	 */
	public getTalentBtnPos() {
		return this.talent_btn?.node.convertToWorldSpaceAR(cc.Vec3.ZERO) || cc.Vec3.ZERO;
	}

	/**
	 * 更新奖励显示
	 */
	private _updateReward() {
		// 初始化普通奖励数量显示
		// let curRewardNum = 0;
		// this._module.lastestRewardInfo.rewards.forEach((reward: SReward_GameDef_S2C) => {
		// 	curRewardNum += reward.num;
		// });

		let normalRewardNum = 0;
		this._module.stageInfo?.rewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			// for (let i = 0, lenI = this._module.fixedRewardDic.length; i < lenI; i++) {
			// 	let typeInfoDic = this._module.fixedRewardDic.getValueByIndex(i);
			// 	let found = false;

			// 	for (let j = 0, lenJ = typeInfoDic.length; j < lenJ; j++) {
			// 		let type = typeInfoDic.getKeyByIndex(j);
			// 		let codeList = typeInfoDic.getValueByIndex(j);
			// 		if (reward.type == type && codeList.contains(reward.code)) {
			// 			if (i == 0) {
			// 				normalRewardNum += reward.num;
			// 			} else {
			// 				otherRewardNum += reward.num;
			// 			}
			// 			found = true;
			// 			break;
			// 		}
			// 	}

			// 	if (found) {
			// 		break;
			// 	}
			// }
			normalRewardNum += reward.num;
		});

		this._normalRewardNum = Mathf.clamp(normalRewardNum, 0, Number.MAX_VALUE);
		if (this._normalRewardNum > 0) {
			this.reward_btn.node.active = true;
			this.reward_num_lb.string = "x" + this._normalRewardNum;
		} else {
			this.reward_btn.node.active = false;
		}

		let otherRewardNum = 0;
		this._module.stageInfo?.extRewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			otherRewardNum += reward.num;
		});

		this._otherRewardNum = Mathf.clamp(otherRewardNum, 0, Number.MAX_VALUE);
		if (this._otherRewardNum > 0) {
			this.other_btn.node.active = true;
			this.other_num_lb.string = "x" + this._otherRewardNum;
		} else {
			this.other_btn.node.active = false;
		}

		// 初始化特殊奖励数量显示
		let curSpecialRewardNum = 0;
		this._module.stageInfo.lastestRewardInfo?.specialRewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			curSpecialRewardNum += reward.num;
		});

		let allSpecialRewardNum = 0;

		this._module.stageInfo?.specialRewards?.rewards?.forEach((reward: SReward_GameDef_S2C) => {
			allSpecialRewardNum += reward.num;
		});

		this._specialRewardNum = Mathf.clamp(allSpecialRewardNum - curSpecialRewardNum, 0, Number.MAX_VALUE);
		if (this._specialRewardNum > 0) {
			this.sq_btn.node.active = true;
			this.sq_num_lb.string = "x" + this._specialRewardNum;
		} else {
			this.sq_btn.node.active = false;
		}
	}

	protected onClose(): void {
		this.stopAllTweens();
		super.onClose();
	}

	public destroy() {
		if (this._shellController) {
			this._shellController.clear(true);
		}
		this._shellController = undefined;
		super.destroy();
	}
}
