import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { CreepLO } from "../../../config/CreepLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PublicPlayerInfo_PlayerInfo_S2C } from "../../../proxy/proto/PlayerInfoProto";
import { BuyChallengeCount_SeasonArena_C2S, Challenge_SeasonArena_C2S } from "../../../proxy/proto/SeasonArenaProto";
import { SeasonArenaProxy } from "../../../proxy/proxy/SeasonArenaProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { CommonBuyTimesData, CommonBuyTimesPanel } from "../../common/view/CommonBuyTimesPanel";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../../common/view/CommonStageInfoView";
import { HeroModule } from "../../hero/HeroModule";
import { PlayerHeadDataComponent, PlayerHeadInfo } from "../../player/PlayerHeadDataComponent";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { SeasonArenaModule } from "../SeasonArenaModule";
import { SeasonArenaChallengeItemVo } from "../vos/SeasonArenaChallengeItemVo";

const { ccclass, property } = cc._decorator;
@ccclass
export class SeasonArenaChallengeItem extends BaseComponent implements IListItem {
	index: number;

	@property(cc.Node)
	playerHead_node: cc.Node = undefined;

	@property(cc.Label)
	name_lb: cc.Label = undefined;

	@property(cc.Label)
	power_lb: cc.Label = undefined;

	@property(cc.Label)
	integral_lb: cc.Label = undefined;

	@property(GameSprite)
	icon: GameSprite = undefined;

	@property(CommonButtonComponent)
	challenge_Btn: CommonButtonComponent = undefined;

	@property(cc.Node)
	bg: cc.Node = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: SeasonArenaChallengeItemVo;
	public get data(): SeasonArenaChallengeItemVo {
		return this._data;
	}
	public set data(data: SeasonArenaChallengeItemVo) {
		this._data = data;
		this._dirty = true;
	}

	playerHead: PlayerHeadDataComponent = undefined;

	protected onLoad(): void { }

	onEnable() {
		this.playerHead = this.playerHead_node.getComponent(PlayerHeadDataComponent);
		this.challenge_Btn.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
		PlayerModule.Ins.addListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerInfoRHandler, this);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			// if (this._data.index % 2 == 0) {
			// 	this.bg.active = true;
			// } else {
			// 	this.bg.active = false;
			// }

			let playerHeadInfo: PlayerHeadInfo = {
				baseInfo: this.data.info.baseInfo,
			};
			this.playerHead.data = playerHeadInfo;

			this.name_lb.string = this.data.info.baseInfo.name;

			this.power_lb.string = i18n`${NumberFormatUtils.formatNumStyle1(this.data.info.baseInfo.fightCap)}`;

			// let costLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this.data.constCfg[0][0], this.data.constCfg[0][1]);
			// this.icon.source = costLoader.icon;

			this.integral_lb.string = `${this.data.info.grade}`;

			this.challenge_Btn.label.string = SeasonArenaModule.Ins.info.dailyCount > 0 ? i18n("挑 战") : i18n("免费挑战");
		}
	}

	onDisable() {
		this.playerHead = undefined;
		this.challenge_Btn.removeListener(BtnEventType.OnTouchEnd, this.onClick, this);
		PlayerModule.Ins.removeListener(PlayerModuleEventType.onPublicPlayerInfoR, this._onPublicPlayerInfoRHandler, this);
	}

	protected onDestroy(): void { }

	private onClick() {
		if (SeasonArenaModule.Ins.fighting) {
			return;
		}

		let loader = SeasonArenaModule.Ins.costLoader;
		if (SeasonArenaModule.Ins.info.dailyCount > 0 && loader.hasNum <= 0) {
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
			return;
		}

		if (SeasonArenaModule.Ins.isSkipBatle) {
			this._challenge();
		} else {
			PlayerModule.Ins.getPublicPlayerData(this._data.info.baseInfo.playerId, MODULE_Common_Enum.SeasonArena, 60, { playerId: this._data.info.baseInfo.playerId, moduleId: MODULE_Common_Enum.SeasonArena });
		}
	}

	private _onPublicPlayerInfoRHandler(target: PlayerModule, args: [PublicPlayerInfo_PlayerInfo_S2C, { playerId: number; moduleId: number }]) {
		let playerInfo: PublicPlayerInfo_PlayerInfo_S2C = args[0];
		let params: { playerId: number; moduleId: number } = args[1];

		if (!params || params.playerId != this._data.info.baseInfo.playerId || params.moduleId != MODULE_Common_Enum.SeasonArena) {
			return;
		}

		let heroList: Dictionary<number, Hero_GameDef_S2C> = new Dictionary<number, Hero_GameDef_S2C>();
		playerInfo.heroList?.forEach((heroInfo: Hero_GameDef_S2C) => {
			heroList.add(heroInfo.pos, heroInfo);
		});

		let data: ICommonStageInfoViewData = {
			heroList: heroList,
			fightCapacity: this._data.info.baseInfo.fightCap,
			rewardList: [],
			titleStr: i18n("挑战信息"),
			isNoShowReward: true,
			isShowFormationBtn: true,
			// formationModuleId: MODULE_Common_Enum.SeasonArena,
			challengeCB: () => {
				this._challenge();
				return true;
			},
		};
		UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
	}

	private _challenge(): void {
		SeasonArenaModule.Ins.fighting = true;

		let c2s: Challenge_SeasonArena_C2S = new Challenge_SeasonArena_C2S();
		c2s.targetId = this._data.info.baseInfo.playerId;
		SeasonArenaProxy.Ins.ChallengeRequest(c2s, []);
	}
}
