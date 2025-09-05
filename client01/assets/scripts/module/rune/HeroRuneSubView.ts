import { ListView } from "../../component/ui/list/ListView";
import { RuneLO } from "../../config/RuneLO";
import { BTN_COLOR, COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { Hero_GameDef_S2C, Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PutDownRune_Rune_C2S } from "../../proxy/proto/RuneProto";
import { RuneProxy } from "../../proxy/proxy/RuneProxy";
import { BattleFormationModule } from "../battleFormation/BattleFormationModule";
import { BattleFormationModuleEventType } from "../battleFormation/types/BattleFormationModuleEventType";
import { BattleFormationRuneSelectView, IBattleFormationRuneSelectViewData } from "../battleFormation/views/BattleFormationRuneSelectView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroAttrItemComponent } from "../common/component/HeroAttrItemComponent";
import { HeroModule } from "../hero/HeroModule";
import { HeroRuneAttrDetailView } from "./HeroRuneAttrDetailView";
import { RuneBaseItemComp, RuneBaseItemCompData } from "./RuneBaseItemComp";
import { RuneHandBookView } from "./RuneHandBookView";
import { RuneModule } from "./RuneModule";
import { RunePos_Index } from "./RunePos";
import { RuneSelectView, RuneSelectViewData } from "./RuneSelectView";
import { RuneCombineView } from "./RuneCombineView";
import { RuneModuleEventType } from "./types/RuneModuleEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroUtils } from "../hero/utils/HeroUtils";

export interface IHeroRuneSubViewData {
	/**队伍id，多队伍英雄培养用 */
	teamId?: number;
	/**英雄uuid，使用该字段标识是玩家自己的英雄，可操作 */
	myHeroUuid?: string;
	/**完整英雄数据，传递该字段表示仅展示该英雄，不可操作 */
	hero?: Hero_GameDef_S2C;
	/**要展示英雄的护身符数据 */
	runeList?: List<Rune_GameDef_S2C>;
}

export interface IRunesAllInfo {
	runeInfo: Map<number, Rune_GameDef_S2C>;
}

const SingleLineBgY = -24;
const MulitLineBgY = 1.5;

@RefClass
export class HeroRuneSubView extends BaseView {
	private _allDownBtn: CommonButtonComponent;
	private _selectBtn: CommonButtonComponent;
	private _attrList: ListView;

	private _curHero: Hero_GameDef_S2C;

	private _empty: cc.Node;
	private _handBookBtn: GameButton;
	private _curRuneData: RuneBaseItemCompData = null;
	private _heroFight: cc.Label;
	private _attrNumNode: GameButton;
	private _rune_name: cc.Label;
	private btnNode: cc.Node;

	private _compoundBtn: GameButton;
	private _attrBg1: GameSprite;
	private _attrBg2: GameSprite;
	private _heroName: cc.Label;

	/**当前英雄的护身符数据 */
	// private _allRunesData_Hero: IRunesAllInfo = null
	/**护身符父节点*/
	private _runesNodePart: cc.Node;
	//用来创建全部节点的基础节点
	private _runeBaseItem_creator: cc.Node;
	//节点池子
	private _runeNodePool = new List<cc.Node>();
	//comp字典
	private _runeCompDic = new Dictionary<number, RuneBaseItemComp>();
	// 参数
	private _params: IHeroRuneSubViewData = undefined;
	// 是否是自己
	private _isMyHero: boolean = false;

	public constructor() {
		super();
		this.skinName = "rune/prefabs/heroRuneSubView";
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._attrList = this.ResBase.getComponent("attrList", ListView);
		this._attrList.setItemComponent(HeroAttrItemComponent);
		this._allDownBtn = this.ResBase.getComponent("allDownBtn", CommonButtonComponent);
		this._selectBtn = this.ResBase.getComponent("selectBtn", CommonButtonComponent);

		this._handBookBtn = this.ResBase.getComponent("handBookBtn", GameButton);
		this._empty = this.ResBase.getNode("empty");
		this._runesNodePart = this.ResBase.getNode("runesNodePart");
		this._runeBaseItem_creator = this.ResBase.getNode("runeBaseItem_creator");
		this._heroFight = this.ResBase.getComponent("heroFight", cc.Label);
		this._attrNumNode = this.ResBase.getComponent("attrNumNode", GameButton);
		this._rune_name = this.ResBase.getComponent("rune_name", cc.Label);
		this.btnNode = this.ResBase.getNode("btnNode");

		this._compoundBtn = this.ResBase.getComponent("compoundBtn", GameButton);
		this._attrBg1 = this.ResBase.getComponent("attrBg1", GameSprite);
		this._attrBg2 = this.ResBase.getComponent("attrBg2", GameSprite);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);

		this.creatorAllRunes();
	}

	public initRunData(args: IHeroRuneSubViewData): void {
		super.initRunData(args);
		this._params = args;
		this.resetData();
		this._isMyHero = !args.hero;
		this._curHero = args.hero ?? HeroModule.Ins.getHero(args.myHeroUuid);
		this.initAllRunePos();

		this._compoundBtn.node.active = !args.teamId && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.RuneCombine, false).allow;
		let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, uuid: this._curHero.uuid }) as HeroDataLoader;
		this._heroName.string = loader.name + HeroUtils.getHeroNameSuffix(this._curHero);
		this._heroName.node.color = HeroUtils.getHeroNameColor(this._curHero);
	}

	/**创建全部节点(并且全部初始化节点) */
	creatorAllRunes() {
		let allNum = RuneModule.Ins.allPosNum + 1;
		for (let i = 1; i < allNum; i++) {
			let node = cc.instantiate(this._runeBaseItem_creator);
			let comp = node.getComponent(RuneBaseItemComp);
			if (!comp) {
				console.warn("节点不包含RuneBaseItemComp组件");
				continue;
			}
			node.name = `runeNode_new${i}`;
			comp.name = `runeComp_new${i}`;
			//组件全部传空
			comp.setChooseType(0);
			this._runeNodePool.push(node);
			this._runeCompDic.setValue(i, comp);
			//将位置设置
			node.parent = this._runesNodePart;
			let vec2 = RunePos_Index[i];
			node.x = vec2.x;
			node.y = vec2.y;
		}
	}

	/**清空创建的节点 */
	clearAllRuneNode() {
		if (this._runesNodePart) {
			let children = this._runesNodePart.children
			for (let i = children.length - 1; i >= 0; i--) {
				let node=children[i];
				node.removeFromParent();
				this._runeNodePool.push(node)
			}
		}

		this._runeNodePool.forEach((value) => {
			value.destroy();
		});
		this._runeNodePool.clear();
		this._runeCompDic.clear();
	}

	/** 给护身符上数据 */
	initAllRunePos() {
		// this._allRunesData_Hero = runesData
		let minIndex = 10000;
		let minData = null;
		let allLevel = 0;
		//这里的key的具体的pos数据
		let runeInfo = this._getRuneInfo();

		runeInfo.forEach((value, key) => {
			let pos = key;
			let runePosData = value;
			let runePosComp = this._runeCompDic.getValue(pos);
			let data: RuneBaseItemCompData = {
				runeData: runePosData,
				pos: pos,
				heroUuid: this._curHero.uuid,
				isMyself: this._isMyHero,
				teamId: this._params.teamId
			};
			runePosComp.data = data;
			runePosComp.setChooseType(0);
			if (runePosData) {
				if (pos < minIndex) {
					//记录最小的选中
					minIndex = key;
					minData = data;
				}
				if (!runePosData.level) {
					let runeCfg = RuneLO.get(runePosData.code);
					if (!runeCfg) {
						this.logWarning("找不到护身符配置 ", runeCfg);
					}
					runePosData.level = runeCfg?.level || 0;
				}
				allLevel += runePosData.level;
			}
		});
		if (!this._curRuneData) {
			this._curRuneData = minData;
		}

		if (minIndex == 10000) {
			this._empty.opacity = 255;
			this._attrList.node.opacity = 0;
			this._attrBg1.node.y = SingleLineBgY;
			this._attrBg2.node.active = false;
			this._rune_name.string = i18n("护身符属性");
			//this._rune_name.node.color = cc.color().fromHEX("#FFE196");
		} else {
			this._empty.opacity = 0;
			this._attrList.node.opacity = 255;
			this.updateCurChooseInfo();
		}

		this._heroFight.string = String(allLevel);
		this.updateBtn();
	}

	/**更新选中信息 */
	updateCurChooseInfo() {
		let pos = this._curRuneData.pos;
		let comp = this._runeCompDic.getValue(pos);
		if (this._curRuneData.runeData) {
			comp.setChooseType(255);
			let attr = new Dictionary<number, number>();
			(<number[][]>JSON.parse(RuneLO.store.getValue(this._curRuneData.runeData.code)?.attr))?.forEach((attrArr: number[]) => {
				let key11 = attrArr[0];
				let value11 = attrArr[1];
				attr.setValue(key11, value11);
			});

			let attrList = [];
			attr.foreach((key, value) => {
				attrList.push({ type: key, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 2 });
			});
			this._curRuneData.runeData.choseAttr?.foreach?.((type, value) => {
				attrList.push({ type: type, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 2 });
			})
			this._attrList.dataProvider = attrList;
			if (attrList.length > 2) {
				this._attrBg1.node.y = MulitLineBgY;
				this._attrBg2.node.active = true;
			} else {
				this._attrBg1.node.y = SingleLineBgY;
				this._attrBg2.node.active = false;
			}
			this._empty.opacity = 0;
			this._attrList.node.opacity = 255;
			this._selectBtn.node.active = true;
			let config = RuneLO.get(this._curRuneData.runeData.code);
			console.log("config.name   ", config.name);
			this._rune_name.string = config.name.replace(/Lv\./g, '                              Lv.');;
			//this._rune_name.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[config.color]);
		} else {
			comp.setChooseType(0);
			this._empty.opacity = 255;
			this._attrList.node.opacity = 0;
			this._attrBg1.node.y = SingleLineBgY;
			this._attrBg2.node.active = false;
			this._selectBtn.node.active = false;
			this._rune_name.string = i18n("护身符属性");
			//this._rune_name.node.color = cc.color().fromHEX("#FFE196");
		}
	}

	//穿戴回掉
	updateInfo(args, args1) {
		this.resetData();
		let runeData: Rune_GameDef_S2C = args1[0];
		//这里去设置当前护身符数据，用于更新选中
		let data: RuneBaseItemCompData = {
			runeData: runeData,
			pos: runeData.pos,
			heroUuid: this._curHero.uuid,
			isMyself: this._isMyHero,
			teamId: this._params.teamId
		};
		this._curRuneData = data;
		this.initAllRunePos();
		return;

		// let data: IHeroRuneSubViewData = {
		//     hero: this._curHero
		// }
		// this.initRunData(data)
	}

	//设置为选中状态，用于卸下回掉
	hideCurChoose() {
		if (!this._curRuneData) return;
		let pos = this._curRuneData.pos;
		let comp = this._runeCompDic.getValue(pos);
		comp.setChooseType(0);
		this._attrList.node.opacity = 0;
		this._attrBg1.node.y = SingleLineBgY;
		this._attrBg2.node.active = false;
		this._empty.opacity = 255;
		this._rune_name.string = i18n("护身符属性");
		//this._rune_name.node.color = cc.color().fromHEX("#FFE196");
	}

	/**卸下回掉 */
	putDownCallBack() {
		this.resetData();
		this.initAllRunePos();
		this.hideCurChoose();
		return;
		let data: IHeroRuneSubViewData = {
			hero: this._curHero,
		};
		this.initRunData(data);
	}

	addEvents() {
		RuneModule.Ins.addListener(RuneModuleEventType.RunePutAndDown, this.updateInfo, this);
		RuneModule.Ins.addListener(RuneModuleEventType.RunePutDownEvent, this.putDownCallBack, this);

		RuneModule.Ins.addListener(RuneModuleEventType.chooseRuneEvent, this.chooseEventCallBack, this);
		this._selectBtn.addListener(BtnEventType.OnTouchTap, this.openChooseView, this);

		this._allDownBtn.addListener(BtnEventType.OnTouchTap, this.downAllRune, this);

		this._handBookBtn.addListener(BtnEventType.OnTouchTap, this.openRuneHandBook, this);
		this._attrNumNode.addListener(BtnEventType.OnTouchTap, this.openAttrView, this);

		this._compoundBtn.addListener(BtnEventType.OnTouchTap, this._onCompoundBtnClick, this);

		BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.RuneCombine, this._compoundBtn.node, { scale: 0.8 });
	}

	removeEvents() {
		RuneModule.Ins.removeListener(RuneModuleEventType.RunePutAndDown, this.updateInfo, this);
		RuneModule.Ins.removeListener(RuneModuleEventType.RunePutDownEvent, this.putDownCallBack, this);

		RuneModule.Ins.removeListener(RuneModuleEventType.chooseRuneEvent, this.chooseEventCallBack, this);
		this._selectBtn.removeListener(BtnEventType.OnTouchTap, this.openChooseView, this);
		this._allDownBtn.removeListener(BtnEventType.OnTouchTap, this.downAllRune, this);
		this._handBookBtn.removeListener(BtnEventType.OnTouchTap, this.openRuneHandBook, this);
		this._attrNumNode.removeListener(BtnEventType.OnTouchTap, this.openAttrView, this);

		this._compoundBtn.removeListener(BtnEventType.OnTouchTap, this._onCompoundBtnClick, this);

		BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.RuneCombine);

		this.resetData();
	}

	openAttrView() {
		let valueDic = new Dictionary<number, number>();
		let runeInfo = this._getRuneInfo();
		runeInfo.forEach((value, pos) => {
			if (value) {
				let runeAttrs: number[][] = JSON.parse(RuneLO.store.getValue(value.code)?.attr);
				runeAttrs?.forEach((attr) => {
					let type = attr[0];
					let value = attr[1];
					if (!valueDic.getValue(type)) {
						valueDic.setValue(type, value);
					} else {
						let curNum = valueDic.getValue(type);
						curNum += value;
						valueDic.setValue(type, curNum);
					}
				})
				value.choseAttr?.foreach?.((type, value) => {
					if (!valueDic.getValue(type)) {
						valueDic.setValue(type, value);
					} else {
						let curNum = valueDic.getValue(type);
						curNum += value;
						valueDic.setValue(type, curNum);
					}
				})
			}
		});

		//总属性
		let attrList = [];
		valueDic.foreach((key, value) => {
			attrList.push({ type: key, value: value, valuePrefix: "+", showAttrIcon: true, toFixed: 3 });
		});
		if (attrList.length <= 0) {
			PopMgr.Ins.show(i18n("当前未佩戴任何护身符"));
			return;
		}
		UIMgr.Ins.open(HeroRuneAttrDetailView, UILayerType.View, attrList);
	}

	public destroy(): void {
		super.destroy();
		this.resetInfo();
	}

	/**重置全部信息 */
	resetInfo() {
		this.resetData();
		this.clearAllRuneNode();
	}

	/**重置状态数据，不清空节点 */
	resetData() {
		this._curRuneData = null;
		if (this._selectBtn) {
			this._selectBtn.node.active = false;
		}

		// this._allRunesData_Hero = null
	}

	openRuneHandBook() {
		UIMgr.Ins.open(RuneHandBookView, UILayerType.View);
	}

	downAllRune() {
		if (!this._isMyHero) {
			return;
		}

		let a = this._runeCompDic.getValues();
		for (let i = 0; i < a.length; i++) {
			let value = a[i];
			if (value.data.runeData) {
				if (this._params.teamId) {
					BattleFormationModule.Ins.teamHeroPutDownAllRune(this._params.teamId, this._params.myHeroUuid);
				} else {
					let data: PutDownRune_Rune_C2S = {
						uuid: "",
						heroUuid: this._curHero.uuid,
						pos: 0,
					};
					RuneProxy.Ins.PutDownRuneRequest(data, []);
				}
				return;
			}
		}
		PopMgr.Ins.show(i18n("没有可卸下的护身符"));
	}

	updateBtn() {
		if (this._isMyHero) {
			this._handBookBtn.node.active = true;
			this.btnNode.active = true;

			let a = this._runeCompDic.getValues();
			for (let i = 0; i < a.length; i++) {
				let value = a[i];
				if (value.data.runeData) {
					this._allDownBtn.node.getChildByName("Label").color = cc.color().fromHEX("#342310");
					this._allDownBtn.color = BTN_COLOR.BAG_YELLOW;
					return;
				}
			}
			this._allDownBtn.node.getChildByName("Label").color = cc.color().fromHEX("#342310");
			this._allDownBtn.color = BTN_COLOR.BAG_YELLOW;
		} else {
			this._handBookBtn.node.active = false;
			this.btnNode.active = false;
		}
	}

	chooseEventCallBack(args, args1) {
		//隐藏上一个选中
		if (this._curRuneData) {
			let pos = this._curRuneData.pos;
			let comp = this._runeCompDic.getValue(pos);
			comp.setChooseType(0);
		}

		//更新当前选中
		let data: RuneBaseItemCompData = args1[0];
		this._curRuneData = data;
		if (data.runeData) {
			this._selectBtn.node.active = true;
		} else {
			this._selectBtn.node.active = false;
		}

		this.updateCurChooseInfo();
	}

	openChooseView() {
		if (!this._isMyHero) {
			return;
		}

		if (this._curRuneData.runeData) {
			if (this._params.teamId) {
				let param: IBattleFormationRuneSelectViewData = {
					runeData: this._curRuneData.runeData,
					pos: this._curRuneData.pos,
					heroUuid: this._params.myHeroUuid,
					teamId: this._params.teamId
				}
				UIMgr.Ins.open(BattleFormationRuneSelectView, UILayerType.View, param);
			} else {
				let data: RuneSelectViewData = {
					runeData: this._curRuneData.runeData,
					pos: this._curRuneData.pos,
					heroUUid: this._curHero.uuid,
				};
				UIMgr.Ins.open(RuneSelectView, UILayerType.View, data);
			}
		}
	}

	private _getRuneInfo(): Map<number, Rune_GameDef_S2C> {
		let runesData: IRunesAllInfo = RuneModule.Ins.getHeroRunes(this._params.myHeroUuid);
		if (this._isMyHero) {
			if (this._params.teamId) {
				let runeInfo = new Map<number, Rune_GameDef_S2C>;
				let mainRuneUuids = BattleFormationModule.Ins.getTeamHeroMainRuneUuids(this._params.teamId, this._params.myHeroUuid);
				for (let i = 1, len = runesData.runeInfo.size; i <= len; ++i) {
					let mainRuneUuid = mainRuneUuids[i];
					if (mainRuneUuid) {
						let mainRune = RuneModule.Ins.getRuneByUuid(mainRuneUuid);
						mainRune && runeInfo.set(i, mainRune);
					} else {
						runeInfo.set(i, null);
					}
				}
				return runeInfo;
			} else {
				return runesData.runeInfo;
			}
		} else {
			// 预处理护身符数据
			let preProcessRuneInfo: Dictionary<number, Rune_GameDef_S2C> = new Dictionary<number, Rune_GameDef_S2C>();
			this._params.runeList.forEach((rune: Rune_GameDef_S2C) => {
				preProcessRuneInfo.add(rune.pos, rune);
			});

			let runeInfo = new Map<number, Rune_GameDef_S2C>;
			for (let i = 1, len = runesData.runeInfo.size; i <= len; i++) {
				if (preProcessRuneInfo.contains(i)) {
					runeInfo.set(i, preProcessRuneInfo.getValue(i));
				} else {
					runeInfo.set(i, null);
				}
			}

			return runeInfo;
		}
	}

	private _onBattleFormationInfoUpdate(): void {
		this.initAllRunePos();
		if (this._curRuneData) {
			let pos = this._curRuneData.pos;
			this._curRuneData = this._runeCompDic.getValue(pos).data;
			this.updateCurChooseInfo();
		} else {
			this.resetData();
		}
	}

	private _onCompoundBtnClick(): void {
		UIMgr.Ins.open(RuneCombineView, UILayerType.View);
	}
}
