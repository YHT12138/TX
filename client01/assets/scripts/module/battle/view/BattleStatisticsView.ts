import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { EBattleResult_Battle_Enum, EBattleSide_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { CommonModule } from "../../common/CommonModule";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { BattleCampPosType } from "../define/BattleClientDef";
import { BattleUtils } from "../utils/BattleUtils";
import { BattleStatisticsItemVo } from "../vos/BattleStatisticsItemVo";
import { BattleVo } from "../vos/BattleVo";

export interface IBattleStatisticsViewData {
	// 战报数据
	battleVo: BattleVo;
	// 点击战斗数据中某个英雄
	clickItemCb?: (battleVo: BattleVo, itemVo: BattleStatisticsItemVo) => void;
}

@RefClass
export class BattleStatisticsView extends BasePanel {
	private bg_result1!: GameSprite;
	private ScrollView1!: ListView;
	private player_head_1: PlayerHeadDataComponent;
	private img_avatar_1: GameSprite;
	private name_lb_1: cc.Label;
	private result_lb_1: cc.Label;

	private bg_result2!: GameSprite;
	private ScrollView2!: ListView;
	private player_head_2: PlayerHeadDataComponent;
	private img_avatar_2: GameSprite;
	private name_lb_2: cc.Label;
	private result_lb_2: cc.Label;

	private params: IBattleStatisticsViewData;
	public data: BattleStatisticsItemVo[][];
	private isWin: number[] = [];

	constructor() {
		super();
		this.skinName = "battle/prefabs/view/BattleStatisticsSkin";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.img_avatar_1 = this.ResBase.getComponent("img_avatar_1", GameSprite) as GameSprite;
		this.name_lb_1 = this.ResBase.getComponent("name_lb_1", cc.Label) as cc.Label;
		this.result_lb_1 = this.ResBase.getComponent("result_lb_1", cc.Label) as cc.Label;
		this.bg_result1 = this.ResBase.getComponent("bg_result1", GameSprite) as GameSprite;
		this.ScrollView1 = this.ResBase.getComponent("ScrollView1", ListView) as ListView;
		this.player_head_1 = this.ResBase.getComponent("player_head_1", PlayerHeadDataComponent) as PlayerHeadDataComponent;

		this.img_avatar_2 = this.ResBase.getComponent("img_avatar_2", GameSprite) as GameSprite;
		this.name_lb_2 = this.ResBase.getComponent("name_lb_2", cc.Label) as cc.Label;
		this.result_lb_2 = this.ResBase.getComponent("result_lb_2", cc.Label) as cc.Label;
		this.bg_result2 = this.ResBase.getComponent("bg_result2", GameSprite) as GameSprite;
		this.ScrollView2 = this.ResBase.getComponent("ScrollView2", ListView) as ListView;
		this.player_head_2 = this.ResBase.getComponent("player_head_2", PlayerHeadDataComponent) as PlayerHeadDataComponent;
	}

	protected addEvents() {
		super.addEvents();
		CommonModule.Ins.addListener(CommonModuleEventType.OnClickBattleStatisticItem, this._onOnClickBattleStatisticItemHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		CommonModule.Ins.removeListener(CommonModuleEventType.OnClickBattleStatisticItem, this._onOnClickBattleStatisticItemHandler, this);
	}

	/**
	 * 点击某个英雄回调
	 * @param target
	 * @param args
	 * @returns
	 */
	private _onOnClickBattleStatisticItemHandler(target: CommonModule, args: [BattleStatisticsItemVo]) {
		let itemVo = args[0];
		if (!itemVo) {
			return;
		}

		let clickItemCb = this.params.clickItemCb;
		if (!clickItemCb) {
			return;
		}

		clickItemCb(this.params.battleVo, itemVo);
	}

	public updateView(data: IBattleStatisticsViewData) {
		super.updateView(data);
		this.params = data;
		this.params.battleVo = this.params.battleVo;
		this.updateInfo();
	}

	public updateInfo() {
		let entityResult = this.params.battleVo.entityResults;
		this.data = [];
		this.isWin = [];

		//判断阵容显示位置类型
		let campPosChanged = BattleUtils.isBattleCampPosChanged(this.params.battleVo);

		let numIndex0 = 0;
		let numIndex1 = 1;
		if(campPosChanged){
			numIndex0 = 1;
			numIndex1 = 0;
		}
		
		//玩家信息
		let teamInfo1 = this.params.battleVo.teams.get(numIndex0);
		if (teamInfo1) {
			if (teamInfo1.baseInfo) {
				this.player_head_1.data = { playerId: teamInfo1.baseInfo.playerId, baseInfo: teamInfo1.baseInfo, useAutoCB: this.clickHeadInfo.bind(this, numIndex0) };
			} else {
				let t = BattleUtils.getTeamInfo(teamInfo1, BattleCampPosType.Left);
				this.img_avatar_1.source = t.avatar;
				this.name_lb_1.string = t.name;
				this.player_head_2.data = { useAutoCB: this.clickHeadInfo.bind(this, numIndex0) };
			}
		}
		let teamInfo2 = this.params.battleVo.teams.get(numIndex1);
		if (teamInfo2) {
			if (teamInfo2.baseInfo) {
				this.player_head_2.data = { playerId: teamInfo2.baseInfo.playerId, baseInfo: teamInfo2.baseInfo, useAutoCB: this.clickHeadInfo.bind(this, numIndex1) };
			} else {
				let t = BattleUtils.getTeamInfo(teamInfo2, BattleCampPosType.Right);
				this.img_avatar_2.source = t.avatar;
				this.name_lb_2.string = t.name;
				this.player_head_2.data = { useAutoCB: this.clickHeadInfo.bind(this, numIndex1) };
			}
		}

		if (this.params.battleVo.result == EBattleResult_Battle_Enum.EBattleResultWin) {
			this.isWin = [numIndex0, numIndex1];
		} else if (this.params.battleVo.result == EBattleResult_Battle_Enum.EBattleResultDraw) {
			this.isWin = [0, 0];
		} else {
			this.isWin = [numIndex1,numIndex0];
		}

		for (let i = 0; i < this.params.battleVo.teams.length; i++) {
			const team = this.params.battleVo.teams.get(i);

			let list: BattleStatisticsItemVo[] = [];

			for (let j = 0; j < team.entities.length; j++) {
				let entity = team.entities.get(j);

				list.push({
					index: j,
					entityId: entity.entityId,
					heroCode: entity.code,
					heroLevel: entity.level,
					totalHurt: 0,
					totalCure: 0,
					totalInjury: 0,
					maxHurt: 0,
					maxCure: 0,
					maxInjury: 0,
					dermaCode: entity.dermaCode
				});

				for (let k = 0; k < entityResult.length; k++) {
					const item = entityResult.get(k);
					if (item.entityId == list[list.length - 1].entityId) {
						list[list.length - 1].totalHurt = item.totalHurt;
						list[list.length - 1].totalCure = item.totalCure;
						list[list.length - 1].totalInjury = item.totalInjury;
						break;
					}
				}
			}

			let destiny = team.destiny
			if(destiny){
				let avatarCode = destiny.dermaCode > 0 ? destiny.dermaCode: 10001;
				list.push({
					index: team.entities.length,
					entityId: destiny.entityId,
					heroCode: 0,
					heroLevel: destiny.level,
					totalHurt: 0,
					totalCure: 0,
					totalInjury: 0,
					maxHurt: 0,
					maxCure: 0,
					maxInjury: 0,
					dermaCode: avatarCode
				});
	
				for (let k = 0; k < entityResult.length; k++) {
					const item = entityResult.get(k);
					if (item.entityId == list[list.length - 1].entityId) {
						list[list.length - 1].totalHurt = item.totalHurt;
						list[list.length - 1].totalCure = item.totalCure;
						list[list.length - 1].totalInjury = item.totalInjury;
						break;
					}
				}
			}



			let maxHurt = 0;
			let maxCure = 0;
			let maxInjury = 0;

			for (let k = 0; k < list.length; k++) {
				const item = list[k];
				maxHurt = Math.max(item.totalHurt || 0, maxHurt);
				maxCure = Math.max(item.totalCure || 0, maxCure);
				maxInjury = Math.max(item.totalInjury || 0, maxInjury);
			}

			for (let k = 0; k < list.length; k++) {
				let item = list[k];
				item.maxHurt = maxHurt;
				item.maxCure = maxCure;
				item.maxInjury = maxInjury;
			}

			list.sort((a: any, b: any) => {
				return a.entityId - b.entityId;
			});
			this.data[i] = list;
		}

		let resImage = ["battle/ui3/jjc_img_shenglitiao", "battle/ui3/jjc_img_shibaitiao"];
		let resultTipInfo = [
			{ color: 0xf1f1f1, content: i18n("胜利") },
			{ color: 0xf1f1f1, content: i18n("失败") },
		];
		this.bg_result1.source = resImage[this.isWin[0]];
		this.result_lb_1.string = resultTipInfo[this.isWin[0]].content;
		this.result_lb_1.node.color = ColorUtils.hexToCCColor(resultTipInfo[this.isWin[0]].color);
		this.ScrollView1.dataProvider = this.data[0];

		this.bg_result2.source = resImage[this.isWin[1]];
		this.result_lb_2.string = resultTipInfo[this.isWin[1]].content;
		this.result_lb_2.node.color = ColorUtils.hexToCCColor(resultTipInfo[this.isWin[1]].color);
		this.ScrollView2.dataProvider = this.data[1];
	}

	private clickHeadInfo(team: number) {
		// 策划说不弹出详情
		return;

		// let teamInfo1 = this.result.teams.get(team);
		// if (!teamInfo1?.baseInfo) {
		// 	return;
		// }

		// let id = teamInfo1.baseInfo.playerId;
		// if (!id) {
		// 	return;
		// }

		// this.close();
		// if (id != PlayerModule.Ins.playerInfo.playerId) {
		// 	JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, id);
		// } else {
		// 	JumpMgr.Ins.jumpTo(PlayerInfoPanel);
		// }
	}
}
