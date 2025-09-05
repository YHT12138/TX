import { ListView } from "../../component/ui/list/ListView";
import { commonProgressBar } from "../../component/ui/progressBar/commonProgressBar";
import { ConstLO } from "../../config/ConstLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { TransformHeroProxy } from "../../proxy/proxy/TransformHeroProxy";
import { BagModule } from "../bag/BagModule";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { HeroModule } from "../hero/HeroModule";
import { HeroTransformModule } from "./HeroTransformModule";
import { HeroTransformSkillPanelItem, IHeroTransformSkillPanelItemData } from "./HeroTransformSkillPanelItem";
import { HeroTransformEventType } from "./types/HeroTransformEventType";
import { HeroTransformUtil } from "./utils/HeroTransformUtil";

const ItemConfig: { [index: number]: { midLockIcon: string, midUnlockIcon: string, lockTips: string, skillPosX: number, lineEffect: string, lineEndAnim: string, linePos: { x: number, y: number }, lineImgWidth: number } } = {
	[0]: {
		midLockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_quganhui1`,
		midUnlockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_qugan1`,
		lockTips: `Ⅰ阶段解锁`,
		skillPosX: 210,
		lineEffect: 'ui_tianfushu_lianjiexian_06',
		lineEndAnim: 'ui_tianfushu_lianjiexian_07',
		linePos: { x: 42, y: 0 },
		lineImgWidth: 214,
	},
	[1]: {
		midLockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_quganhui2`,
		midUnlockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_qugan2`,
		lockTips: `Ⅱ阶段解锁`,
		skillPosX: 140,
		lineEffect: 'ui_tianfushu_lianjiexian_04',
		lineEndAnim: 'ui_tianfushu_lianjiexian_05',
		linePos: { x: 41, y: 0 },
		lineImgWidth: 164,
	},
	[2]: {
		midLockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_quganhui4`,
		midUnlockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_qugan4`,
		lockTips: `Ⅲ阶段解锁`,
		skillPosX: 140,
		lineEffect: 'ui_tianfushu_lianjiexian_03',
		lineEndAnim: 'ui_tianfushu_lianjiexian_04',
		linePos: { x: 41, y: 0 },
		lineImgWidth: 164,
	},
	[3]: {
		midLockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_quganhui3`,
		midUnlockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_qugan3`,
		lockTips: `Ⅳ阶段解锁`,
		skillPosX: 210,
		lineEffect: 'ui_tianfushu_lianjiexian_02',
		lineEndAnim: 'ui_tianfushu_lianjiexian_03',
		linePos: { x: 43, y: 0 },
		lineImgWidth: 214,
	},
	[4]: {
		midLockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_quganhui5`,
		midUnlockIcon: `heroTransform/ui/heroSubView/auto/gaizao_icon_qugan5`,
		lockTips: `Ⅴ阶段解锁`,
		skillPosX: 210,
		lineEffect: 'ui_tianfushu_lianjiexian_01',
		lineEndAnim: 'ui_tianfushu_lianjiexian_02',
		linePos: { x: 40, y: 0 },
		lineImgWidth: 214,
	},
}


export interface IHeroTransformSkillPanelData {
	/**玩家自己的英雄，可操作天赋 */
	heroUuid?: string,
	/**若只是预览天赋，则传递该参数 */
	heroInfo?: Hero_GameDef_S2C;

	//单纯展示技能,图鉴用目前
	showSkill?: boolean

}

@RefClass
export class HeroTransformSkillPanel extends BasePanel {

	private _scrollViewList: ListView;
	private _resourseBar: ResourceBarComponent;
	private _tipsLabelGp: cc.Node;

	private _midBar: commonProgressBar;

	private _resetBtn: GameButton;
	private _closeBtn: GameButton;


	/* ---------- ---------- 一些自用变量 part ---------- ---------- */

	private _data: IHeroTransformSkillPanelData;
	public set data(data: IHeroTransformSkillPanelData) { this._data = data; }
	public get data(): IHeroTransformSkillPanelData { return this._data; }

	/* ---------- ---------- 生命周期函数相关 part ---------- ---------- */
	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformSkillPanel";
	}
	public init(root: cc.Node): void {
		super.init(root);

		this._scrollViewList = this.ResBase.getComponent("content", ListView);
		this._scrollViewList.setItemComponent(HeroTransformSkillPanelItem);

		this._resourseBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

		this._resetBtn = this.ResBase.getComponent("resetBtn", GameButton);
		this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);

		this._midBar = this.ResBase.getComponent("midBar", commonProgressBar);
		this._midBar.init(0, 1);

		this._tipsLabelGp = this.ResBase.getNode("tipsLabelGp");

	}
	public initRunData(): void {
		super.initRunData();

		this._initResourceBar();
	}
	protected addEvents(): void {
		super.addEvents();

		this._resetBtn.addListener(BtnEventType.OnTouchTap, this._onClickResetBtn, this);
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);

		HeroTransformModule.Ins.addListener(HeroTransformEventType.ChooseSkill, this._onChooseSkill, this);
		HeroTransformModule.Ins.addListener(HeroTransformEventType.ResetSkill, this._onResetSkill, this);

		HeroTransformModule.Ins.addListener(HeroTransformEventType.ChooseSkillAnimDone, this._updateView, this);

		let resetCost: number[][] = this._resourseBar.getCostData();
		for (let i = 0; i < resetCost.length; ++i) {
			let cost = resetCost[i];
			if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
				BagModule.Ins.addItemListen(cost[1], this._initResourceBar, this);
			}
		}
	}
	protected removeEvents(): void {
		super.removeEvents();

		this._resetBtn.removeListener(BtnEventType.OnTouchTap, this._onClickResetBtn, this);
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);

		HeroTransformModule.Ins.removeListener(HeroTransformEventType.ChooseSkill, this._onChooseSkill, this);
		HeroTransformModule.Ins.removeListener(HeroTransformEventType.ResetSkill, this._onResetSkill, this);

		HeroTransformModule.Ins.removeListener(HeroTransformEventType.ChooseSkillAnimDone, this._updateView, this);

		let resetCost: number[][] = this._resourseBar.getCostData();
		for (let i = 0; i < resetCost.length; ++i) {
			let cost = resetCost[i];
			if (cost[0] == EEntityType_Common_Enum.EEntityTypeItem) {
				BagModule.Ins.removeItemListen(cost[1], this._initResourceBar, this);
			}
		}

		this._clearMidLineListener();
	}
	public updateView(arg?: IHeroTransformSkillPanelData): void {
		super.updateView(arg);
		if (arg) this.data = arg;
		this._updateView();
	}

	private _initResourceBar() {
		let config = ConstLO.get("ResetTransformHeroBuff").constValue;
		let costs = JSON.parse(config);
		if (costs) {
			let costDatas = [];
			for (let i = 0; i < costs.length; i++) {
				costDatas.push([costs[i][0], costs[i][1], false]);
			}
			this._resourseBar.setData({ data: costDatas });
		}
		else this._resourseBar.setData(undefined);
	}

	private _updateView() {
		let heroInfo = this.data.heroInfo ?? HeroModule.Ins.getHero(this.data.heroUuid);
		if (!heroInfo) return;

		let skillList: number[][] = HeroTransformUtil.getHeroTransformSkillList(heroInfo.code);
		if (skillList == undefined) return console.error(`技能读取错误`);

		let skillState: number[] = []; // -1 代表没达到等级， 0 代表尚未选技能， 1 代表选了技能
		let skillCode: number[] = []; // 如果选了技能 对应选了的技能 code

		for (let i = 0; i < 5; i++) {
			skillState.push(-1);
			skillCode.push(-1);
		}

		let skillCodeHaveList: List<number>;
		let skillLevelPoolList: List<number>;

		if (this.data.heroUuid) {
			let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(this.data.heroUuid);
			skillCodeHaveList = heroTransformInfo?.transformBuffList ?? new List<number>();
			skillLevelPoolList = heroTransformInfo?.transformPoolList ?? new List<number>();
		} else {
			skillCodeHaveList = this.data.heroInfo.transformBuffList ?? new List<number>();
			skillLevelPoolList = new List<number>();
		}

		let showReset = false;
		let selectSkillSection = 0;
		for (let i = 0; i < 5; i++) {
			for (let k = 0; k < skillList[i].length; k++) {
				let skCode = skillList[i][k];
				for (let j = 0; j < skillCodeHaveList.length; j++) {
					let code = skillCodeHaveList[j];
					if (code == skCode) {
						skillState[i] = 1; 		// 已经选择过的技能
						skillCode[i] = code;
						selectSkillSection = i;
						showReset = true;
					}
				}
			}
		}
		for (let i = 0; i < skillLevelPoolList.length; i++) {
			let level = skillLevelPoolList[i];		// 没选择的技能对应的等级
			skillState[Math.floor(level / 6) - 1] = 0;
		}

		let canOperater = !!this.data.heroUuid;
		let dataList: IHeroTransformSkillPanelItemData[] = [];
		for (let i = 0; i < 5; i++) {
			let data: IHeroTransformSkillPanelItemData = {
				skillState: skillState[i],
				selectCode: skillCode[i],
				leftCode: skillList[i][0],
				rightCode: skillList[i][1],
				midIcon: skillState[i] == -1 ? ItemConfig[i].midLockIcon : ItemConfig[i].midUnlockIcon,
				midLockTips: ItemConfig[i].lockTips,
				skillPosX: ItemConfig[i].skillPosX,
				lineSource: ItemConfig[i].lineEffect,
				linePos: ItemConfig[i].linePos,
				lineImgWidth: ItemConfig[i].lineImgWidth,
				lineEndAnim: ItemConfig[i].lineEndAnim,
				showSkill: this._data?.showSkill,
				uuid: this.data.heroUuid,
				level: (i + 1) * 6,
				canOperater: canOperater,
			}
			if (this._data?.showSkill) {
				data.skillState = 1;
			}
			dataList.push(data);
		}

		this._scrollViewList.dataProvider = dataList;

		if (!canOperater) {
			selectSkillSection = 4;
		}

		this._setSectionAnim(selectSkillSection);

		this._resetBtn.node.active = this.data.heroUuid && showReset;
	}

	private _doUpSectionAnim(section: number, code: number): void {
		let num = 0.25 * section;
		this._midBar.curValue = num;
		this._doItemAnim(section, code);
	}

	private _doItemAnim(index: number, code: number): void {
		this._scrollViewList.content.node.children[index]?.getComponent(HeroTransformSkillPanelItem)?.doUpSectionAnim(code);
	}

	private _setSectionAnim(section: number): void {
		let num = 0.25 * section;
		this._midBar.curValue = num;
	}

	private _showEndFrame(spine: GameSpine, anim: string): void {
		spine.play(anim, false, true);
		// spine.setAnimation(0, anim, false);
		// let entry: sp.spine.TrackEntry = spine.getCurrent(0);
		// if (!entry) return;
		// let duration = entry.animation.duration;
		// spine.timeScale = 0;
		// spine.getCurrent(0).animationStart = duration;
		// spine.getCurrent(0).animationEnd = duration;
		// spine.timeScale = 1;
	}

	private _clearMidLineListener(): void {

	}

	/* ---------- ---------- 按钮回调 part ---------- ---------- */

	/** 按钮点击：重置技能 */
	private _onClickResetBtn() {
		let config = ConstLO.get("ResetTransformHeroBuff").constValue;
		let costs = JSON.parse(config);
		UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
			costTips: i18n("重置奥义"),
			cost: costs,
			clickCB: (ret) => {
				if (ret.type === 1) {
					if (EntityDataLoader.Ins.checkEnough(costs, true)) {
						TransformHeroProxy.Ins.ResetTransformHeroBuffRequest({
							uuid: this.data.heroUuid
						});
					}
				}
			}
		})
	}

	/** 按钮点击：关闭界面 */
	private _onClickCloseBtn() {
		this.close();
	}

	/* ---------- ---------- 事件回调 part ---------- ---------- */

	private _onChooseSkill(target: HeroTransformModule, args: any[]) {
		let level: number = args[0][0];
		let code: number = args[0][1];
		if (level && code) {
			let section = Math.floor(level / 6) - 1;
			this._doUpSectionAnim(section, code);
		}
	}

	private _onResetSkill() {
		this._updateView();
	}
}
