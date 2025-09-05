/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-08-31 11:00:12
 * @LastEditors: yf
 * @LastEditTime: 2021-11-18 14:40:36
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { CreepLO } from "../../../config/CreepLO";
import { HeroLO } from "../../../config/HeroLO";
import { UnlockLO } from "../../../config/UnlockLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EBattleSide_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum, UnlockType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import BattelFormation from "../../battle/component/ui/BattelFormation";
import { BattlePlayerAvatar } from "../../battle/component/ui/BattlePlayerAvatar";
import { BattleTeamData } from "../../battle/data/BattleDataDefine";
import { BattleUtils } from "../../battle/utils/BattleUtils";
import { HeroFormationView } from "../../hero/HeroFormationView";
import { HeroModule } from "../../hero/HeroModule";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { IEntityData } from "../entites/base/IEntityData";
import { EntityDataLoader } from "../entites/EntityDataLoader";
import { HeroDataLoader } from "../entites/loader/HeroDataLoader";

export interface CommonBattleChallengeViewData {
	rewards: Array<Array<number>>;
	enemy: {
		type: EEntityType_Common_Enum;

		info?: PublicPlayerInfo_PlayerInfo_S2C;

		creeps?: Array<Array<number>>;
		fightCap?: number;
		positionType?: number;
	};
	onFightCB: Function;
	// 是否显示奖励数量
	showRewardNum?: boolean;

	/**关卡，传递则标题显示第n关 */
	stageNum?: number;

	// 标题图片
	titleRes?: string;

	// 奖励提示语
	rewardTip?: string;

	// 底部提示语(富文本)
	bottomTip?: string;
}
@RefClass
export class CommonBattleChallengeView extends BasePanel {
	private _root_node: cc.Node;
	private _fightButton: CommonButtonComponent;
	private _rewardGp: cc.Node;
	private _rewardListComp: ListView;

	private p1: BattlePlayerAvatar;
	private p2: BattlePlayerAvatar;
	private lb_fightCap1: cc.Label;
	private lb_fightCap2: cc.Label;

	private P1_node: BattelFormation;
	private P2_node: BattelFormation;

	private btn_buzhen: CommonButtonComponent;

	private _formationHaloItem1: HeroFormationHaloItemComp;
	private _formationHaloItem2: HeroFormationHaloItemComp;

	private _middleGroup: cc.Node;
	private _rightBtnsBg: GameSprite;
	private _leftBtnsBg: GameSprite;

	private _sp_title: cc.Node;
	private _titleStageNum: cc.Label;

	private _reward_tip_lb: cc.Label;
	private _bottom_tip_node: cc.Node;
	private _bottom_tip_richTxt: cc.RichText;

	private base_item_template: BaseItem;

	private params: CommonBattleChallengeViewData;
	constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common/advChallengeView");
	}

	public init(root: cc.Node) {
		super.init(root);
		this._root_node = this.ResBase.getNode("root_node");
		this._fightButton = this.ResBase.getComponent("fightButton", CommonButtonComponent);
		this.btn_buzhen = this.ResBase.getComponent("btn_buzhen", CommonButtonComponent);
		this.p1 = this.ResBase.getComponent("P1", BattlePlayerAvatar);
		this.p2 = this.ResBase.getComponent("P2", BattlePlayerAvatar);
		this.lb_fightCap1 = this.ResBase.getComponent("lb_fightCap1", cc.Label);
		this.lb_fightCap2 = this.ResBase.getComponent("lb_fightCap2", cc.Label);

		this.P1_node = this.ResBase.getComponent("P1_node", BattelFormation);
		this.P2_node = this.ResBase.getComponent("P2_node", BattelFormation);

		this._rewardGp = this.ResBase.getNode("rewardGp");
		// 初始化 奖励List
		this._rewardListComp = this.ResBase.getComponent("rewardList", ListView);
		this._rewardListComp.setItemComponent(BaseItem);

		this._formationHaloItem1 = this.ResBase.getComponent("formationHaloItem1", HeroFormationHaloItemComp);
		this._formationHaloItem2 = this.ResBase.getComponent("formationHaloItem2", HeroFormationHaloItemComp);

		this.base_item_template = this.ResBase.getComponent("base_item", BaseItem) as BaseItem;
		this.base_item_template.touchEnable = true;

		this._sp_title = this.ResBase.getNode("sp_title");
		this._titleStageNum = this.ResBase.getComponent("titleStageNum", cc.Label);

		this._middleGroup = this.ResBase.getNode("middleGroup");
		this._rightBtnsBg = this.ResBase.getComponent("rightBtnsBg", GameSprite);
		this._leftBtnsBg = this.ResBase.getComponent("btn_left", GameSprite);

		this._reward_tip_lb = this.ResBase.getComponent("reward_tip_lb", cc.Label);
		this._bottom_tip_node = this.ResBase.getNode("bottom_tip_node");
		this._bottom_tip_richTxt = this.ResBase.getComponent("bottom_tip_richTxt", cc.RichText);
	}

	public updateView(params: CommonBattleChallengeViewData) {
		super.updateView(params);
		this.params = params || this.params;

		this.updateFormation();
		this._updateTitle();
		this._updateReward();
		this._updateBottomTip();
	}


	private updateFormation() {
		this.updateSelfFormation();
		this.updateEnemyFormation();
	}

	updateSelfFormation() {
		let playerInfo = PlayerModule.Ins.playerInfo;
		let p1Info = new BattleTeamData();
		p1Info.initWidthPlayerInfo(playerInfo);
		this.p1.setData(p1Info);
		this.lb_fightCap1.string = playerInfo.fightCap.toString();
		//阵容
		let f1 = BattleUtils.getSelfBattleFormation();
		this.P1_node.data = f1;

		let formation1 = [];
		for (let i = 0; i < f1.list.length; i++) {
			let t = f1.list[i];
			formation1.push(t.code);
		}
		this._formationHaloItem1.setData({ codeList: formation1 });
	}

	updateEnemyFormation() {
		let p2Info = new BattleTeamData();
		// 敌人列表
		let enemyDataList: IEntityData[] = [];
		if (this.params.enemy.type == EEntityType_Common_Enum.EEntityTypeCreep) {
			let creeps: Array<Array<number>> = this.params.enemy.creeps;
			for (let i = 0, len = creeps.length; i < len; i++) {
				let creepCode = creeps[i][0];
				enemyDataList.push({ code: creepCode, type: EEntityType_Common_Enum.EEntityTypeCreep });

				let creepInfo = CreepLO.get(creepCode);
				if (i == 0) {
					let heroDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, creepInfo.heroId) as HeroDataLoader;
					//第一个做头像
					p2Info.level = creepInfo.level;
					p2Info.name = heroDataLoader.name;
					p2Info.avatar = heroDataLoader.icon;
				}
			}
			this.p2.setData(p2Info);
			this.lb_fightCap2.string = (this.params.enemy.fightCap || 0).toString();

			let f2 = BattleUtils.getBattleFormationByCreepsAndPositionType(creeps, EBattleSide_Battle_Enum.EBattleSideDefence, this.params.enemy.positionType);
			this.P2_node.data = f2;
			let formation2 = [];
			for (let i = 0; i < f2.list.length; i++) {
				let t = f2.list[i];
				formation2.push(t.code);
			}
			this._formationHaloItem2.setData({ codeList: formation2 });
		} else if (this.params.enemy.type == EEntityType_Common_Enum.EEntityTypePlayer) {
			p2Info.level = this.params.enemy.info.baseInfo.level;
			p2Info.name = this.params.enemy.info.baseInfo.name;
			p2Info.avatar = ResPathUtils.getShuzhiPath(this.params.enemy.info.baseInfo.avatar);
			this.p2.setData(p2Info);
			this.lb_fightCap2.string = this.params.enemy.info.baseInfo.fightCap.toString();

			let f2 = { list: [] };
			let formation2 = [];
			let heroList = this.params.enemy.info.heroList;
			if (heroList) {
				heroList.forEach((e) => {
					if (e.code) {
						f2.list.push({
							code: e.code,
							pos: e.pos - 1,
							level: e.level,
						});
						formation2.push(e.code);
					}
				});
			}
			this.P2_node.data = f2;
			this._formationHaloItem2.setData({ codeList: formation2 });
		}
	}

	/**更新标题 */
	private _updateTitle(): void {
		if (this.params?.stageNum) {
			this._sp_title.active = false;
			this._titleStageNum.node.parent.active = true;
			this._titleStageNum.string = this.params.stageNum.toString();
		} else {
			this._sp_title.active = true;
			this._titleStageNum.node.parent.active = false;
			let defalutTitleRes = "ui/battle/ui/zd_txt_tiaozhan";
			if (this.params?.titleRes) {
				defalutTitleRes = this.params.titleRes;
			}
			this._sp_title.getComponent(GameSprite).source = defalutTitleRes;
		}
	}

	/**更新奖励相关 */
	private _updateReward() {
		// 奖励列表，根据有无奖励显隐奖励列表
		let rewardDataList: IEntityData[] = [];
		let rewards: Array<Array<number>> = this.params.rewards;
		if (rewards?.length > 0) {
			for (let i = 0, len = rewards.length; i < len; i++) {
				let reward = rewards[i];
				rewardDataList.push({ code: Number(reward[1]), type: Number(reward[0]), num: Number(reward[2]) });
			}
			this._rewardListComp.dataProvider = rewardDataList;

			// 是否奖励数量
			if (this.params.showRewardNum === false) {
				this.base_item_template.isShowNumLabel = false;
				// this.base_item_template.num.node.removeFromParent();
				// this.base_item_template.num = null;
			}
			this._rewardGp.active = true;
		} else {
			this._rewardGp.active = false;
		}

		let defaultRewardTip = i18n("奖\n励");
		if (this.params?.rewardTip) {
			defaultRewardTip = this.params?.rewardTip;
		}
		this._reward_tip_lb.string = defaultRewardTip;
	}

	/**更新底部富文本提示语 */
	private _updateBottomTip() {
		if (!this.params?.bottomTip) {
			this._bottom_tip_node.active = false;
			return;
		}

		this._bottom_tip_node.active = true;
		this._bottom_tip_richTxt.string = this.params.bottomTip;
	}

	/**
	 * 点击“战斗”按钮回调
	 */
	private _onClickFightButtonHandle() {
		if (this.params.onFightCB) {
			this.params.onFightCB();
			this.close();
		}
	}


	private onClickFormationView() {
		UIMgr.Ins.open(HeroFormationView, UILayerType.View, []);
	}

	protected addEvents() {
		super.addEvents();
		this._fightButton.addListener(BtnEventType.OnTouchTap, this._onClickFightButtonHandle, this);
		this.btn_buzhen.addListener(BtnEventType.OnTouchTap, this.onClickFormationView, this);
		HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateSelfFormation, this);
	}

	protected removeEvents() {
		super.removeEvents();

		this._fightButton.removeListener(BtnEventType.OnTouchTap, this._onClickFightButtonHandle, this);
		this.btn_buzhen.removeListener(BtnEventType.OnTouchTap, this.onClickFormationView, this);
		HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateSelfFormation, this);
		this.params = undefined;
	}
}
