
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BagModule } from "./BagModule";
import { BagArtifactSelecter } from "./selecter/BagArtifactSelecter";
import { BagChipSelecter } from "./selecter/BagChipSelecter";
import { BagItemSelecter } from "./selecter/BagItemSelecter";
import { IBagFilterItem, IBagSelecter } from "./selecter/IBagSelecter";
import { BAG_ITEM_TYPE } from "./types/BagItemType";
import { BagModuleEventType } from "./types/BagModuleEventType";
import { CommonModule } from "../common/CommonModule";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { NoticeType } from "../notice/NoticeType";
import { GameSprite } from "../../extension/game/GameSprite";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { GameButton } from "../../extension/game/GameButton";
import { ItemDataLoader } from "../common/entites/loader/ItemDataLoader";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { HeroArtifactDataLoader } from "../common/entites/loader/HeroArtifactDataLoader";
import { HeroArtifact_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { BagGiftSelecter } from "./selecter/BagGiftSelecter";
import { BaseView } from "../../core/view/compoment/BaseView";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BagRuneSelecter } from "./selecter/BagRuneSelecter";
import { RuneModule } from "../rune/RuneModule";
import { RuneModuleEventType } from "../rune/types/RuneModuleEventType";
import { ListView } from "../../component/ui/list/ListView";
import { HeroAttrItemComponent } from "../common/component/HeroAttrItemComponent";
import { HERO_RUNE_LEVEL, ITEM_COLOR_2_FRAME_PLUS } from "../../core/constant/ClientEnum";
import { HeroModule } from "../hero/HeroModule";
import { HeroLO } from "../../config/HeroLO";
import { AvatarLO } from "../../config/AvatarLO";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { BagMagicalSelecter } from "./selecter/BagMagicalSelecter";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { BagItemData } from "./view/BagItem";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { RuneAllReSolveView } from "../rune/RuneAllReSolveView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { ConstLO } from "../../config/ConstLO";
import { EPropType_Prop_Enum } from "../../proxy/proto/PropProto";
import { GameSpine } from "../../extension/game/GameSpine";
import { HeroArtifactBaptizeResetR_HeroArtifact_S2C } from "../../proxy/proto/HeroArtifactProto";
import { BagSoulJadeSelecter } from "./selecter/BagSoulJadeSelecter";
import { HeroSoulJadeDataLoader } from "../common/entites/loader/HeroSoulJadeDataLoader";
import { SoulJadeModule } from "../soulJade/SoulJadeModule";
import { SoulJadeModuleEventType } from "../soulJade/types/SoulJadeModuleEventType";
import { SoulJadeAllSolveView } from "../soulJade/SoulJadeAllSolveView";

@RefClass
export class BagView extends BaseView {
	private _tabBar!: TabBarComponent;
	private _listCmp!: ScrollerListComponent<BagItemData>;
	private curType: number = -1;
	public targetConfig!: IBagSelecter;
	private _runeLevel: cc.Label;
	private _itemIcon: GameSprite;
	public curFilter?: IBagFilterItem;
	private _btnClose: GameButton;
	private _itemDesc: cc.Label;
	private _itemNum: cc.Label;
	private _itemName: cc.Label;
	private _contentNode: cc.Node;
	private _btnUse: GameButton;
	private _view: cc.Node;
	private _view_widget: cc.Widget;

	private _viewWidget: cc.Widget;
	private _showItemNode: cc.Node;
	private _btnUseLab: cc.Label;
	private _itemBg: GameSprite;
	private _btnUseIcon: GameSprite;
	private _upLevelAttrList: ListView;
	private _name_bg_2: cc.Node;
	private _runeInHeroName: cc.Label;
	private _ColorBtn: CommonButtonComponent;
	private _capacity_lb: cc.Label;
	private _runeSpine: GameSpine;


	private _ScrollView_widget: cc.Widget;
	/**选中每次重新打开页面及切页签会重置为0 */
	private _curClickIndex = 0

	public ITEM_TYPE_SELECTER = {
		[BAG_ITEM_TYPE.ITEM]: new BagItemSelecter(),
		[BAG_ITEM_TYPE.CHIP]: new BagChipSelecter(),
		[BAG_ITEM_TYPE.GIFTBAG]: new BagGiftSelecter(),
		[BAG_ITEM_TYPE.ARTIFACT]: new BagArtifactSelecter(),
		[BAG_ITEM_TYPE.RUNE]: new BagRuneSelecter(),
		[BAG_ITEM_TYPE.MAGICAL]: new BagMagicalSelecter(),
		[BAG_ITEM_TYPE.SoulJade]: new BagSoulJadeSelecter(),
	};

	public constructor() {
		super();
		this.skinName = `bag/prefabs/view/bag_view`;
		this.isOpaque = true;
		this.isPlayDefaultCloseSound = false;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node) {
		super.init(root);
		this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent) as TabBarComponent;
		this._listCmp = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
		// this._listCmp = this.ResBase.getComponent("content_main", ScrollerListComponent);
		this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
		this._itemIcon = this.ResBase.getComponent("itemIcon", GameSprite);
		this._itemDesc = this.ResBase.getComponent("itemDesc", cc.Label);
		this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
		this._itemName = this.ResBase.getComponent("itemName", cc.Label);
		this._contentNode = this.ResBase.getNode("contentNode");
		this._btnUse = this.ResBase.getComponent("btnUse", GameButton);
		this._itemBg = this.ResBase.getComponent("itemBg", GameSprite);
		this._showItemNode = this.ResBase.getNode("showItemNode");
		this._view = this.ResBase.getNode("view");
		this._view_widget = this.ResBase.getComponent("view", cc.Widget);

		this._btnUseLab = this.ResBase.getComponent("btnUseLab", cc.Label);
		this._viewWidget = this.ResBase.getComponent("view", cc.Widget);
		this._btnUseIcon = this.ResBase.getComponent("btnUse", GameSprite);
		this._upLevelAttrList = this.ResBase.getComponent("upLevelAttrList", ListView);
		this._upLevelAttrList.setItemComponent(HeroAttrItemComponent)
		this._runeLevel = this.ResBase.getComponent("runeLevel_bag", cc.Label);
		this._name_bg_2 = this.ResBase.getNode("name_bg_2");
		this._runeInHeroName = this.ResBase.getComponent("runeInHeroName", cc.Label);
		this._ScrollView_widget = this.ResBase.getComponent("ScrollView", cc.Widget);
		this.initTabbar();
		this._curClickIndex = 0
		this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
		this._capacity_lb = this.ResBase.getComponent("capacity_lb", cc.Label);
		this._runeSpine = this.ResBase.getComponent("runeSpine", GameSpine);

	}
	/**
	 * 初始化分类器
	 */
	private initTabbar() {
		let tabbarData: ITabBarItemData[] = [];
		let typeNotice = {

			[BAG_ITEM_TYPE.GIFTBAG]: NoticeType.bagItemRedpoint,
			[BAG_ITEM_TYPE.ARTIFACT]: NoticeType.bagToyRedpoint,

		}
		let arrIndex = [
			BAG_ITEM_TYPE.GIFTBAG,
			BAG_ITEM_TYPE.ITEM,
			BAG_ITEM_TYPE.CHIP,
			BAG_ITEM_TYPE.ARTIFACT,
			BAG_ITEM_TYPE.RUNE,
			BAG_ITEM_TYPE.MAGICAL,
			//屏蔽背包魂玉
			//BAG_ITEM_TYPE.SoulJade,
		]

		arrIndex.forEach((value) => {
			let selecter = this.ITEM_TYPE_SELECTER[value] as IBagSelecter;
			tabbarData.push({
				icon: selecter.barSource.up,
				index: Number(value),
				notice: typeNotice[value],
				text: selecter.desc,
				noticeParams: { scale: 0.8, x: 24, y: 25 }
			});
			if (typeNotice[value]) {
				NoticeMgr.Ins.updateNotice(typeNotice[value])
			}
		})
		this._tabBar.setData(tabbarData);
		this._tabBar.onItemSelectCallback = this.updateTab.bind(this);
	}

	public getCurTagIndex() {
		return this.curType;
	}

	public getItemIndex(code: number) {
		let lst = this._listCmp.dataProvider
		for (let i = 0; i < lst.length; i++) {
			let d = lst[i];
			if (d.info.code == code) {
				return i;
			}
		}
		return -1;
	}

	public initRunData(args?: any): void {
		super.initRunData();
		this.curType = -1
		this._curClickIndex = 0

		// 处理页签
		let defaultType = this.curType > 0 ? this.curType : BAG_ITEM_TYPE.GIFTBAG;
		this._tabBar.setIndex(args?.type != undefined ? args.type : defaultType);
	}

	private updateTab(index: number) {
		if (this.curType == index) return
		if (this.curType != index) {
			this.curType = index;
			let oldConfig = this.targetConfig;
			if (oldConfig && oldConfig.noticeType) {
				NoticeMgr.Ins.removeNoticeListener(oldConfig.noticeType);
			}
			this.targetConfig = this.ITEM_TYPE_SELECTER[this.curType];
			this.curFilter = undefined;
			CommonModule.Ins.dispatchEvent(CommonModuleEventType.BagViewSwitchTab, this.curType);
		}
		if (this.curType == BAG_ITEM_TYPE.RUNE || this.curType == BAG_ITEM_TYPE.SoulJade) {
			this._ColorBtn.node.active = true
		}
		else {
			this._ColorBtn.node.active = false
		}

		this._curClickIndex = 0
		this.updateList();
	}

	public updateList() {
		this._contentNode.opacity = 255
		this._btnUse.node.active = true
		let dataList = [];
		let filter =
			(this.targetConfig.filterConfig && this.targetConfig.filterConfig.filterFunc) ||
			function () {
				return true;
			};
		let allInfo = this.targetConfig.getAllInfo();
		if (allInfo) {
			for (let i = 0; i < allInfo.length; i++) {
				let info = allInfo.get(i)
				if (!this.curFilter || filter(this.curFilter, info)) {
					let pushData: BagItemData = {
						info: info,
						isChoose: false,
						itemType: this.curType,
					}
					dataList.push(pushData);
				}
			}
		}


		//说明道具可能消耗了，导致选中的目标消失,默认选中最后一个
		if (dataList.length > 0 && (dataList.length - 1 < this._curClickIndex)) this._curClickIndex = dataList.length - 1;

		this._view_widget.updateAlignment()
		let sorters = this.targetConfig?.sorters;
		dataList.sort(sorters[0].sortFunc)
		//将选中信息传过去
		dataList.forEach((value, index) => {
			value.isChoose = index == this._curClickIndex
		})
		if (this._listCmp.dataProvider.length == dataList.length) {
			this._listCmp.replaceAll(dataList);
		} else {
			this._listCmp.dataProvider = (dataList);
		}
		// if (dataList.length == 0){
		// 	this.root.getChildByName("showItemNode").getChildByName("bg").active = false;
		// }else {
		// 	this.root.getChildByName("showItemNode").getChildByName("bg").active = true;
		// }
		this.updateCapacity()
		this.updateDescPart()
	}

	//容量
	updateCapacity() {
		if (this.curType == BAG_ITEM_TYPE.MAGICAL) {
			this._capacity_lb.node.parent.active = true
			let cur = this._listCmp.dataProvider.length
			let max = ConstLO.get('PetBagMaxSize').constValue
			this._capacity_lb.string = i18n`容量:${cur}/${max}`;
		}
		else {
			this._capacity_lb.node.parent.active = false
		}
	}

	//升星选中的选择框会动态变化，我们特殊处理
	toyUpSatrCallBack(args, args1) {
		//更新选中，
		let preToyData: HeroArtifact_GameDef_S2C = args1[0][0]
		this._contentNode.opacity = 255
		let dataList = [];
		let filter =
			(this.targetConfig.filterConfig && this.targetConfig.filterConfig.filterFunc) ||
			function () {
				return true;
			};
		let allInfo = this.targetConfig.getAllInfo();
		if (allInfo) {
			for (let i = 0; i < allInfo.length; i++) {
				let info = allInfo.get(i)
				if (!this.curFilter || filter(this.curFilter, info)) {
					let pushData: BagItemData = {
						info: info,
						isChoose: false,
						itemType: this.curType
					}
					dataList.push(pushData);
				}
			}
		}
		let sorters = this.targetConfig?.sorters;
		dataList.sort(sorters[0].sortFunc)

		//升星后
		let findToy = HeroArtifactModule.Ins.getToyUpStarReallyInfo(preToyData);
		let find = null
		dataList.forEach((value, index) => {
			if (find) return
			let info: HeroArtifactDataLoader = value.info
			if (findToy.uuid == info.uuid) {
				value.isChoose = true;
				this._curClickIndex = index
				find = true
			}
		})


		this._listCmp.replaceAll(dataList)
		this.updateCapacity()
		this.updateDescPart()

	}

	private _updateArtifactItemIndex(findToy: HeroArtifact_GameDef_S2C): void {
		this._contentNode.opacity = 255
		let dataList = [];
		let filter =
			(this.targetConfig.filterConfig && this.targetConfig.filterConfig.filterFunc) ||
			function () {
				return true;
			};
		let allInfo = this.targetConfig.getAllInfo();
		if (allInfo) {
			for (let i = 0; i < allInfo.length; i++) {
				let info = allInfo.get(i)
				if (!this.curFilter || filter(this.curFilter, info)) {
					let pushData: BagItemData = {
						info: info,
						isChoose: false,
						itemType: this.curType
					}
					dataList.push(pushData);
				}
			}
		}
		let sorters = this.targetConfig?.sorters;
		dataList.sort(sorters[0].sortFunc)

		let find = null
		dataList.forEach((value, index) => {
			if (find) return
			let info: HeroArtifactDataLoader = value.info
			if (findToy.uuid == info.uuid) {
				value.isChoose = true;
				this._curClickIndex = index
				find = true
			}
		})


		this._listCmp.replaceAll(dataList)
		this.updateCapacity()
		this.updateDescPart()
	}

	private _onHeroArtifactBaptizeRResponse(target: HeroArtifactModule, args: any[]): void {
		this.updateList()
	}

	private _onHeroArtifactBaptizeExchangeRResponse(target: HeroArtifactModule, args: any[]): void {
		this.updateList()
	}

	private _onHeroArtifactBaptizeResetRResponse(target: HeroArtifactModule, args: any[]): void {
		let s2c: HeroArtifactBaptizeResetR_HeroArtifact_S2C = args[0];
		if (!s2c?.heroArtifactList?.length) return;

		let findToy: HeroArtifact_GameDef_S2C;
		if (s2c.heroArtifactList.length > 1) {
			// 有堆叠，数量不为0的就是堆叠后的
			for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
				let artifact = s2c.heroArtifactList.get(i);
				if (artifact.num > 0) {
					findToy = artifact;
					break;
				}
			}
		} else {
			// 未堆叠，uuid不变
			findToy = s2c.heroArtifactList.get(0);
		}
		if (!findToy) {
			this.logWarning('找不到洗练后的风物志');
			return;
		}

		this._updateArtifactItemIndex(findToy);
	}


	protected addEvents() {
		BagModule.Ins.addListener(BagModuleEventType.Update, this.updateList, this);
		UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this.onViewOpen, this)
		UIMgr.Ins.addListener(UIEventType.StartCloseAnimation, this.onViewClose, this)
		this._btnClose.addListener(BtnEventType.OnTouchTap, this.close, this)
		this._listCmp.addItemTouchEvent(this.touchItemCallback, this)
		this._btnUse.addListener(BtnEventType.OnTouchTap, this.openUseItemView, this)
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyUpStar, this.toyUpSatrCallBack, this);
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ShowToyBaptizeUnlockRedUpdate, this.updateList, this);
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this);
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
		HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._onHeroArtifactBaptizeResetRResponse, this);

		RuneModule.Ins.addListener(RuneModuleEventType.RuneListUpdate, this.updateList, this)
		RuneModule.Ins.addListener(RuneModuleEventType.RunePutDownEvent, this.updateList, this)

		SoulJadeModule.Ins.addListener(SoulJadeModuleEventType.SoulJadeListUpdate, this.updateList, this)
		SoulJadeModule.Ins.addListener(SoulJadeModuleEventType.SoulJadePutDownEvent, this.updateList, this)

		MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this.updateList, this);
		this._ColorBtn.addListener(BtnEventType.OnTouchTap, this.allRuneResolveFunc, this)

	}

	protected removeEvents() {
		BagModule.Ins.removeListener(BagModuleEventType.Update, this.updateList, this);
		this._btnClose.removeListener(BtnEventType.OnTouchTap, this.close, this)
		if (this.targetConfig && this.targetConfig.noticeType) {
			NoticeMgr.Ins.removeNoticeListener(this.targetConfig.noticeType);
		}
		UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this.onViewOpen, this)
		UIMgr.Ins.removeListener(UIEventType.StartCloseAnimation, this.onViewClose, this)
		this._listCmp.removeItemTouchEvent(this.touchItemCallback, this)
		this._btnUse.removeListener(BtnEventType.OnTouchTap, this.openUseItemView, this)
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyUpStar, this.toyUpSatrCallBack, this);
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ShowToyBaptizeUnlockRedUpdate, this.updateList, this);
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this);
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
		HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._onHeroArtifactBaptizeResetRResponse, this);
		RuneModule.Ins.removeListener(RuneModuleEventType.RuneListUpdate, this.updateList, this)
		RuneModule.Ins.removeListener(RuneModuleEventType.RunePutDownEvent, this.updateList, this)

		SoulJadeModule.Ins.removeListener(SoulJadeModuleEventType.SoulJadeListUpdate, this.updateList, this)
		SoulJadeModule.Ins.removeListener(SoulJadeModuleEventType.SoulJadePutDownEvent, this.updateList, this)

		this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this.allRuneResolveFunc, this)
		MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this.updateList, this);
	}

	openUseItemView() {
		if (this.targetConfig?.onUseBtnClick) {
			this.targetConfig.onUseBtnClick(this._listCmp.dataProvider[this._curClickIndex]);
		}
	}

	//批量分解
	allRuneResolveFunc() {

        if(this.curType == BAG_ITEM_TYPE.RUNE) {
			if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Rune, true).allow) {
				let list = RuneModule.Ins.runeList
				for (let i = 0; i < list.length; i++) {
					let a = list[i]
					if (!a.heroUuid && a.level < 4) {
						UIMgr.Ins.open(RuneAllReSolveView, UILayerType.View)
						return
					}
				}
				PopMgr.Ins.show(i18n('暂无可分解护身符'))
			}
		}else if(this.curType == BAG_ITEM_TYPE.SoulJade) {
			if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SoulJade, true).allow) {
				let list = SoulJadeModule.Ins.soulJadeList
				for (let i = 0; i < list.length; i++) {
					UIMgr.Ins.open(SoulJadeAllSolveView, UILayerType.View)
					return
				}
				PopMgr.Ins.show(i18n('暂无可分解魂玉'))
			}
		}
	}

	/**
	 *
	 * @param args
	 * @param index
	 * @param data
	 * @returns 点击选中回调
	 */
	touchItemCallback(args, index, data) {
		if (this._curClickIndex == index) return

		let dataList = this._listCmp.dataProvider;
		//前一关变回去
		let preData = dataList[this._curClickIndex];
		preData.isChoose = false;
		this._listCmp.updateItem(this._curClickIndex, preData);

		//这一个选中
		this._curClickIndex = index
		let curData = dataList[this._curClickIndex];
		curData.isChoose = true;
		this._listCmp.updateItem(this._curClickIndex, curData);
		this.updateDescPart()
	}

	/**
	 *
	 * @returns 更新道具描述
	 */
	updateDescPart() {
		if (this._listCmp.dataProvider.length <= 0) {
			this._btnUse.node.active = false
			this._contentNode.opacity = 0
			return
		}
		let data = this._listCmp.dataProvider[this._curClickIndex];
		let showUseBtn = this.targetConfig?.showUseBtn ? this.targetConfig.showUseBtn(data) : true;
		this._btnUse.node.active = showUseBtn;

		let info = data.info as ItemDataLoader;
		this._name_bg_2.width = 183;
		let spine = undefined;
		let spineAniName = undefined;
		if (this.curType == BAG_ITEM_TYPE.RUNE) {
			if (data.info.originData.heroUuid) {
				this._btnUseIcon.source = ResPathUtils.getCommonTexturePath('btn/beibao6_btn_peiyang');
				this._btnUseLab.string = i18n('拆 卸')
				this._runeInHeroName.node.active = true
				let hero = HeroModule.Ins.getHero(data.info.originData.heroUuid);
				let heroConfig = HeroLO.get(hero.code)
				this._runeInHeroName.string = AvatarLO.get(heroConfig.avatarCode).name
				this._name_bg_2.width = 250
			}
			else {
				this._btnUseIcon.source = 'resources/ui/common/btn/beibao6_btn_peiyang'
				this._btnUseLab.string = i18n('分 解')
				this._runeInHeroName.node.active = false
			}
			this._upLevelAttrList.node.opacity = 255
			this._itemDesc.node.opacity = 0
			let needLoader = data.info as HeroRuneDataLoader;
			if (needLoader.color == 7) {
				spine = needLoader.effectSource;
				spineAniName = needLoader.effectAnim;
			}
			let attr = JSON.parse(needLoader.attr);
			let attrList = []
			attr.forEach((value, index) => {
				let type = value[0];
				let num = value[1];
				attrList.push({ type: type, value: num, valuePrefix: '+', toFixed: 2 });
			})
			needLoader.originData?.choseAttr?.foreach?.((type, value) => {
				attrList.push({ type: type, value: value, valuePrefix: '+', toFixed: 2 });
			})
			this._upLevelAttrList.dataProvider = attrList;
			this._runeLevel.string = HERO_RUNE_LEVEL[needLoader.level]

			this._runeLevel.node.opacity = 255
		}else if(this.curType == BAG_ITEM_TYPE.SoulJade){
			// 魂玉
			if (data.info.originData.heroUuid) {
				this._btnUseIcon.source = ResPathUtils.getCommonTexturePath('btn/beibao6_btn_peiyang');
				this._btnUseLab.string = i18n('拆 卸')
				this._runeInHeroName.node.active = true
				let hero = HeroModule.Ins.getHero(data.info.originData.heroUuid);
				let heroConfig = HeroLO.get(hero.code)
				this._runeInHeroName.string = AvatarLO.get(heroConfig.avatarCode).name
				this._name_bg_2.width = 250
			}
			else {
				this._btnUseIcon.source = 'resources/ui/common/btn/beibao6_btn_peiyang'
				this._btnUseLab.string = i18n('分 解')
				this._runeInHeroName.node.active = false
			}

			this._upLevelAttrList.node.opacity = 255
			this._itemDesc.node.opacity = 0
			this._runeLevel.node.opacity = 0

			let needLoader = data.info as HeroSoulJadeDataLoader;
			// 属性展示
			let attr = JSON.parse(needLoader.attr);
			let attrList = []
			attr.forEach((value, index) => {
				let type = value[0];
				let num = value[1];
				attrList.push({ type: type, value: num, valuePrefix: '+', toFixed: 2 });
			})
			this._upLevelAttrList.dataProvider = attrList;

		}else {
			this._runeLevel.node.opacity = 0

			/** 添加改造石碎片 */
			let btnLab: string = "";
			if (this.curType == BAG_ITEM_TYPE.ARTIFACT || this.curType == BAG_ITEM_TYPE.MAGICAL) {
				btnLab = i18n('查看详情');
			} else if ((data.info as ItemDataLoader)?.config?.type == EPropType_Prop_Enum.EPropTypeChip2) {
				btnLab = i18n('合 成');
			} else {
				btnLab = i18n('使 用');
			}
			this._btnUseLab.string = btnLab;

			this._btnUseIcon.source = 'resources/ui/common/btn/beibao6_btn_peiyang'
			this._upLevelAttrList.node.opacity = 0
			this._itemDesc.node.opacity = 255
			this._itemDesc.string = info.config.desc
			this._runeInHeroName.node.active = false
		}




		this._itemBg.source = ITEM_COLOR_2_FRAME_PLUS[info.color];


		if (spine) {
			this._itemIcon.node.active = false;
			this._runeSpine.node.active = true;
			this._runeSpine.source = spine;
			this._runeSpine.play(spineAniName, true, true);
		}
		else {
			this._itemIcon.node.active = true;
			this._runeSpine.node.active = false;
			this._itemIcon.source = ResPathUtils.getShuzhiPath(info.config.icon)

		}

		if (info.num < 0) {
			this._itemNum.string = `${NumberFormatUtils.formatNumStyle1(info.num)}`
		} else {
			this._itemNum.string = `x${NumberFormatUtils.formatNumStyle1(info.num)}`
		}
		this._itemName.string = info.name
	}
	onViewOpen(uiMgr: UIMgr, args: any[]) {
		
	}

	public close(isDestroy?: boolean): void {
		super.close()
		this.curType = -1
	}

	public onClose() {
		super.onClose();
		AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
	}

	onViewClose(uiMgr: UIMgr, args: any[]) {
		NoticeMgr.Ins.updateNotice(NoticeType.bagEntryRedpoint)
	}
}