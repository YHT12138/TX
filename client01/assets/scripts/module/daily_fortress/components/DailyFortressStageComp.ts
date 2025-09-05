import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DailyFortressStageCompVo } from "../vos/DailyFortressStageCompVo";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { DailyFortressProxy } from "../../../proxy/proxy/DailyFortressProxy";
import { Challenge_DailyFortress_C2S, Sweep_DailyFortress_C2S } from "../../../proxy/proto/DailyFortressProto";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HangUpModule } from "../../hangup/HangUpModule";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../../common/view/CommonStageInfoView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { HeroModule } from "../../hero/HeroModule";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { DailyFortressModule } from "../DailyFortressModule";
import { DailyFortressRewardComp } from "./DailyFortressRewardComp";
import { DailyFortressRewardCompVo } from "../vos/DailyFortressRewardCompVo";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";

const { ccclass, property } = cc._decorator;
@ccclass
export class DailyFortressStageComp extends BaseComponent implements IListItem {
	index: number;
	isSelect?: boolean;

	@property(GameSprite)
	stage_icon: GameSprite = undefined;

	@property(cc.Label)
	stage_name_lb: cc.Label = undefined;

	@property(CommonButtonComponent)
	stage_help_btn: CommonButtonComponent = undefined;

	@property(ListView)
	reward_list: ListView = undefined;

	@property(cc.Node)
	recommend_img: cc.Node = undefined;

	@property(CommonButtonComponent)
	go_btn: CommonButtonComponent = undefined;

	@property(cc.Node)
	first_pass_img: cc.Node = undefined;

	@property(cc.Label)
	cond_tip_lb: cc.Label = undefined;

	// 脏数据标志
	private _dirty: boolean;
	// 数据
	private _data: DailyFortressStageCompVo;
	public get data(): DailyFortressStageCompVo {
		return this._data;
	}
	public set data(data: DailyFortressStageCompVo) {
		this._data = data;
		this._dirty = true;
	}

	private _recommendShakeTw: cc.Tween = undefined;

	protected onLoad(): void {
		this.reward_list.setItemComponent(DailyFortressRewardComp);
	}

	update() {
		if (this._dirty) {
			this._dirty = false;

			this.stage_icon.source = this.data.stageCfg.typeIcon ? `daily_fortress/ui/ui_atlas/${this.data.stageCfg.typeIcon}` : null;

			this.stage_name_lb.string = String(this.data.stageCfg.code%100);

			this.first_pass_img.active = !this.data.isPass;

			let rewardList: DailyFortressRewardCompVo[] = [];
			if (this.data.isPass) {
				this.data.stageCfg.commonReward.entites.getArray().forEach((loader: IEntityDataLoader) => {
					let vo = new DailyFortressRewardCompVo();
					vo.entityData = loader;
					vo.isShowPro = false;

					rewardList.push(vo);
				});
			} else {
				let firstReward: [[number, number, number, number]] = JSON.parse(this.data.stageCfg.firstReward);
				firstReward.forEach((reward: [number, number, number, number]) => {
					let entityData: IEntityData = {
						type: reward[0][0],
						code: reward[0][1],
						num: reward[0][2],
					};

					let vo = new DailyFortressRewardCompVo();
					vo.entityData = entityData;
					vo.isShowPro = reward[0][3] / 10000 < 1;

					rewardList.push(vo);
				});
			}

			this.reward_list.dataProvider = rewardList;

			if (this._data.recommend || (this._data.chapterCfg.stageL.length - 1 == this._data.index && this._data.isPass)) {
				this.recommend_img.active = true;
				this._recommendShakeTw?.start();
			} else {
				this.recommend_img.active = false;
				this._recommendShakeTw?.stop();
			}

			if (this.data.unlock) {
				this.cond_tip_lb.node.active = false;
				this.go_btn.btnColor = BTN_COLOR.TASK_DAILY;
				this.go_btn.label.string = this.data.isPass ? i18n("扫荡") : i18n("挑战");
			} else {
				this.go_btn.btnColor = BTN_COLOR.BAG_BLUE;
				this.go_btn.label.string = i18n("挑战");
				this.cond_tip_lb.node.active = true;

				if (this.data.index == 0) {
					this.cond_tip_lb.string = i18n`通过挂机${this.data.stageCfg.hangUpSystemId}关开启`;
				} else {
					if (this.data.stageCfg.hangUpSystemId >= HangUpModule.Ins.challengeInfo.sectionId) {
						this.cond_tip_lb.string = i18n`通过挂机${this.data.stageCfg.hangUpSystemId}关开启`;
					} else {
						this.cond_tip_lb.string = i18n`通关上一难度开启`;
					}
				}
			}
		}
	}

	onEnable() {
		this.go_btn.addListener(BtnEventType.OnTouchEnd, this._onGoBtnClickHandler, this);
		this.stage_help_btn.addListener(BtnEventType.OnTouchEnd, this._onStageHelpBtnClickHandler, this);

		this._recommendShakeTw = cc.tween(this.recommend_img).repeatForever(
			cc
				.tween(this.recommend_img)
				.repeat(3, cc.tween(this.recommend_img).to(0.1, { rotation: 5 }).to(0.1, { rotation: -5 }))
				.delay(0.4)
		);
	}

	onDisable() {
		this.go_btn.removeListener(BtnEventType.OnTouchEnd, this._onGoBtnClickHandler, this);
		this.stage_help_btn.removeListener(BtnEventType.OnTouchEnd, this._onStageHelpBtnClickHandler, this);

		if (this._recommendShakeTw) {
			this._recommendShakeTw.stop();
			this._recommendShakeTw = undefined;
		}
	}

	protected onDestroy(): void {}

	private _onGoBtnClickHandler() {
		if (!this.data.unlock) {
			PopMgr.Ins.show(this.cond_tip_lb.string);
			return;
		}

		let module = DailyFortressModule.Ins;
		if (module.cTimes <= 0) {
			module.openBuyTimeView();
			return;
		}

		if (this.data.isPass) {
			// isPass为true表示是扫荡操作，直接展示奖励即可。
			let c2s: Sweep_DailyFortress_C2S = new Sweep_DailyFortress_C2S();
			c2s.chapterCode = this.data.chapterCfg.code;
			c2s.stageCode = this.data.stageCfg.code;
			c2s.times = 1;
			DailyFortressProxy.Ins.SweepRequest(c2s, [c2s]);
		} else {
			let c2s: Challenge_DailyFortress_C2S = new Challenge_DailyFortress_C2S();
			c2s.chapterCode = this.data.chapterCfg.code;
			c2s.stageCode = this.data.stageCfg.code;
			DailyFortressModule.Ins.ChallengeRequest(c2s, [c2s]);
		}
	}

	private _onStageHelpBtnClickHandler() {
		let creeps: Dictionary<number, string> = new Dictionary<number, string>();
		let fightCapacity = 0;
		let rewardList: IEntityData[] = [];

		for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; i++) {
			let creepTmp = this._data.stageCfg[`creep${i}`];
			creeps.add(i, creepTmp);
		}

		// fightCapacity = this._data.stageCfg.fightCapacity;

		// if (this.data.isPass) {
		// 	rewardList = this.data.stageCfg.commonReward.entites.getArray();
		// } else {
		// 	let firstReward: [[number, number, number, number]] = JSON.parse(this.data.stageCfg.firstReward);
		// 	firstReward.forEach((reward: [number, number, number, number]) => {
		// 		let entityData: IEntityData = {
		// 			type: reward[0][0],
		// 			code: reward[0][1],
		// 			num: reward[0][2],
		// 		};
		// 		rewardList.push(entityData);
		// 	});
		// }

		let data: ICommonStageInfoViewData = {
			creeps: creeps,
			fightCapacity: fightCapacity,
			rewardList: rewardList,
			isNoShowBottom: true,
		};
		UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
	}
}
