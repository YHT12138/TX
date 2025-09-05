/*
 * @Author: yg
 * @Date: 2022/05/11
 * @Description: 通用关卡预览界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { CreepLO } from "../../../config/CreepLO";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BattleFormationComponent } from "../../battleFormation/components/BattleFormationComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroModule } from "../../hero/HeroModule";
import { HeroFormationViewHeroFormationItemComponent, IHeroFormationViewHeroFormationItemComponentData } from "../../hero/items/HeroFormationViewHeroFormationItemComponent";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { ColorCostBtnComponent } from "../component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../component/CommonButtonComponent";

export interface ICommonStageInfoViewData {
	/**怪物 */
	creeps?: Dictionary<number, string>;
	// 英雄列表
	heroList?: Dictionary<number, Hero_GameDef_S2C>;
	/**奖励 */
	rewardList: IEntityData[];
	/**怪物战力 */
	fightCapacity?: number;
	/**点击挑战按钮回调，返回是否关闭界面 */
	challengeCB?: () => boolean;
	/**挑战按钮显示信息 */
	challengeBtnInfo?: { costIcon?: string; costTxt?: string; btnTxt?: string };
	/**奖励列表标题文本 */
	rewardTitle?: string;
	/**标题文本 */
	titleStr?: string;
	// 是否不显示top部分
	isNoShowTop?: boolean;
	// 是否不显示bottom部分
	isNoShowBottom?: boolean;
	// 是否不显示奖励
	isNoShowReward?: boolean;
	// 是否不显示战力
	isNoShowFightCap?: boolean;
	// 是否显示布阵按钮
	isShowFormationBtn?: boolean;
	// 是否显示打开挑战记录列表按钮
	isShowChallengeListBtn?: boolean;
	// 点击挑战列表按钮回调
	clickChalListBtnCb?: () => void;
	/**布阵模块id */
	formationModuleId?: MODULE_Common_Enum;
	// 是否显示关卡信息按钮，默认不显示
	isShowLevelInfoBtn?: boolean
	/**自定义点击布阵按钮回调 */
	customClickFormationFunc?: () => any;

	//不点击挑战，界面关闭触发
	viewCloseFun?: Function
}

@RefClass
export class CommonStageInfoView extends BasePanel {
	private _posComps: HeroFormationViewHeroFormationItemComponent[];
	private _fightNum: cc.Label;
	private _rewardList: ListView;
	private _challengeBtn: ColorCostBtnComponent;
	private _rewardTitle: cc.Label;
	private bottom: cc.Node;
	private top: cc.Node;
	private content_node: cc.Node;
	private reward_gp: cc.Node;
	private fightBg: cc.Node;
	private bottom_btn_gp: cc.Node;
	private title_lb: cc.Label;
	private openChalListViewBtn: CommonButtonComponent;
	private _battleFormationComponent: BattleFormationComponent;

	private _param: ICommonStageInfoViewData;

	public constructor() {
		super();
		this.skinName = ResPathUtils.getPrefabPath("view/common/common_stage_info_view");
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._posComps = [];
		for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; ++i) {
			let comp = this.ResBase.getComponent("pos" + i, HeroFormationViewHeroFormationItemComponent);
			comp.flipX = true;
			this._posComps.push(comp);
		}
		this._fightNum = this.ResBase.getComponent("fightNum", cc.Label);
		this._rewardList = this.ResBase.getComponent("rewardList", ListView);
		this._rewardList.setItemComponent(BaseItem);
		this._challengeBtn = this.ResBase.getComponent("challengeBtn", ColorCostBtnComponent);
		this._rewardTitle = this.ResBase.getComponent("rewardTitle", cc.Label);
		this.content_node = this.ResBase.getNode("content_node");
		this.bottom = this.ResBase.getNode("bottom");
		this.top = this.ResBase.getNode("top");
		this.reward_gp = this.ResBase.getNode("reward_gp");
		this.fightBg = this.ResBase.getNode("fightBg");
		this.bottom_btn_gp = this.ResBase.getNode("bottom_btn_gp");
		this.title_lb = this.ResBase.getComponent("title_lb", cc.Label);
		this.openChalListViewBtn = this.ResBase.getComponent("openChalListViewBtn", CommonButtonComponent);
		this._battleFormationComponent = this.ResBase.getComponent("battleFormationComponent", BattleFormationComponent);
	}

	protected addEvents(): void {
		super.addEvents();
		this._challengeBtn.addListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);
		this.openChalListViewBtn.addListener(BtnEventType.OnTouchTap, this._onOpenChalListViewBtnTouchEndHandler, this);
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._challengeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickChallengeBtn, this);
		this.openChalListViewBtn.removeListener(BtnEventType.OnTouchTap, this._onOpenChalListViewBtnTouchEndHandler, this);
	}

	public updateView(arg?: ICommonStageInfoViewData): void {
		super.updateView(arg);
		if (!arg) return;
		this._param = arg;

		if (arg.isNoShowTop) {
			this.top.active = false;
		} else {
			this.top.active = true;
			// 阵容
			for (let i = 1; i <= HeroModule.Ins.MaxFormationNum; i++) {
				let info: IHeroFormationViewHeroFormationItemComponentData = {
					hero: {
						code: 0,
						level: 0,
						sectionLevel: 0,
						dermaCode: 0,
					},
				};

				if (arg.creeps) {
					let creep = arg.creeps.getValue(i);
					if (creep && creep != "") {
						let creepCode: number = JSON.parse(creep)[0];
						let creepInfo = CreepLO.get(creepCode);
						info.hero.code = creepInfo.heroId;
						info.hero.level = creepInfo.level;
						info.hero.sectionLevel = HeroUtils.getHeroSectionByLevel(creepInfo.level);
					} else {
					}
				} else if (arg.heroList) {
					let hero = arg.heroList.getValue(i);
					if (hero) {
						info.hero.code = hero.code;
						info.hero.level = hero.level;
						info.hero.sectionLevel = hero.sectionLevel;
						info.hero.dermaCode = hero.dermaCode;
					} else {
					}
				}

				if (info.hero.code != 0) {
					this._posComps[i - 1].setData(info);
				} else {
					this._posComps[i - 1].setData({});
				}
			}

			this.title_lb.string = arg.titleStr ?? i18n("关卡信息");
		}

		if (arg.isNoShowBottom) {
			this.bottom.active = false;
		} else {
			this.bottom.active = true;

			// 战力
			if (arg.isNoShowFightCap) {
				this.fightBg.active = false;
			} else {
				this.fightBg.active = true;
				this._fightNum.string = NumberFormatUtils.formatNumStyle1(arg.fightCapacity);
			}

			// 奖励
			if (arg.isNoShowReward) {
				this.reward_gp.active = false;
			} else {
				this.reward_gp.active = true;
				this._rewardList.dataProvider = arg.rewardList;
				this._rewardTitle.string = arg.rewardTitle ?? i18n("通关奖励");
			}

			// 按钮
			let showChallengeBtn = !!arg.challengeCB;
			this._challengeBtn.node.active = showChallengeBtn;
			if (showChallengeBtn) {
				let showCost = arg.challengeBtnInfo?.costIcon && arg.challengeBtnInfo?.costIcon;
				if (showCost) {
					this._challengeBtn.costIcon.source = arg.challengeBtnInfo.costIcon;
					this._challengeBtn.costNum.string = arg.challengeBtnInfo.costTxt;
				} else {
					this._challengeBtn.cost = undefined;
				}
				this._challengeBtn.string = arg.challengeBtnInfo?.btnTxt ?? i18n("挑 战");
			}

			if (arg.isShowFormationBtn) {
				this._battleFormationComponent.node.active = true;
				this._battleFormationComponent.moduleId = arg.formationModuleId;
				this._battleFormationComponent.setCustomClickFunc(arg.customClickFormationFunc);
			} else {
				this._battleFormationComponent.node.active = false;
			}

			if (!showChallengeBtn && !arg.isShowFormationBtn) {
				this.bottom_btn_gp.active = false;
			} else {
				this.bottom_btn_gp.active = true;
			}
		}

		if (arg.isShowChallengeListBtn) {
		} else {
		}

		this.openChalListViewBtn.node.active = !!arg?.isShowLevelInfoBtn;

		// 更新背景高度
		TimeMgr.Ins.callFew(() => {
			if (!this.content_node) {
				return;
			}

			let bottomLayout = this.bottom.getComponent(cc.Layout);
			bottomLayout?.updateLayout();

			let topLayout = this.top.getComponent(cc.Layout);
			topLayout?.updateLayout();

			TimeMgr.Ins.callFew(() => {
				if (!this.content_node) {
					return;
				}

				let contentLayout = this.content_node.getComponent(cc.Layout);
				contentLayout?.updateLayout();

				this.root.height = this.content_node.height + 140;
			});
		});
	}

	private _onClickChallengeBtn(): void {
		let needClose = true;
		if (this._param?.challengeCB) {
			needClose = !!this._param.challengeCB();
		}

		if (needClose) {
			this._challengeClose();
		}
	}

	//点击挑战后的关闭，和不点挑战的关闭处理事件不同
	private _challengeClose() {
		if (this._param?.viewCloseFun) {
			this._param.viewCloseFun = undefined;
		}
		this.close();

	}


	protected onClose(): void {
		super.onClose();
		if (this._param?.viewCloseFun) {
			this._param.viewCloseFun();
		}
	}

	private _onOpenChalListViewBtnTouchEndHandler() {
		if (!this._param.clickChalListBtnCb) {
			this.logWarning("未设置clickChalListBtnCb");
			return;
		}
		this._param.clickChalListBtnCb();
	}
}
