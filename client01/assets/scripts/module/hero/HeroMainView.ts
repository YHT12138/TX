/*
 * @Author: yg
 * @Date: 2022/04/19
 * @Description:
 */

import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { PerformType } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { GuideModule } from "../guide/GuideModule";
import { HandBookMainView } from "../hand_book/HandBookMainView";
import { HeroAltarMainView } from "../heroAltar/views/HeroAltarMainView";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { SummonerModule } from "../summoner/SummonerModule";
import { SummonerModuleEventType } from "../summoner/types/SummonerModuleEventType";
import { WalletModule } from "../wallet/WalletModule";
import { HeroFormationView } from "./HeroFormationView";
import { HeroModule } from "./HeroModule";
import { HeroMainViewItem, IHeroMainViewItemData } from "./items/HeroMainViewItem";
import { EHeroEventType } from "./types/EHeroEventType";
import { HeroUtils } from "./utils/HeroUtils";
import { HeroBagView } from "./views/HeroBagView";

export interface IHeroMainViewData { }

@RefClass
export class HeroMainView extends BaseView {
	private _resourceBarComponent: ResourceBarComponent;
	private _heroList: ScrollerListComponent<IHeroMainViewItemData>;
	private _altarBtn: CommonButtonComponent;
	private _heroBtn: CommonButtonComponent;
	private _formationBtn: CommonButtonComponent;
	private _handBookBtn: CommonButtonComponent;

	private _altarBtnLabel: GameLabel;
	private _heroBtnLabel: GameLabel;
	private _handBookLabel: GameLabel;

	public constructor() {
		super();
		this.skinName = "hero/prefabs/heroMainView";
		// this.alwaysCache = true;
		this.isPlayDefaultCloseSound = false;
	}

	public init(root: cc.Node): void {
		super.init(root);
		this._resourceBarComponent = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
		this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
		this._heroList.setItemComponent(HeroMainViewItem);
		this._altarBtn = this.ResBase.getComponent("altarBtn", CommonButtonComponent);
		this._heroBtn = this.ResBase.getComponent("heroBtn", CommonButtonComponent);
		this._formationBtn = this.ResBase.getComponent("formationBtn", CommonButtonComponent);
		this._handBookBtn = this.ResBase.getComponent("handBookBtn", CommonButtonComponent);

		this._altarBtnLabel = this.ResBase.getComponent("altarBtnLabel", GameLabel);
		this._heroBtnLabel = this.ResBase.getComponent("heroBtnLabel", GameLabel);
		this._handBookLabel = this.ResBase.getComponent("handBookLabel", GameLabel);
	}

	public initRunData(): void {
		super.initRunData();
	}

	protected addEvents(): void {
		super.addEvents();

		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, false).allow) {
			UIUtils.setGrey(this._altarBtn.node, false)
		} else {
			UIUtils.setGrey(this._altarBtn.node, true)
		}
		this._altarBtn.addListener(BtnEventType.OnTouchTap, this.onClickAltarBtn, this);

		this._heroBtn.addListener(BtnEventType.OnTouchTap, this.onClickHeroBtn, this);
		this._formationBtn.addListener(BtnEventType.OnTouchTap, this.onClickFormationBtn, this);
		this._handBookBtn.addListener(BtnEventType.OnTouchTap, this.onClickHandBookBtn, this);
		this._heroList.addListener(ListEvent.ShowNodeUpdateFinish, this.heroListRenderComplete, this);

		HeroModule.Ins.addListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateFormationHeroList, this);
		SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		BagModule.Ins.addListener(BagModuleEventType.Update, this.onItemUpdate, this);
		WalletModule.Ins.addListener(EPropertyType_Property_Enum.EPropertyTypeGold, this.onItemUpdate, this);

		NoticeMgr.Ins.addNoticeListener(NoticeType.Hero_Bag_Entrance, this._heroBtn.node, { showNum: false, onlyCountOne: true });
		NoticeMgr.Ins.addNoticeListener(NoticeType.Hero_Put_On, this._formationBtn.node);
		NoticeMgr.Ins.addNoticeListener(NoticeType.handBookEntryRedpoint, this._handBookBtn.node, { showNum: false, onlyCountOne: true });
	}

	protected removeEvents(): void {
		super.removeEvents();
		this._altarBtn.removeListener(BtnEventType.OnTouchTap, this.onClickAltarBtn, this);
		this._heroBtn.removeListener(BtnEventType.OnTouchTap, this.onClickHeroBtn, this);
		this._formationBtn.removeListener(BtnEventType.OnTouchTap, this.onClickFormationBtn, this);
		this._handBookBtn.removeListener(BtnEventType.OnTouchTap, this.onClickHandBookBtn, this);
		this._heroList.removeListener(ListEvent.ShowNodeUpdateFinish, this.heroListRenderComplete, this);

		HeroModule.Ins.removeListener(EHeroEventType.OnFormationHeroInfoUpdate, this.updateFormationHeroList, this);
		SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this.onSummonerInfoUpdate, this);
		BagModule.Ins.removeListener(BagModuleEventType.Update, this.onItemUpdate, this);
		WalletModule.Ins.removeListener(EPropertyType_Property_Enum.EPropertyTypeGold, this.onItemUpdate, this);

		NoticeMgr.Ins.removeNoticeListener(NoticeType.Summoner_Upgrade_And_Upsection);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.Hero_Bag_Entrance);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.Hero_Put_On);
		NoticeMgr.Ins.removeNoticeListener(NoticeType.handBookEntryRedpoint);
	}

	public updateView(arg?: IHeroMainViewData): void {
		super.updateView(arg);
		this.updateResourceBar();
		this.updateFormationHeroList();

		//审核服配置 队伍-货币栏,顶部功能按钮
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
		    this._resourceBarComponent.node.active = false;
			this._altarBtn.node.active = false;
	        this._heroBtn.node.active = false;
	        this._handBookBtn.node.active = false;
			this._altarBtnLabel.node.active = false;
		    this._heroBtnLabel.node.active = false;
		    this._handBookLabel.node.active = false;
		}
	}

	private heroListRenderComplete() {
		GuideModule.Ins.tiggerCheck();
	}

	private updateResourceBar(): void {
		let costInfo: { [code: number]: number } = {};
		HeroUtils.getHeroLevelCfgCost(1).forEach((cost) => {
			costInfo[cost[1]] = cost[0];
		});
		HeroUtils.getHeroUpSectionCost(0).forEach((cost) => {
			costInfo[cost[1]] = cost[0];
		});
		let datas: any[][] = [];
		for (let code in costInfo) {
			datas.push([costInfo[code], +code, true]);
		}
		// console.log("updateResourceBar datas ", datas);
		this._resourceBarComponent.setData({ data: datas });
	}

	private updateFormationHeroList(): void {
		let listData: IHeroMainViewItemData[] = [];
		let formationHeros = HeroModule.Ins.uuidListOnPos;

		listData.push({
			heroInfo: undefined,
			showBg: false,
			lock: false,
			isSelf: true,
		});

		for (let i = 0; i < formationHeros.length; i++) {
			let uuid = formationHeros[i];
			if (uuid) {
				listData.push({
					heroInfo: HeroModule.Ins.getHero(uuid),
					showBg: listData.length % 2 == 1,
					lock: i >= 5,
				});
			}
		}

		let seat = 6
		//审核服配置 队伍空位屏蔽
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            seat = 0;
        }

		for (let i = listData.length; i < seat; i++) {
			listData.push({
				heroInfo: undefined,
				showBg: false,
				lock: false,
			});
		}
		console.log("listData ", listData);
		this._heroList.replaceAll(listData);
		this._heroList.emptyTip.active = listData.length == 0;

		//数据刷新后通知
		GuideModule.Ins.tiggerCheck();
	}

	public getHeroLevelBtn(code: number) {
		let item: cc.Node = undefined;
		if (code == 0) {
			item = this._heroList.getItemByIndex(0);
		} else {
			for (let index = 0; index < this._heroList.dataProvider.length; index++) {
				let data = this._heroList.dataProvider[index];
				if (data.heroInfo && data.heroInfo.code == code) {
					item = this._heroList.getItemByIndex(index);
					break;
				}
			}
		}

		if (item) {
			return item.getChildByName("upLevelBtn");
		} else {
			return null;
		}
	}

	private onItemUpdate(): void {
		// 更新按钮状态
		this.updateFormationHeroList();
	}

	private onSummonerInfoUpdate(): void {
		this.updateFormationHeroList();
	}

	private onClickAltarBtn(): void {
		if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroAltar, true).allow)
			UIMgr.Ins.open(HeroAltarMainView, UILayerType.View);
	}
	private onClickHeroBtn(): void {
		UIMgr.Ins.open(HeroBagView, UILayerType.View);
	}

	private onClickFormationBtn(): void {
		UIMgr.Ins.open(HeroFormationView, UILayerType.View,{forceHideMulTeam:true});
	}

	private onClickHandBookBtn(): void {
		UIMgr.Ins.open(HandBookMainView, UILayerType.View);
	}

	protected onClose() {
		AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
		super.onClose();
	}
}
