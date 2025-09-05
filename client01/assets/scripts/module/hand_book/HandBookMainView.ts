
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../component/ui/tabbar/TabBarItemComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroModule } from "../hero/HeroModule";
import { EHeroEventType } from "../hero/types/EHeroEventType";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { NoticeMgr } from "../notice/NoticeMgr";
import HandBookUpPartComponent, { handBookUpPartData } from "./HandBookUpPartComponent";
import { HandBookArtifactSelector } from "./selector/HandBookArtifactSelector";
import { HandbookHeroSelector } from "./selector/HandBookHeroSelector";
import { HandBookOriginalData, HandBook_Type, IHandBoolSelector } from "./selector/IHandBoolSelector";

import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { List } from "../../extension/basecore/List";
import { GameSpine } from "../../extension/game/GameSpine";
import { HeroDermaModule } from "../hero_derma/HeroDermaModule";
import { HeroDermaModuleEventType } from "../hero_derma/types/HeroDermaModuleEventType";
import { MagicalModule } from "../magical/MagicalModule";
import { NoticeType } from "../notice/NoticeType";
import { SummonerSkinModule } from "../summoner/SummonerSkinModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { HandBookMainTypeBtnComp, HandBookMainTypeBtnCompData } from "./HandBookMainTypeBtnComp";
import { HandBookItemComp, HandBookItemData } from "./items/HandBookItemComp";
import { HandBookMagicSelector } from "./selector/HandBookMagicSelector";
import { HandBookSkinSelector } from "./selector/HandBookSkinSelector";
import { HeroTransformUtil } from "../heroTransform/utils/HeroTransformUtil";
import { HeroLO } from "../../config/HeroLO";




export enum HandBookItemState {
	canActive, //可激活
	hasRedPointAndActiced,//激活而且有红点
	actived, //已经激活
	unActive //未激活
}

@RefClass
export class HandBookMainView extends BaseView {
	private list_filter: TabBarComponent;
	private _closeBtn: CommonButtonComponent;
	private _ScrollViewNew: ScrollerListComponent<HandBookItemData>;
	private _ScrollViewNew_2: ScrollerListComponent<HandBookItemData>;
	private _ScrollViewNew_MainBtn: ScrollerListComponent<HandBookMainTypeBtnCompData>;
	private _upPart: HandBookUpPartComponent;

	/**大分类器父节点 */
	private _content_MainBtn: cc.Node;

	/**小分类器 */
	private curFilter: ITabBarItemData;

	/**小分类器index*/
	private _curTabIndex = -999;

	private _driftAnimContent: cc.Node;
	private _driftNode: cc.Node;
	private _collectEffect: GameSpine;
	private _driftNodePool = new List<cc.Node>();
	private _animTargetPos: cc.Vec3;

	/**收集数量 */
	private _haveCollectNum: number = 0



	public ITEM_TYPE_CONFIG = {
		[HandBook_Type.Hero]: new HandbookHeroSelector(),
		[HandBook_Type.Toy]: new HandBookArtifactSelector(),
		[HandBook_Type.Magic]: new HandBookMagicSelector(),
		// 屏蔽皮肤图鉴
		// [HandBook_Type.Skin]: new HandBookSkinSelector(),
	};

	/**模块类型对应的index */
	private curHandBookTypeIndex: number = 0
	/**模块类型 */
	private curHandBookType = HandBook_Type.Hero
	/**分类器数据 */
	private targetConfig: IHandBoolSelector;


	public constructor() {
		super();
		this.skinName = 'handBook/prefabs/view/handBookMainView'
		this.isOpaque = true;
	}

	public init(root: cc.Node) {
		super.init(root);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._ScrollViewNew = this.ResBase.getComponent("ScrollViewNew", ScrollerListComponent);
		this._ScrollViewNew.setItemComponent(HandBookItemComp)
		
		this._ScrollViewNew_2 = this.ResBase.getComponent("ScrollViewNew_2", ScrollerListComponent);
		this._ScrollViewNew_2.setItemComponent(HandBookItemComp)
		this._ScrollViewNew_2.node.parent.active = false;
		// 列表
		this._upPart = this.ResBase.getComponent("upPart", HandBookUpPartComponent);
		// 筛选器
		this.list_filter = this.ResBase.getComponent("list_filter", TabBarComponent);
		this.list_filter.defaultSelectNone = true
		this.list_filter.onItemSelectCallback = this.onFilterListItemTap.bind(this);

		this._driftAnimContent = this.ResBase.getNode("driftAnimContent");
		this._driftNode = this.ResBase.getNode("driftNode");
		this._collectEffect = this.ResBase.getComponent("collectEffect", GameSpine);
		this._collectEffect.node.active = false;
		this._collectEffect.setCompleteListener(() => this._collectEffect.node.active = false);
		this._driftNode.active = true;
		this._driftNode.removeFromParent();
		let targetNode = this._upPart.btnReview.node;
		let targetWorldPos = targetNode.parent.convertToWorldSpaceAR(targetNode.position);
		this._animTargetPos = this._driftAnimContent.convertToNodeSpaceAR(targetWorldPos);
		this._ScrollViewNew_MainBtn = this.ResBase.getComponent("ScrollViewNew_MainBtn", ScrollerListComponent);
		this._ScrollViewNew_MainBtn.setItemComponent(HandBookMainTypeBtnComp)
		this._content_MainBtn = this.ResBase.getNode("content_MainBtn");


	}

	protected addEvents() {
		super.addEvents();
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
		HeroModule.Ins.addListener(EHeroEventType.CommonInfoUpdate, this.updateView, this);
		HeroModule.Ins.addListener(EHeroEventType.HeroStarHandBookPoint, this.updateFilterRedpoint, this)
		HeroModule.Ins.addListener(EHeroEventType.PlayHandBookRewardAnim, this._playRewardAnim, this);
		SummonerSkinModule.Ins.addListener(SummonerModuleEventType.SkinStarHandBookPoint, this.updateFilterRedpoint, this)
		HeroDermaModule.Ins.addListener(HeroDermaModuleEventType.SkinStarHandBookPoint, this.updateFilterRedpoint, this)

		this._ScrollViewNew_MainBtn.addItemTouchEvent(this._touchMainBtnCallback, this)
	}

	protected removeEvents() {
		super.removeEvents();
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
		HeroModule.Ins.removeListener(EHeroEventType.CommonInfoUpdate, this.updateView, this);
		HeroModule.Ins.removeListener(EHeroEventType.HeroStarHandBookPoint, this.updateFilterRedpoint, this)
		HeroModule.Ins.removeListener(EHeroEventType.PlayHandBookRewardAnim, this._playRewardAnim, this);
		SummonerSkinModule.Ins.removeListener(SummonerModuleEventType.SkinStarHandBookPoint, this.updateFilterRedpoint, this)
		HeroDermaModule.Ins.removeListener(HeroDermaModuleEventType.SkinStarHandBookPoint, this.updateFilterRedpoint, this)

		this._ScrollViewNew_MainBtn.removeItemTouchEvent(this._touchMainBtnCallback, this)

	}





	initRunData() {
		this.targetConfig = this.ITEM_TYPE_CONFIG[HandBook_Type.Hero];
		this.curHandBookType = HandBook_Type.Hero
		this.curHandBookTypeIndex = 0
		HeroModule.Ins.checkAllHeroRace()
		this._upPart.updateReward();
		this.resetFilterAndSorter();

		this._updateMainFilter()
		this.updateCurViewByHandBookType()

	}


	public updateView() {
		this.updateCurViewByHandBookType()
	}

	/**更新主分类器(第一次进入游戏) */
	private _updateMainFilter() {
		let dataList: HandBookMainTypeBtnCompData[] = []
		Object.keys(this.ITEM_TYPE_CONFIG).forEach((value) => {
			let info: IHandBoolSelector = this.ITEM_TYPE_CONFIG[value];
			let data: HandBookMainTypeBtnCompData = info.btnData
			data.isChooseType = data.handBookType == this.curHandBookType
			dataList.push(data)
		})
		this._ScrollViewNew_MainBtn.dataProvider = dataList
	}

	/**
	 * @param args
	 * @param index
	 * @param data
	 * 主分类器点击选中回调
	 */
	private _touchMainBtnCallback(args, index: number, data: HandBookMainTypeBtnCompData) {
		if (index == 3 && !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) {
			return
		}

		if (this.curHandBookTypeIndex == index) {
			return
		}
		console.log('点击了主分类器', index)
		if (index != 0){
			// this.gp_content.height = 920;
			this._ScrollViewNew.node.parent.active = false;
			this._ScrollViewNew_2.node.parent.active = true;
		}else{
			this._ScrollViewNew.node.parent.active = true;
			this._ScrollViewNew_2.node.parent.active = false;
		}
		//取消上一个的选中
		let dataList = this._ScrollViewNew_MainBtn.dataProvider;
		let preData = dataList[this.curHandBookTypeIndex];
		preData.isChooseType = false
		this._ScrollViewNew_MainBtn.updateItem(this.curHandBookTypeIndex, preData)

		//当前选中
		data.isChooseType = true
		this._ScrollViewNew_MainBtn.updateItem(index, data)

		//数据刷新
		let btnType = data.handBookType;
		this.curHandBookType = btnType
		this.curHandBookTypeIndex = index
		this.targetConfig = this.ITEM_TYPE_CONFIG[this.curHandBookType]
		this.updateCurViewByHandBookType()
	}

	/**更新界面通过当前选中的图鉴类型配置 */
	updateCurViewByHandBookType() {
		let handBookType = this.curHandBookType
		let dataList = null
		this.resetFilterAndSorter()
		if (handBookType == HandBook_Type.Hero) {
			dataList = this.getHeroList()
		}
		else if (handBookType == HandBook_Type.Toy) {
			dataList = this.getArtifactList()
		}
		else if (handBookType == HandBook_Type.Skin) {
			dataList = this.getSkinList()
		}
		else if (handBookType == HandBook_Type.Magic) {
			dataList = this.getMagicList()

		}


		let sorter = this.targetConfig.sortConfig.defaultSortFunc;
		dataList.sort(sorter);
		this._ScrollViewNew.dataProvider = dataList
		this._ScrollViewNew_2.dataProvider = dataList
		this.updateHandBookCollectPart();
	}



	/**小分类器的点击回调 */
	private onFilterListItemTap(index: number, data?: ITabBarItemData) {
		if (data && this._curTabIndex != index) {
			this._curTabIndex = index;
			this.curFilter = data;
			this.updateHeroOrSkinList();
		}
		else {
			//回到全部
			if (this.curHandBookType == HandBook_Type.Hero) {
				this.curFilter = undefined
				this.resetFilterAndSorter()
				this.updateHeroOrSkinList()
			}
		}
	}

	/**点击小分类器更新页面 */
	public updateHeroOrSkinList() {
		let dataList = []
		if (this.curHandBookType == HandBook_Type.Hero) {
			dataList = this.getHeroList()
		}
		else if (this.curHandBookType == HandBook_Type.Skin) {
			dataList = this.getSkinList()
			this.updateHandBookCollectPart()
		}
		let sorter = this.targetConfig.sortConfig.defaultSortFunc;
		dataList.sort(sorter);
		this._ScrollViewNew.dataProvider = dataList
		this._ScrollViewNew_2.dataProvider = dataList
	}


	/**
	 * 获取英雄列表
	 */
	getHeroList() {
		this._haveCollectNum = HeroModule.Ins.heroList.length
		let filter =
			this.targetConfig?.filterConfig?.filterFunc ||
			function () {
				return true;
			};
		let allHandBookConfig = this.targetConfig.getAllInfo()
		let dataList = [];
		let filteData = this.curFilter ? this.targetConfig.filterConfig.data[this.curFilter.index] : undefined;
		if (allHandBookConfig) {
			for (let key in allHandBookConfig) {
				let info = allHandBookConfig[key];
				let config = HeroLO.get(info.code)
				if (filter(filteData, info)) {
					let status = HandBookItemState.unActive
					let curHeroData = HeroModule.Ins.getHeroBySubType(info.subType);
					let get = curHeroData ? true : false
					let findCode = undefined
					if (get) {
						//this._haveCollectNum++
						status = HandBookItemState.actived
						//找一下目前这个英雄有没有还没有领取的code
						findCode = HeroModule.Ins.checkOneHeroCanReceivePointCode(info.code);
					}
					let dataCode = (findCode > 0) ? (findCode) : (get ? curHeroData.code : info.code)
					if (config.isVoidHero) {
						dataCode = info.code
					}
					let transformSection = -1
					//检查有无红点
					if (get) {
						if (findCode) {
							status = HandBookItemState.hasRedPointAndActiced
							//是否第一次
							if (HeroModule.Ins.checkOneHeroIsFirstGetPoint(dataCode)) {
								status = HandBookItemState.canActive
							}
						} else {
							if (!config.isVoidHero)
								if (HeroModule.Ins.checkHandBookTransformReward(info.subType)) {
									status = HandBookItemState.hasRedPointAndActiced
									let transformLevel = HeroModule.Ins.getHeroMaxTransformLevelBySubtype(info.subType)
									transformSection = HeroTransformUtil.getTransformSectionByLevel(transformLevel)
								}
						}
					}

					let data: HandBookItemData = {
						code: dataCode,
						subType: info.subType,
						get: get,
						type: EEntityType_Common_Enum.EEntityTypeHero,
						// handBookConfig: info,
						color: info.color,
						handBookState: status,
						heroExt: {
							transformSection: transformSection
						}
					}
					dataList.push(data)
				}

			}
		}
		return dataList
	}

	/**
	 * 获取卡械列表
	 */
	getArtifactList() {
		let list = this.targetConfig.getAllInfo()
		let dataList = []
		this._haveCollectNum = 0
		list.forEach((info: HandBookOriginalData, index) => {
			let status = HandBookItemState.unActive
			let get = HeroArtifactModule.Ins.checkOneToyHasGetBySubType(info.subType)
			let dataCode = null
			if (get) {
				this._haveCollectNum++
				status = HandBookItemState.actived
				//找一下这个风物志有没有可以领取的积分
				let findCode = HeroArtifactModule.Ins.checkOneArtifactCanReceivePointCode(info.code)
				if (!findCode) {
					//没找到就要显示已经领取过列表中星级最大的那个风物志
					dataCode = HeroArtifactModule.Ins.findOneToyHasRewardMaxStarBysubType(info.subType);
				}
				else {
					dataCode = findCode
				}

				if (findCode) {
					status = HandBookItemState.hasRedPointAndActiced
					if (HeroArtifactModule.Ins.checkOneArtifactIsFirstGetPoint(info.subType)) {
						status = HandBookItemState.canActive
					}
				}
			}
			else {
				dataCode = info.code
			}

			let data: HandBookItemData = {
				code: dataCode,
				subType: info.subType,
				get: get,
				type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
				color: info.color,
				handBookState: status
			}
			dataList.push(data);
		})

		return dataList
	}


	/**获取武器列表 */
	getMagicList() {
		let list = this.targetConfig.getAllInfo()
		let dataList = []
		this._haveCollectNum = 0
		list.forEach((info: HandBookOriginalData) => {
			let status = HandBookItemState.unActive
			let get = MagicalModule.Ins.checkHasMagicByCode(info.code) ? true : false
			if (get) {
				this._haveCollectNum++
				status = HandBookItemState.actived
				if (MagicalModule.Ins.checkOneMagicHasRedPoint(info.code)) {
					status = HandBookItemState.hasRedPointAndActiced
					if (!MagicalModule.Ins.checkMagicIsFirstReceive(info.code)) {
						status = HandBookItemState.canActive
					}
				}
			}
			let data: HandBookItemData = {
				code: info.code,
				subType: info.subType,
				get: get,
				type: EEntityType_Common_Enum.EEntityTypeMagical,
				color: info.color,
				handBookState: status
			}
			dataList.push(data);

		})

		return dataList
	}

	/**获取皮肤列表 */
	getSkinList() {
		let list = this.targetConfig.getAllInfo()
		let filter =
			this.targetConfig?.filterConfig?.filterFunc ||
			function () {
				return true;
			};

		let filteData = this.curFilter ? this.targetConfig.filterConfig.data[this.curFilter.index] : undefined;
		let dataList = []
		this._haveCollectNum = 0
		list.forEach((info: HandBookOriginalData) => {
			if (filter(filteData, info)) {
				let status = HandBookItemState.unActive
				let get = false
				if (info.type == EEntityType_Common_Enum.EEntityTypeDerma) {
					get = HeroDermaModule.Ins.checkHasGetSkin(info.code) ? true : false
					if (get) {
						this._haveCollectNum++
						status = HandBookItemState.actived
						/**获得而且没有领取过 */
						if (!HeroDermaModule.Ins.checkSkinHasReceive(info.code)) {
							status = HandBookItemState.canActive
						}
					}
				}
				else if (info.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
					get = SummonerSkinModule.Ins.checkSkinHasGet(info.code)
					if (get) {
						this._haveCollectNum++
						status = HandBookItemState.actived
						if (!SummonerSkinModule.Ins.checkSkinHasReceive(info.code)) {
							status = HandBookItemState.canActive
						}
					}
				}
				let data: HandBookItemData = {
					code: info.code,
					subType: info.subType,
					get: get,
					type: info.type,
					color: info.color,
					handBookState: status
				}
				dataList.push(data);
			}

		})
		return dataList
	}


	/**
	 * 更新图鉴收集部分
	 */
	updateHandBookCollectPart() {
		let text = i18n(this.targetConfig.desc)
		let allNum = this.targetConfig.getAllInfo().length
		if (this.curHandBookType == HandBook_Type.Skin) {
			let data = this.targetConfig.filterConfig.data[this._curTabIndex]
			text = data.name
			if (data.type == EEntityType_Common_Enum.EEntityTypeDerma) {
				allNum = HeroDermaModule.Ins.getHandBookAllConfig().length
			}
			else if (data.type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
				allNum = SummonerSkinModule.Ins.getHandBookConfig().length
			}
		}
		let data: handBookUpPartData = {
			haveWillNum: this._haveCollectNum,
			allWillNum: allNum,
			text: text
		}
		this._upPart.data = data
	}

	/**小分类器初始化 */
	private resetFilterAndSorter() {
		if (this.targetConfig.filterConfig) {
			this.list_filter.node.active = true;
			if (this.curHandBookType == HandBook_Type.Hero) {
				this.list_filter.currentIndex = -999
				this.curFilter = undefined; // 重置筛选信息
				this._curTabIndex = -999
			}
			else if (this.curHandBookType == HandBook_Type.Skin) {
				this.list_filter.currentIndex = 0
				this._curTabIndex = 0
			}
			let dataList: ITabBarItemData[] = [];
			this.targetConfig.filterConfig.data.forEach((data, index) => {
				let dataI: ITabBarItemData = {
					icon: data.icon,
					index: index,
					isSelected: index == this._curTabIndex,
					text: data.name
				}
				dataList.push(dataI)
			});

			if (this.curHandBookType == HandBook_Type.Skin) {
				this.curFilter = dataList[0]
			}
			this.list_filter.setData(dataList);
			this.updateFilterRedpoint()
		} else {
			this.list_filter.node.active = false;
		}
	}




	/**
	 * 更新小分类器红点
	 */
	updateFilterRedpoint() {
		let a = this.targetConfig?.filterConfig?.data
		if (this.curHandBookType == HandBook_Type.Hero) {
			this.list_filter.node.children.forEach((value, index) => {
				let comp = value.getComponent(TabBarItemComponent);
				if (comp) {
					let data = comp.data;
					let profession = a[data.index].profession
					if (HeroModule.Ins.HeroBookRaceRedPoint.includes(profession)) {
						NoticeMgr.Ins.addNoticeImg(comp.noticeParent)
					}
					else {
						NoticeMgr.Ins.removeNoticeImg(comp.noticeParent)
					}
				}
			})
		}
		else if (this.curHandBookType == HandBook_Type.Skin) {
			this.list_filter.node.children.forEach((value, index) => {
				let comp = value.getComponent(TabBarItemComponent);
				if (comp) {
					let data = comp.data;
					let type = a[data.index].type;
					let redPoint = false
					if (type == EEntityType_Common_Enum.EEntityTypeDerma) {
						redPoint = HeroDermaModule.Ins.checkSkinHasUnReceive()
					}
					else if (type == EEntityType_Common_Enum.EEntityTypeSummonerDerma) {
						redPoint = SummonerSkinModule.Ins.checkSkinHasUnReceive()
					}

					if (redPoint) {
						NoticeMgr.Ins.addNoticeImg(comp.noticeParent)
					}
					else {
						NoticeMgr.Ins.removeNoticeImg(comp.noticeParent)
					}
				}
			})

		}
	}





	private _playRewardAnim(target: HeroModule, args: any[]): void {
		let worldPos: cc.Vec3 = args[0];
		let times: number = args[1];
		let nodePos = this._driftAnimContent.convertToNodeSpaceAR(worldPos);
		for (let i = 0; i < times; ++i) {
			let node = this._driftNodePool.pop() ?? cc.instantiate(this._driftNode);
			this._driftAnimContent.addChild(node);
			cc.tween(node)
				.set({ position: nodePos, scale: 0 })
				.delay((times - i - 1) * 0.18)
				.to(0.3, { scale: 2 }, { easing: cc.easing.backInOut })
				.to(0.3, { position: this._animTargetPos })
				.call(() => {
					node.removeFromParent();
					this._driftNodePool.push(node);
					this._collectEffect.node.active = true;
					this._collectEffect.play('ui_tujian_01', false, true);
				})
				.start();
		}
	}

	protected onClose(): void {
		super.onClose();
		if (this._driftAnimContent) {
			this._driftAnimContent.children.forEach((node) => {
				cc.Tween.stopAllByTarget(node);
				this._driftNodePool.push(node);
			});
			this._driftAnimContent.removeAllChildren();
		}
	}

	public destroy(): void {
		super.destroy();
		if (this._driftNode) {
			this._driftNode.destroy();
		}

		if (this._driftNodePool) {
			this._driftNodePool.forEach((node) => node.destroy());
		}
	}

	public close(isDestroy?: boolean): void {
		super.close()

		NoticeMgr.Ins.updateNotice(NoticeType.handBookEntryRedpoint)
	}
}



