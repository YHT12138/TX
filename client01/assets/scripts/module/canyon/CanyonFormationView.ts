import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { ClassUtils } from "../../extension/utils/ClassUtils";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { ChangeFormation_CanyonHero_C2S, PutHeroDown_CanyonHero_C2S, PutHeroOn_CanyonHero_C2S } from "../../proxy/proto/CanyonHeroProto";
import { CanyonHeroPutDownType_Canyon_Enum, CanyonStatusType_Canyon_Enum, EnterInto_Canyon_C2S } from "../../proxy/proto/CanyonProto";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum, HeroPutDownType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { CanyonHeroProxy } from "../../proxy/proxy/CanyonHeroProxy";
import { CanyonProxy } from "../../proxy/proxy/CanyonProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroModule } from "../hero/HeroModule";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../hero/items/HeroFormationChangePosItemComp";
import { HeroSelectView, IHeroSelectViewData } from "../hero/views/HeroSelectView";
import { CanyonBattleView } from "./CanyonBattleView";
import { CanyonBuffListView } from "./CanyonBuffListView";
import { CanyonModule } from "./CanyonModule";
import { CanyonFormationHeroItemItem } from "./components/CanyonFormationHeroItemItem";
import { CanyonEventType } from "./types/CanyonEventType";
import { CanyonFormationHeroItemItemVo } from "./vos/CanyonFormationHeroItemItemVo";

/**该类用于玩家主阵容的操作 */
@RefClass
export class CanyonFormationView extends BasePanel {
	private _closeBtn: CommonButtonComponent;
	private _tabBar: TabBarComponent;
	private _list: ScrollerListComponent<CanyonFormationHeroItemItemVo>;
	private _formationComp: HeroFormationChangePosItemComp;
	private _fightNum: cc.Label;
	private format_tip_lb: cc.Label;
	private enter_btn: CommonButtonComponent;
	private talent_btn: GameButton;

	private _currentIndex: number;

	private _heroList: Hero_GameDef_S2C[] = [];
	//
	private _module: CanyonModule = CanyonModule.Ins;

	public constructor() {
		super();
		this.skinName = `canyon/prefabs/view/canyon_formation_view`;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node): void {
		super.init(root);
		this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
		this._tabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
		this._list = this.ResBase.getComponent("content", ScrollerListComponent);
		this._list.setItemComponent(CanyonFormationHeroItemItem);
		this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
		this._fightNum = this.ResBase.getComponent("fightNum", cc.Label);
		this.format_tip_lb = this.ResBase.getComponent("format_tip_lb", cc.Label);
		this.enter_btn = this.ResBase.getComponent("enter_btn", CommonButtonComponent);
		this.talent_btn = this.ResBase.getComponent("talent_btn", GameButton);

		this._closeBtn.node.y += DeviceUtils.Ins.statusBarHeight / 2;

		this._initTabBar();
	}

	public initRunData(): void {
		super.initRunData();
	}

	public updateView(args?: any): void {
		super.updateView(args);
		// 更新上方阵容信息
		this._updateFormation();
		// 更新下方英雄列表信息
		this._tabBar.setIndex(TabBarComponent.NONE);
		// 更新战力
		// this._updateFightNum();

		if (this._module.stageInfo.status == CanyonStatusType_Canyon_Enum.Challenging) {
			this.format_tip_lb.string = i18n("设置的阵容将会在下一关生效");
			this.enter_btn.node.active = false;
		} else if (this._module.stageInfo.status == CanyonStatusType_Canyon_Enum.Ready) {
			this.format_tip_lb.string = i18n("请选择出战的队士");
			this.enter_btn.node.active = true;
		}
	}

	private _updateFormation(): void {
		let uuid2PosMap: { [uuid: string]: number } = {};
		this._module.heroInPos.forEach((uuid: string) => {
			uuid2PosMap[uuid] = this._module.getHeroByUuid(uuid).hero.pos;
		});

		let formationData: IHeroFormationChangePosItemCompData;
		formationData = {
			uuid2PosMap: uuid2PosMap,
		};
		formationData.onHeroPutOn = this._onPutOnHero.bind(this);
		formationData.tryHeroPutOn = this._tryPutOnHero.bind(this);
		formationData.onHeroPutDown = this._onPutDownHero.bind(this);
		formationData.onHeroSwap = this._onFormationChange.bind(this);
		formationData.getHeroInfoFunc = this._getHeroByUuid.bind(this);
		formationData.tryHeroPutDown = this._tryPutDownHero.bind(this);
		this._formationComp.setData(formationData);
	}

	// /**更新战力 */
	// private _updateFightNum(): void {
	// 	let fightCapAll = 0;

	// 	this._module.heroInPos.forEach((uuid: string) => {
	// 		fightCapAll += this._module.getHeroByUuid(uuid).hero.fightCap;
	// 	});

	// 	this._fightNum.string = NumberFormatUtils.formatNumStyle1(fightCapAll);
	// }

	private _updateTab(index: number): void {
		this._currentIndex = index;
		this._updateHeroList();
	}

	private _initTabBar(): void {
		let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
		let dataList: ITabBarItemData[] = [];
		for (let i = 0; i < filterTypeList.length; i++) {
			let profession = filterTypeList[i];
			dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
		}
		this._tabBar.canDisselect = true;
		this._tabBar.onItemSelectCallback = this._updateTab.bind(this);
		this._tabBar.setData(dataList);
	}

	private _updateHeroList(): void {
		let dataList: CanyonFormationHeroItemItemVo[] = [];
		let heroList = this.getHeroList(this._heroList, true);
		let filteredHeroList = heroList.filter((hero: Hero_GameDef_S2C, index: number) => {
			let heroLO = HeroLO.get(hero.code);

			let profession = heroLO.profession
			if (heroLO.isVoidHero && hero.boundHeroUuid) {
				let bindHero = CanyonModule.Ins.getHeroByUuid(hero.boundHeroUuid)
				if (bindHero) {
					profession = HeroLO.get(bindHero.hero.code).profession
				}
			}
			if (profession) {
				return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == profession
			}
			return false;
		});

		for (let i = 0; i < filteredHeroList.length; i++) {
			let filteredHero = filteredHeroList[i];
			dataList.push({
				hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid, originData: filteredHero },
				onSelect: this._onHeroSelect.bind(this),
				formationPos: this._formationComp.getCurPosByUuid(filteredHero.uuid),
			});
		}
		this._list.replaceAll([].concat(dataList));
		this._list.emptyTip.active = dataList.length == 0;
	}

	private getHeroList(out: Hero_GameDef_S2C[], forceUpdata: boolean = false): Hero_GameDef_S2C[] {
		out.length = 0;
		let allHeroList = this._module.heroList;
		allHeroList.forEach((hero) => {
			out.push(hero.hero);
		});
		out.sort((infoA, infoB) => {
			let heroLOA = HeroLO.get(infoA.code);
			let heroLOB = HeroLO.get(infoB.code);
			if (infoA.pos != infoB.pos) return infoA.pos && infoB.pos ? infoA.pos - infoB.pos : infoB.pos - infoA.pos;
			if (heroLOA.color != heroLOB.color) return heroLOB.color - heroLOA.color;
			if (infoA.level != infoB.level) return infoB.level - infoA.level;
			if (infoA.starLevel != infoB.starLevel) return infoB.starLevel - infoA.starLevel;
			return infoA.code - infoB.code;
		});
		return out;
	}

	private _onHeroSelect(uuid: string, index: number): void {
		this._formationComp.operateHero(uuid);
		this._updateHeroList();
	}

	public addEvents(): void {
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
		this.enter_btn.addListener(BtnEventType.OnTouchTap, this._onSaveBtnTouchtTapHandler, this);
		this.talent_btn.addListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);

		CanyonModule.Ins.addListener(CanyonEventType.PutHeroDownRResponse, this._onPutHeroDownRResponseHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.HeroListUpdate, this._onHeroListUpdateHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.EnterIntoRResponse, this._onEnterIntoRResponseHandler, this);
		CanyonModule.Ins.addListener(CanyonEventType.CanyonHeroListPPush, this._onCanyonHeroListPPushHandler, this);
		UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenHandler, this);
	}

	public removeEvents(): void {
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
		this.enter_btn.removeListener(BtnEventType.OnTouchTap, this._onSaveBtnTouchtTapHandler, this);
		this.talent_btn.removeListener(BtnEventType.OnTouchEnd, this._onTalentBtnTouchEndHandler, this);

		CanyonModule.Ins.removeListener(CanyonEventType.PutHeroDownRResponse, this._onPutHeroDownRResponseHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.HeroListUpdate, this._onHeroListUpdateHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.ChallengeRResponse, this._onChallengeRResponseHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.EnterIntoRResponse, this._onEnterIntoRResponseHandler, this);
		CanyonModule.Ins.removeListener(CanyonEventType.CanyonHeroListPPush, this._onCanyonHeroListPPushHandler, this);
		UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenHandler, this);

		this.onVisibleChange;
	}

	private _onSaveBtnTouchtTapHandler() {
		let curFormationState = this._formationComp.getCurFormationState();

		let c2s: EnterInto_Canyon_C2S = new EnterInto_Canyon_C2S();
		c2s.formation = curFormationState.formation;
		CanyonProxy.Ins.EnterIntoRequest(c2s, []);
	}

	/**
	 * 天赋(buff)
	 */
	private _onTalentBtnTouchEndHandler() {
		if (CanyonModule.Ins.buffList.length > 0) {
			UIMgr.Ins.open(CanyonBuffListView, UILayerType.View);
		} else {
			PopMgr.Ins.show(i18n("暂无相关增益天赋"));
		}
	}

	private _onPutHeroDownRResponseHandler() {
		// 无损换将会更新英雄信息，这里要刷新下模型
		this._formationComp.updateModels();
		this._updateHeroList();
	}


	protected _tryPutOnHero(uuid: string, targetPos: number): void {
		let heroList = this.getHeroList(this._heroList)
		let voidBindMap = {}
		heroList.forEach(e => {
			if (e.boundHeroUuid) {
				voidBindMap[e.uuid] = e.boundHeroUuid
				voidBindMap[e.boundHeroUuid] = e.uuid
			}
		})
		let bindUuid = HeroModule.Ins.voidBindMap[uuid]
		if (bindUuid) {
			let pos = this._formationComp.getCurPosByUuid(bindUuid)
			if (pos > 0) {
				PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
				return
			}
		}

		this._formationComp.confirmPutOn({ uuid: uuid });
	}



	private _onPutOnHero(uuid: string): void {
		this._updateHeroList();

		if (CanyonModule.Ins.stageInfo.status != CanyonStatusType_Canyon_Enum.Zero) {
			let c2s: PutHeroOn_CanyonHero_C2S = new PutHeroOn_CanyonHero_C2S();
			c2s.uuid = uuid;
			CanyonHeroProxy.Ins.PutHeroOnRequest(c2s, []);
		}
	}

	private _onPutDownHero(uuid: string, extParam: { type: HeroPutDownType_Hero_Enum; replaceHeroUuid?: string }): void {
		this._updateHeroList();

		if (CanyonModule.Ins.stageInfo.status != CanyonStatusType_Canyon_Enum.Zero) {
			let c2s: PutHeroDown_CanyonHero_C2S = new PutHeroDown_CanyonHero_C2S();
			c2s.uuids = new List<string>().add(uuid).add(extParam.replaceHeroUuid ?? "");
			c2s.type = extParam.type;

			CanyonHeroProxy.Ins.PutHeroDownRequest(c2s, []);
		}
	}

	private _onFormationChange(): void {
		this._updateHeroList();

		if (CanyonModule.Ins.stageInfo.status != CanyonStatusType_Canyon_Enum.Zero) {
			// 改变阵容
			let curFormationState = this._formationComp.getCurFormationState();
			let c2s: ChangeFormation_CanyonHero_C2S = new ChangeFormation_CanyonHero_C2S();
			c2s.formation = curFormationState.formation;
			CanyonHeroProxy.Ins.ChangeFormationRequest(c2s, []);
		}
	}

	private _getHeroByUuid(uuid: string) {
		return this._module.getHeroByUuid(uuid)?.hero;
	}

	/**
	 * 尝试下阵，先打开选择阵容界面
	 * @param uuid
	 */
	private _tryPutDownHero(uuid: string): void {
		let param: IHeroSelectViewData = {
			originUuid: uuid,
			heroList: this.getHeroList(this._heroList),
			getHeroInfoFunc: this._getHeroByUuid.bind(this),
			clickPutDownBtnFunc: () => {
				this._formationComp.confirmPutDown({ uuid: uuid, type: CanyonHeroPutDownType_Canyon_Enum.Zero });
			},
			clickOkBtnFunc: (targetUuid: string) => {
				let newUuid = targetUuid;
				this._formationComp.confirmPutDown({ uuid: uuid, type: CanyonHeroPutDownType_Canyon_Enum.Lossless, replaceHeroUuid: newUuid });
			},
		};
		UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
	}

	/**
	 * 英雄数据更新
	 */
	private _onHeroListUpdateHandler() {
		this._heroList = this.getHeroList(this._heroList);
	}

	/**
	 * 发起挑战成功
	 */
	private _onChallengeRResponseHandler() {
		this._isRequestChall = false;
		this._module.isFirstInBattle = true;
		if (!UIMgr.Ins.isOpenAndShowed(CanyonBattleView)) {
			UIMgr.Ins.open(CanyonBattleView, UILayerType.View);
		}
		this.close();
	}

	private _isRequestChall: boolean = false;
	/**
	 * 锁定英雄成功
	 */
	private _onCanyonHeroListPPushHandler() {
		if (this._isRequestChall) {
			return;
		}
		this._isRequestChall = true;
		CanyonProxy.Ins.ChallengeRequest([]);
	}

	private _onEnterIntoRResponseHandler() { }

	/**
	 * 界面打开
	 */
	private _onViewOpenHandler(target: UIMgr, args: any[]): void {
		// 领取获得奖励后关闭界面
		let name: string = args[0];
		if (name === ClassUtils.getClassName(CanyonBattleView)) {
			this.close();
		}
	}

	protected onClose() {
		if (this._heroList) {
			this._heroList.length = 0;
		}
		this._isRequestChall = false;
		super.onClose();
	}
}
