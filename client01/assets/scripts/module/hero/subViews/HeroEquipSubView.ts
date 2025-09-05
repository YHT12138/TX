/*
 * @Author: yg
 * @Date: 2022/04/20
 * @Description: 英雄装备子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { HeroAwakeLO } from "../../../config/HeroAwakeLO";
import { HeroAttrDetailView, IHeroAttrDetailViewData } from "../HeroAttrDetailView";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../HeroSkillAwakeComp";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, Fish_GameDef_S2C, Halo_GameDef_S2C, HeroArtifact_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C, Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { HeroArtifactEventType } from "../../hero_artifact/types/HeroArtifactEventType";
import { HeroEquipModule } from "../../heroEquip/HeroEquipModule";
import { EHeroEquipEventType } from "../../heroEquip/types/EHeroEquipEventType";
import { HeroEquipUtils } from "../../heroEquip/utils/HeroEquipUtils";
import { HeroEquipUpSectionPanel } from "../../heroEquip/views/HeroEquipUpSectionPanel";
import { HeroModule } from "../HeroModule";
import { HeroEquipSubViewItem } from "../items/HeroEquipSubViewItem";
import { EquipProxy } from "../../../proxy/proxy/EquipProxy";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IHeroArtifactSelectPanelData, ToySelectView } from "../../hero_artifact/toySystem/ToySelectView";
import { List } from "../../../extension/basecore/List";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { IMagicalSelectPanelData, MagicalSelectPanel } from "../../magical/views/MagicalSelectPanel";
import { MagicalModule } from "../../magical/MagicalModule";
import { MagicalModuleEventType } from "../../magical/types/MagicalModuleEventType";
import { MathLabel } from "../../../extension/game/MathLabel";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { BattleFormationModuleEventType } from "../../battleFormation/types/BattleFormationModuleEventType";
import { MagicalDataLoader } from "../../common/entites/loader/MagicalDataLoader";
import { HeroArtifactDataLoader } from "../../common/entites/loader/HeroArtifactDataLoader";
import { BattleFormationArtifactSelectView, IBattleFormationArtifactSelectViewData } from "../../battleFormation/views/BattleFormationArtifactSelectView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { FishTankFishSwimCmp } from "../../fish_tank/components/FishTankFishSwimCmp";
import { FishTankFishSwimCmpVo } from "../../fish_tank/vos/FishTankFishSwimCmpVo";
import { GameButton } from "../../../extension/game/GameButton";
import { FishTankMainViewVo } from "../../fish_tank/vos/FishTankMainViewVo";
import { FishTankMainView } from "../../fish_tank/FishTankMainView";

import { FishTankModule } from "../../fish_tank/FishTankModule";
import { FishTankEventType } from "../../fish_tank/types/FishTankEventType";
import { FishInfo_FishTank_S2C, FishInfos_FishTank_S2C, FishTankClientInfo_FishTank_S2C } from "../../../proxy/proto/FishTankProto";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { FishingModule } from "../../fishing/FishingModule";
import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { FishLO } from "../../../config/FishLO";
import { HeroAltarModule } from "../../heroAltar/HeroAltarModule";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../magical/views/MagicalDetailPanel";
// import { HorseView, HorseViewData } from "../../horse/HorseView";
// import { HorseModule } from "../../horse/HorseModule";
import { HorseEventType } from "../../horse/comp/HorseEventType";
import { HorseSelectView } from "../../horse/HorseSelectView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { VehiclesLO } from "../../../config/VehiclesLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { HorseModule } from "../../horse/HorseModule";
import { HorseDetailView, HorseDetailViewData } from "../../horse/HorseDetailView";
import { HaloView, HaloViewData } from "../../halo/HaloView";
import { HaloEventType } from "../../halo/comp/HaloEventType";
import { HaloModule } from "../../halo/HaloModule";
import { HeroUtils } from "../utils/HeroUtils";
import { HaloDetailView, HaloDetailViewData } from "../../halo/HaloDetailView";
import { EHeroEventType } from "../types/EHeroEventType";
import { ResourseBarItemComponent } from "../../common/component/ResourceBarItemComponent";
import { ItemDetailView } from "../../common/entites/detail/ItemDetailView";
// import { HorseDetailView, HorseDetailViewData } from "../../horse/HorseDetailView";

const ITEM_COLOR_2_FRAME_PLUS = {
    "0": "",
    "1": "",
    "2": 'hero/ui/equipSpecialFrame/common_img_jskuang_1',
    "3": 'hero/ui/equipSpecialFrame/common_img_jskuang_2',
    "4": 'hero/ui/equipSpecialFrame/common_img_jskuang_3',
    "5": 'hero/ui/equipSpecialFrame/common_img_jskuang_4',
    "6": 'hero/ui/equipSpecialFrame/common_img_jskuang_5',
    "7": 'hero/ui/equipSpecialFrame/common_img_jskuang_6',
    "8": "",
};

export interface IHeroEquipSubViewData {
    /**队伍id，多队伍英雄培养用 */
    teamId?: number;
    /**英雄uuid，使用该字段标识是玩家自己的英雄，可操作 */
    myHeroUuid?: string;
    /**完整英雄数据，传递该字段表示仅展示该英雄，不可操作 */
    hero?: Hero_GameDef_S2C;
    /**要展示英雄的风物志数据 */
    heroArtifact?: List<HeroArtifact_GameDef_S2C>;
    /**要展示英雄的武器数据 */
    heroMagical?: List<Magical_GameDef_S2C>;
    /**要展示英雄的装备数据 */
    equipList?: List<Equip_GameDef_S2C>;
    /**要展示英雄的鱼数据 */
    fishList?: List<Fish_GameDef_S2C>;
    /**要展示英雄的置物坊等级 */
    fishTankLevel?: number;

    /**强制隐藏武器培养界面按钮 */
    forceHideMagicBtn?: boolean

    //宠物
    horseList?: List<Vehicle_GameDef_S2C>
    horseLevel?: number

    //光环
    haloList?: List<Halo_GameDef_S2C>
    haloLevel?: number
}

@RefClass
export class HeroEquipSubView extends BaseView {
    private _equipList: HeroEquipSubViewItem[];
    private _upLevelBtn: ColorCostBtnComponent;
    private _oneKeyRebornBtn: CommonButtonComponent;
    private _oneKeyUpLevelBtn: CommonButtonComponent;
    private _touchNode: cc.Node;
    private _maxLevelTips: cc.Label;
    private _artifactItem: BaseItem;
    private _emptyArtifactItem: cc.Node;
    private _magicalItem: BaseItem;
    private _emptyMagicalItem: cc.Node;
    private _magicalSpecialLevel: MathLabel;
    private fishTankGp: GameButton;
    private fishHaveBg: GameSprite;
    private _skinBtn: CommonButtonComponent;
    private _haloBtn: CommonButtonComponent;
    private _midIcon: GameSprite;
    private _midsource: GameSprite;
    private _heroAttrs: ListView;
    private _heroSkills: ListView;
    private _professionIcon: GameSprite;
	private _heroName: cc.Label;
	private _heroLevel: cc.Label;
    private _resourceBarComponent: ResourseBarItemComponent;
    private _heroAllAttrBtn: CommonButtonComponent;
    private _curHero: Hero_GameDef_S2C;
    private _curSelectEquipUuid: string;

    private _curUpLevelNum: number;
    private _curUpLevelCost: number[][];
    private _isMyHero: boolean = false;
    private _params: IHeroEquipSubViewData;

    public constructor() {
        super();
        this.skinName = "hero/prefabs/subviews/heroEquipSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._equipList = [];
        for (let i = 1; i <= 4; ++i) {
            this._equipList.push(this.ResBase.getComponent("equipItem" + i, HeroEquipSubViewItem))
        }
        this._resourceBarComponent = this.ResBase.getComponent("resourceBarItem", ResourseBarItemComponent);
        this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", ColorCostBtnComponent);
        this._oneKeyRebornBtn = this.ResBase.getComponent("oneKeyRebornBtn", CommonButtonComponent);
        this._oneKeyUpLevelBtn = this.ResBase.getComponent("oneKeyUpLevelBtn", CommonButtonComponent);
        this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
		this._heroAttrs.setItemComponent(HeroAttrItemComponent);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", cc.Label);
        this._artifactItem = this.ResBase.getComponent("artifactItem", BaseItem);
        this._artifactItem.touchEnable = true;
        this._artifactItem.isShowNumLabel = false;
        this._artifactItem.isShowNameLabel = false;
        this._emptyArtifactItem = this.ResBase.getNode("emptyArtifactItem");
        this._magicalItem = this.ResBase.getComponent("magicalItem", BaseItem);
        this._magicalItem.touchEnable = true;
        this._magicalItem.isShowNumLabel = false;
        this._magicalItem.isShowNameLabel = false;
        this._emptyMagicalItem = this.ResBase.getNode("emptyMagicalItem");
        this._magicalSpecialLevel = this.ResBase.getComponent("magicalSpecialLevel", MathLabel);
        this.fishTankGp = this.ResBase.getComponent("fishTankGp", GameButton);
        this.fishHaveBg = this.ResBase.getComponent("fishHaveBg", GameSprite);
        this._skinBtn = this.ResBase.getComponent("skinBtn", CommonButtonComponent);
        this._haloBtn = this.ResBase.getComponent("haloBtn", CommonButtonComponent);
        this._midIcon = this.ResBase.getComponent("midIcon", GameSprite);
        this._midsource = this.ResBase.getComponent("midsource", GameSprite);
        this._professionIcon = this.ResBase.getComponent("professionIcon", GameSprite);
		this._heroName = this.ResBase.getComponent("heroName", cc.Label);
		this._heroLevel = this.ResBase.getComponent("heroLevel", cc.Label);
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
		this._heroSkills.setItemComponent(HeroSkillAwakeComp);
        this._heroAllAttrBtn = this.ResBase.getComponent("heroAllAttrBtn", CommonButtonComponent);

    }

    public initRunData(): void {
        super.initRunData();
    }

    protected addEvents(): void {
        super.addEvents();
        this._upLevelBtn.addListener(BtnEventType.OnTouchTap, this._onClickUpLevelBtn, this);
        this._oneKeyRebornBtn.addListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);
        this._oneKeyUpLevelBtn.addListener(BtnEventType.OnTouchTap, this._onClickOneKeyUpLevelBtn, this);
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this._cancelCurSelect, this);
        this._emptyArtifactItem.on(cc.Node.EventType.TOUCH_END, this._onClickEmptyArtifactItem, this);
        this._emptyMagicalItem.on(cc.Node.EventType.TOUCH_END, this._onClickEmptyMagicalItem, this);
        this._artifactItem.node.on(cc.Node.EventType.TOUCH_END, this._onClickArtifactItem, this);
        this.fishTankGp.addListener(BtnEventType.OnTouchEnd, this._onClickFishTank, this);
        this._heroAllAttrBtn.addListener(BtnEventType.OnTouchTap, this._onHeroAllAttrBtnClick, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
        HeroEquipModule.Ins.addListener(EHeroEquipEventType.EquipListUpdate, this._onEquipUpdate, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ArtifactListUpdate, this._updateArtifactInfo, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._updateMagicalInfo, this);
        BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);
        FishTankModule.Ins.addListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyBatizeUpLevel, this._updateToyRed, this);
        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._updateHorseBtn, this);
        HaloModule.Ins.addListener(HaloEventType.haloUpdate, this._updateHaloBtn, this);

        this._skinBtn.addListener(BtnEventType.OnTouchEnd, this._openHorseView, this);
        this._haloBtn.addListener(BtnEventType.OnTouchEnd, this._openHaloView, this);
        
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._upLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUpLevelBtn, this);
        this._oneKeyRebornBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);
        this._oneKeyUpLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOneKeyUpLevelBtn, this);
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this._cancelCurSelect, this);
        this._emptyArtifactItem.off(cc.Node.EventType.TOUCH_END, this._onClickEmptyArtifactItem, this);
        this._emptyMagicalItem.off(cc.Node.EventType.TOUCH_END, this._onClickEmptyMagicalItem, this);
        this._artifactItem.node.off(cc.Node.EventType.TOUCH_END, this._onClickArtifactItem, this);
        this.fishTankGp.removeListener(BtnEventType.OnTouchEnd, this._onClickFishTank, this);
        this._heroAllAttrBtn.removeListener(BtnEventType.OnTouchTap, this._onHeroAllAttrBtnClick, this);

        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
        HeroEquipModule.Ins.removeListener(EHeroEquipEventType.EquipListUpdate, this._onEquipUpdate, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ArtifactListUpdate, this._updateArtifactInfo, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._updateMagicalInfo, this);
        BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.BattleFormationInfoUpdate, this._onBattleFormationInfoUpdate, this);
        FishTankModule.Ins.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);

        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyBatizeUpLevel, this._updateToyRed, this);
        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._updateHorseBtn, this);
        HaloModule.Ins.removeListener(HaloEventType.haloUpdate, this._updateHaloBtn, this);


        this._magicalItem.node.off(cc.Node.EventType.TOUCH_END, this._openMagicDetailView, this);
        this._skinBtn.removeListener(BtnEventType.OnTouchEnd, this._openHorseView, this);
        this._haloBtn.removeListener(BtnEventType.OnTouchEnd, this._openHaloView, this);

    }

    private _openHaloView() {
        if(this._params.hero){
            let cUUid = this._params?.hero?.uuid;
            if (cUUid && this._params.haloList.length > 0) {
                for (let i = 0; i < this._params.haloList.length; i++) {
                    let one = this._params.haloList.get(i);
                    if (one?.heroUuid && one.heroUuid == cUUid) {
                        let cDa: HaloDetailViewData = {
                            haloInfo: one,
                            showUpBtn: false,
                            showPutDownBtn: false,
                            haloWearHero: this._params.hero,
                            haloLevelBig: HorseModule.Ins.getReallyLevelByNum(this._params?.horseLevel ?? 1),
                            haloLevelPre: this._params?.horseLevel ?? 1
                        }
                        UIMgr.Ins.open(HaloDetailView, UILayerType.View, cDa);
                        return
                    }
                }
            }
            PopMgr.Ins.show('未穿戴光环')
        }
        else {
            //判断有无光环
            let haloInfo = HaloModule.Ins.getHeroPosHalo(this._curHero.uuid);
            if (!haloInfo) {
                let c: HaloViewData = {
                    heroUUid: this._curHero.uuid
                }
                UIMgr.Ins.open(HaloView, UILayerType.View, c);
            }
            else {
                let cDa: HaloDetailViewData = {
                    haloInfo: haloInfo,
                    showUpBtn: true,
                    showPutDownBtn: true,
                    haloLevelBig: HorseModule.Ins.getReallyLevel(),
                    haloLevelPre: HorseModule.Ins.horseMainLevel

                }
                UIMgr.Ins.open(HaloDetailView, UILayerType.View, cDa);
            }
        }
        
    }

    private updateResourceBar(): void {
		// let costInfo: { [code: number]: number } = {};
		// costInfo[30000117] = 3;
		// let datas: any[][] = [];
		// for (let code in costInfo) {
		// 	datas.push([costInfo[code], +code, true]);
		// }
        // let costInfo: { [code: number]: number } = {};
		// HeroUtils.getHeroLevelCfgCost(1).forEach((cost) => {
		// 	costInfo[cost[1]] = cost[0];
		// });
		// HeroUtils.getHeroUpSectionCost(0).forEach((cost) => {
		// 	costInfo[cost[1]] = cost[0];
		// });
		// let datas: any[][] = [];
		// for (let code in costInfo) {
		// 	datas.push([costInfo[code], +code, true]);
		// }
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, 30000117);
        this._resourceBarComponent.setData({
            type: EEntityType_Common_Enum.EEntityTypeItem,
            code: 30000117,
            num: loader.hasNum,
            clickFunc: () => {
                UIMgr.Ins.open(ItemDetailView, UILayerType.View, { data: loader, showAccess: true });
                // JumpMgr.Ins.jumpTo(ItemDetailView, { data: loader, showAccess: true });
            }
        })
		// this._resourceBarComponent.setData({ data: datas });
	}

    private _updateHeroShowInfo(): void {
		if (!this._curHero) return;

		let heroCfg = HeroLO.get(this._curHero.code);

		//基础信息
		let profession = this._curHero?.profession;
		if (!profession) {
			profession = heroCfg.profession
			if (heroCfg.isVoidHero && this._curHero.boundHeroUuid) {
				let bindHero = HeroModule.Ins.getHero(this._curHero.boundHeroUuid)
				if (bindHero) {
					profession = HeroLO.get(bindHero.code).profession
				}
			}
		}

		let professionConfig = PROFESSION_CONFIG[profession];

		this._professionIcon.source = professionConfig.icon;
		this._heroName.string = i18n(professionConfig.name);
		this._heroLevel.string = "Lv." + this._curHero.level;

		// 属性
		let attr = this._curHero.attr;
		let attrListData: IHeroAttrItemComponentData[] = [];
		for (let i = 1; i <= 4; i++) {
			if (!attr?.getValue(i)) continue;
			attrListData.push({ type: i, value: attr.getValue(i), showBackgroung: i % 2 == 0, formatValue: true });
		}
		this._heroAttrs.dataProvider = attrListData;

		// 技能
		let skillUnlock = JSON.parse(heroCfg.skillUnlock);
		let skillListData: IHeroAwakeSkillItemData[] = [];
		let reallyConfig: any = heroCfg;
		if (this._isAwakeView()) {
			let curLevel_Awake = this._curHero.awakeLevel;
			let store = HeroAwakeLO.store;
			for (let i = 0; i < store.length; i++) {
				let info = store[i];
				if (info.subType == heroCfg.subType && info.awakeLevel == curLevel_Awake) {
					reallyConfig = info;
					break;
				}
			}
		}
		let heroCurAwakedLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : 0;
		for (let i = 1; i <= 4; i++) {
			let name = SKILL_CODE[i];
			let code = reallyConfig[name];
			if (code) {
				let unlock = this._curHero?.skillList?.some((skillInfo) => skillInfo.code === code) ?? false;
				let unlockTips = "";
				if (!unlock) {
					unlockTips = i18n`升至第${skillUnlock[i]}阶可解锁该技能`;
				}
				skillListData.push({
					code: code,
					unlock: unlock,
					unlockTips: unlockTips,
					heroCurAwakedLevel: heroCurAwakedLevel,
					skillAwakeLevel: i,
				});
			}
		}
		this._heroSkills.dataProvider = skillListData;

		// let config = HeroLO.get(this._curHero.code)
		// if (config.isVoidHero) {
		// 	this._img_voidHeroNotice.node.active = !this._curHero.boundHeroUuid
		// }
	}
    private _isAwakeView() {
		return this._curHero?.awakeLevel;
	}

    private _updateHaloRed(){
        if (!this._params?.hero && HaloModule.Ins.checkHeroEquipHaloHaveRed(this._curHero.uuid)) {
            NoticeMgr.Ins.addNoticeImg(this._haloBtn.node);
        }
        else {
            NoticeMgr.Ins.removeNoticeImg(this._haloBtn.node);
        }
    }

    private _updateHaloBtn(){
        //后端不存在这个功能
        this._haloBtn.node.active = false;
        // if(!this._params?.hero){
        //     //查看自己光环
        //     if(HeroUtils.isHeroMaxStar(HeroModule.Ins.getHero(this._params.myHeroUuid).code)){
        //         this._haloBtn.node.active = true;

        //     }else{

        //         this._haloBtn.node.active = false;
        //     }
        // }else{
        //     //查看他人光环
        //     if(HeroUtils.isHeroMaxStar(this._params.hero.code)){
        //         this._haloBtn.node.active = true;

        //     }else{

        //         this._haloBtn.node.active = false;
        //     }
        // }
    }

    private _onHeroAllAttrBtnClick(): void {
		if (!this._curHero) return;

		let data: IHeroAttrDetailViewData = {
			heroPB: this._curHero,
		};
		UIMgr.Ins.open(HeroAttrDetailView, UILayerType.Tooltip, data);
	}

    private _openHorseView() {

        if (this._params.hero) {
            //查看别人宠物
            let cUUid = this._params?.hero?.uuid;
            if (cUUid && this._params.horseList.length > 0) {
                for (let i = 0; i < this._params.horseList.length; i++) {
                    let one = this._params.horseList.get(i);
                    if (one?.heroUuid && one.heroUuid == cUUid) {
                        let cDa: HorseDetailViewData = {
                            horseInfo: one,
                            showUpBtn: false,
                            showPutDownBtn: false,
                            horseWearHero: this._params.hero,
                            horseLevelBig: HorseModule.Ins.getReallyLevelByNum(this._params?.horseLevel ?? 1),
                            horseLevelPre: this._params?.horseLevel ?? 1
                        }
                        UIMgr.Ins.open(HorseDetailView, UILayerType.View, cDa);
                        return
                    }
                }
            }
            PopMgr.Ins.show('未穿戴宠物')
        }
        else {
            //判断有无宠物
            let horseInfo = HorseModule.Ins.getHeroPosHorse(this._curHero.uuid);
            if (!horseInfo) {
                //宠物选择
                UIMgr.Ins.open(HorseSelectView, UILayerType.View, this._curHero.uuid);
            }
            else {
                let cDa: HorseDetailViewData = {
                    horseInfo: horseInfo,
                    showUpBtn: true,
                    showPutDownBtn: true,
                    horseLevelBig: HorseModule.Ins.getReallyLevel(),
                    horseLevelPre: HorseModule.Ins.horseMainLevel

                }
                UIMgr.Ins.open(HorseDetailView, UILayerType.View, cDa);
            }
        }
    }

    private _updateHorseBtn() {
        //代表查看他人的
        if (this._params?.horseList || this._params?.hero) {
            let cUUid = this._params?.hero?.uuid;
            let horseSource = 'hero/ui/subView/zj_img_tianjia';
            if (cUUid && this._params.horseList.length > 0) {
                for (let i = 0; i < this._params.horseList.length; i++) {
                    let one = this._params.horseList.get(i);
                    if (one?.heroUuid && one.heroUuid == cUUid) {
                        let horseConfig = VehiclesLO.get(one.code);
                        horseSource = ResPathUtils.getShuzhiPath(horseConfig.icon2);
                        break;
                    }
                }
            }
            this._midIcon.source = horseSource;
            this._skinBtn.node.active = true;
            NoticeMgr.Ins.removeNoticeImg(this._skinBtn.node);
            return
        }


        if (!this._params?.hero && UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, false).allow) {
            this._skinBtn.node.active = true;
            let horseInfo = HorseModule.Ins.getHeroPosHorse(this._curHero.uuid);
            if (!horseInfo) {
                this._midIcon.source = 'hero/ui/subView/zj_img_tianjia';
            }
            else {
                let horseConfig = VehiclesLO.get(horseInfo.code);
                this._midIcon.source = ResPathUtils.getShuzhiPath(horseConfig.icon2);
            }
            this._udpateHorseRed();
        }
        else {
            this._skinBtn.node.active = false;
        }
    }

    private _udpateHorseRed() {
        if (!this._params?.hero && HorseModule.Ins.checkHeroEquipHorseHaveRed(this._curHero.uuid)) {
            NoticeMgr.Ins.addNoticeImg(this._skinBtn.node);
        }
        else {
            NoticeMgr.Ins.removeNoticeImg(this._skinBtn.node);
        }
    }


    public updateView(arg?: IHeroEquipSubViewData): void {
        super.updateView(arg);
        this._params = arg;
        this._isMyHero = !this._params.hero;
        // 父界面会拉取英雄最新信息，接口返回时可能 HeroListUpdate 事件还没开始监听导致界面显示异常，所以这里手动拿一下最新的信息
        this._updateCurHero();
        this._updateCurSelectUuid('');
        this._updateArtifactInfo();
        this._updateMagicalInfo();
        this._updateFishTankInfo();
        this._updateUpLevelRed();
        this._updateHorseBtn();
        this._updateHaloBtn();
        this._updateHeroShowInfo();
        this.updateResourceBar();
    }

    private _updateCurHero(): void {
        if (this._params.hero) {
            this._curHero = this._params.hero;
        } else {
            if (this._params.teamId) {
                this._curHero = BattleFormationModule.Ins.getTeamHero(this._params.teamId, this._params.myHeroUuid);
            } else {
                this._curHero = HeroModule.Ins.getHero(this._params.myHeroUuid);
            }
        }
    }

    private _updateCurSelectUuid(uuid: string): void {
        this._curSelectEquipUuid = uuid;
        this._updateBtnState();
        this._udpateEquipList();
    }

    private _updateBtnState(): void {
        if (this._isMyHero) {
            let choosed = !!this._curSelectEquipUuid;
            this._upLevelBtn.node.active = choosed && !this._params.teamId;
            this._maxLevelTips.node.active = false;
            this._oneKeyRebornBtn.node.active = !choosed && !this._params.teamId;
            this._oneKeyUpLevelBtn.node.active = !choosed && !this._params.teamId;
            if (this._upLevelBtn.node.active) {
                this._updateUpLevelBtnState();
            }
        } else {
            this._upLevelBtn.node.active = false;
            this._maxLevelTips.node.active = false;
            this._oneKeyRebornBtn.node.active = false;
            this._oneKeyUpLevelBtn.node.active = false;
        }
    }

    private _udpateEquipList(): void {
        let equipList: Equip_GameDef_S2C[] = null;
        if (this._isMyHero) {
            if (this._params.teamId) {
                equipList = BattleFormationModule.Ins.getTeamHeroMainEquips(this._params.teamId, this._params.myHeroUuid);
            } else {
                equipList = HeroEquipModule.Ins.getHeroEquips(this._params.myHeroUuid);
            }
        } else {
            equipList = this._params.equipList.getArray();
        }

        for (let i = 0; i < equipList?.length; ++i) {
            this._equipList[i].setData({ euqipInfo: equipList[i], selected: equipList[i].uuid == this._curSelectEquipUuid, onClickItem: this._updateCurSelectUuid.bind(this) });
        }
    }

    private _updateUpLevelBtnState(): void {
        if (!this._isMyHero) {
            return;
        }

        if (this._curSelectEquipUuid) {
            let curEquip = HeroEquipModule.Ins.getEquipByUuid(this._curSelectEquipUuid);
            let curLevel = curEquip.level;
            this._upLevelBtn.node.active = true;
            this._maxLevelTips.node.active = false;
            if (HeroEquipUtils.isUpSectionLevel(curEquip)) {
                this._upLevelBtn.string = i18n("进阶");
                this._upLevelBtn.color = BTN_COLOR.YELLOW;
                this._curUpLevelCost = HeroEquipUtils.getUpSectionCost(curEquip.code, curEquip.sectionLevel);
                this._updateUpLevelCost();
            } else {
                let maxLevel = HeroEquipUtils.getMaxLevel(curEquip.code, curEquip.sectionLevel);
                if (curLevel < maxLevel) {
                    let costInfo = HeroEquipUtils.getCanUpLevelAndCostInfo(curEquip.code, curEquip.level, HeroEquipUtils.getMaxLevelWithMaster(curEquip));
                    this._curUpLevelNum = costInfo.upLevel;
                    this._curUpLevelCost = costInfo.cost;
                    this._upLevelBtn.string = this._curUpLevelNum > 1 ? i18n`强化${this._curUpLevelNum}次` : i18n`强 化`;
                    let enough = EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, false);
                    this._upLevelBtn.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
                    this._updateUpLevelCost();
                } else {
                    this._upLevelBtn.node.active = false;
                    this._maxLevelTips.node.active = true;
                }
            }
        }
    }

    private _updateUpLevelCost(): void {
        this._upLevelBtn.cost = { type: this._curUpLevelCost[0][0], code: this._curUpLevelCost[0][1], num: this._curUpLevelCost[0][2] };
    }

    private _updateArtifactInfo(): void {
        if (this._isMyHero) {
            let artifact: HeroArtifact_GameDef_S2C;
            if (this._params.teamId) {
                let artifactUuid = BattleFormationModule.Ins.getTeamHeroMainArtifactUuid(this._params.teamId, this._params.myHeroUuid);
                if (artifactUuid) artifact = HeroArtifactModule.Ins.getArtifact(artifactUuid);
                this._artifactItem.touchEnable = false;
            } else {
                artifact = HeroArtifactModule.Ins.getHeroArtifact(this._params.myHeroUuid);
                this._artifactItem.touchEnable = true;
            }
            this._artifactItem.node.active = !!artifact;
            this._emptyArtifactItem.active = !artifact;
            if (artifact) {
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: artifact.code, uuid: artifact.uuid }) as HeroArtifactDataLoader;
                this._artifactItem.loader = loader;
                this._artifactItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
            }
        } else {
            this._artifactItem.touchEnable = false;
            if (this._params.heroArtifact?.length) {
                this._emptyArtifactItem.active = false;
                this._artifactItem.node.active = true;

                let artifact = this._params.heroArtifact.get(0);
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: artifact.code, originData: artifact });
                this._artifactItem.loader = loader;
                this._artifactItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
            } else {
                this._emptyArtifactItem.active = true;
                this._artifactItem.node.active = false;
            }
        }
        this._updateToyRed();
    }

    private _updateMagicalInfo(): void {
        if (this._isMyHero) {
            let magical: Magical_GameDef_S2C;
            if (this._params.teamId) {
                let magicalUuid = BattleFormationModule.Ins.getTeamHeroMainMagicalUuid(this._params.teamId, this._params.myHeroUuid);
                if (magicalUuid) magical = MagicalModule.Ins.getMagical(magicalUuid);
            } else {
                magical = MagicalModule.Ins.getHeroMagical(this._params.myHeroUuid);
            }

            this._magicalItem.node.active = !!magical;
            this._emptyMagicalItem.active = !magical;
            if (magical) {
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid }) as MagicalDataLoader;
                loader.teamId = this._params.teamId;
                this._magicalItem.loader = loader;
                this._magicalItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
                this._magicalItem.level.node.active = false;
                this._magicalSpecialLevel.value = magical.level;
            }
        } else {
            if (this._params.heroMagical?.length) {
                this._emptyMagicalItem.active = false;
                this._magicalItem.node.active = true;

                let magical = this._params.heroMagical.get(0);
                let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, originData: magical });
                this._magicalItem.loader = loader;
                this._magicalItem.frame.source = ITEM_COLOR_2_FRAME_PLUS[loader.color];
                this._magicalItem.level.node.active = false;
                this._magicalSpecialLevel.value = magical.level;
            } else {
                this._emptyMagicalItem.active = true;
                this._magicalItem.node.active = false;
            }
        }
        this._updateMagicalRed();
        this._updateMagicNodeClick();

    }

    private _updateMagicNodeClick() {
        if (this._params.forceHideMagicBtn) {
            this._magicalItem.touchEnable = false;
            this._magicalItem.node.on(cc.Node.EventType.TOUCH_END, this._openMagicDetailView, this);

        }
        else {
            this._magicalItem.touchEnable = true;
            this._magicalItem.node.off(cc.Node.EventType.TOUCH_END, this._openMagicDetailView, this);
        }
    }

    private _openMagicDetailView() {

        let magical = this._params.heroMagical.get(0);

        let param: IMagicalDetailPanelData = {
            magicalInfo: magical,
            notShowOperateBtn: true,
        }
        UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);


    }



    private _updateMagicalRed(): void {
        if (this._isMyHero && !this._params.teamId && MagicalModule.Ins.isHeroMagicalHaveRed(this._curHero.uuid)) {
            NoticeMgr.Ins.addNoticeImg(this._emptyMagicalItem.parent);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._emptyMagicalItem.parent);
        }
    }

    private _updateToyRed(): void {
        if (this._isMyHero && !this._params.teamId) {
            if (HeroEquipModule.Ins.haveArtifactEquip(this._curHero.uuid)) {
                NoticeMgr.Ins.addNoticeImg(this._emptyArtifactItem);
            } else {
                NoticeMgr.Ins.removeNoticeImg(this._emptyArtifactItem);
            }
            if (HeroEquipModule.Ins.isArtifactCanUpStar(this._curHero.uuid)) {
                NoticeMgr.Ins.addNoticeImg(this._artifactItem.node);
            } else {
                NoticeMgr.Ins.removeNoticeImg(this._artifactItem.node);
            }
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._emptyArtifactItem);
            NoticeMgr.Ins.removeNoticeImg(this._artifactItem.node);
        }
    }

    private _updateUpLevelRed(): void {
        if (this._isMyHero && !this._params.teamId && HeroEquipUtils.isCanOneKeyUpLevel(this._curHero.uuid)) {
            NoticeMgr.Ins.addNoticeImg(this._oneKeyUpLevelBtn.node);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._oneKeyUpLevelBtn.node);
        }
    }

    private _updateFishTankInfo() {
        let vo = new FishTankFishSwimCmpVo();
        if (this._isMyHero) {
            if (this._params.teamId) {
                let fishInfo = new Dictionary<EFishType_Fishing_Enum, Dictionary<number, Fish_GameDef_S2C>>();
                let uuidInfo = BattleFormationModule.Ins.getTeamHeroMainFishUuidsInfo(this._params.teamId, this._params.myHeroUuid);
                uuidInfo.foreach((type, mainFishUuids) => {
                    if (mainFishUuids.length) {
                        let mainFishs = new Dictionary<number, Fish_GameDef_S2C>();
                        for (let i = 0; i < mainFishUuids.length; ++i) {
                            let mainFishUuid = mainFishUuids[i];
                            if (mainFishUuid) {
                                mainFishs.add(i, FishingModule.Ins.getFish(mainFishUuid));
                            }
                        }
                        fishInfo.add(type, mainFishs);
                    }
                });
                vo.showFish = fishInfo;
            } else {
                vo.heroUuid = this._params.myHeroUuid;
            }
        } else {
            vo.showFish = this._getFishDic(this._params.fishList);
        }
        this.fishHaveBg.node.active = false;
        if(vo.showFish){
            this.fishHaveBg.node.active = vo.showFish.length >= 1;
        }else{
            let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(vo.heroUuid);
            this.fishHaveBg.node.active = fishTankClientInfoS2C.fishInfos?.length > 0;
        }

        this._updateFishTankRp();
    }

    private _updateFishTankRp() {
        if (this._isMyHero && !this._params.teamId) {
            if (FishTankModule.Ins.checkFishTankRpByUuid(this._curHero.uuid)) {
                NoticeMgr.Ins.addNoticeImg(this.fishTankGp.node);
            } else {
                NoticeMgr.Ins.removeNoticeImg(this.fishTankGp.node);
            }
        } else {
            NoticeMgr.Ins.removeNoticeImg(this.fishTankGp.node);
        }
    }

    private _onHeroInfoUpdate(): void {
		if (!this._isMyHero) {
			return;
		}

		this._updateCurHero();
		this._updateHeroShowInfo();
		this._updateUpLevelBtnState();
	}

    private _onEquipUpdate(): void {
        if (!this._isMyHero) {
            return;
        }

        this._updateBtnState();
        this._udpateEquipList();
        this._updateUpLevelRed();
        this._updateHeroShowInfo();
        this.updateResourceBar();
    }

    private _onItemUpdate(): void {
        this._updateUpLevelRed();
    }

    private _onBattleFormationInfoUpdate(): void {
        this._updateCurHero();
        this._updateArtifactInfo();
        this._updateMagicalInfo();
        this._updateFishTankInfo();
    }

    /**
     * 置物坊信息更新回调
     * @param target
     * @param args
     * @returns
     */
    private _onFishTankClientInfoUpdateHandler(target: FishTankModule, args: [FishTankClientInfo_FishTank_S2C]) {
        let info = args[0];
        if (info.heroUuid != this._curHero.uuid) {
            return;
        }

        this._updateFishTankInfo();
    }

    private _cancelCurSelect(): void {
        this._updateCurSelectUuid('');
    }

    private _onClickUpLevelBtn(): void {
        if (!this._curSelectEquipUuid || !this._isMyHero) return;

        let vo = HeroEquipModule.Ins.getEquipByUuid(this._curSelectEquipUuid)
        if (vo.isAltar) {
            PopMgr.Ins.show(i18n('您无法强化共鸣装备的等级'));
            return
        }

        let curEquip = HeroEquipModule.Ins.getEquipByUuid(this._curSelectEquipUuid);
        if (HeroEquipUtils.isUpSectionLevel(curEquip)) {
            UIMgr.Ins.open(HeroEquipUpSectionPanel, UILayerType.View, { equipUuid: curEquip.uuid });
        } else {
            if (HeroEquipUtils.checkCanUpLevelWithMaster(curEquip)) {
                if (EntityDataLoader.Ins.checkEnough(this._curUpLevelCost, true, EntityGetWayType.Panel)) {
                    EquipProxy.Ins.EquipUpGradeRequest({ uuid: curEquip.uuid, num: this._curUpLevelNum }, []);
                }
            } else {
                PopMgr.Ins.show(i18n('装备等级不能高于主公等级'));
            }
        }
    }

    private _onClickOneKeyRebornBtn(): void {
        if (!this._isMyHero) {
            return;
        }

        if (HeroEquipUtils.isCanOneKeyReborn(this._params.myHeroUuid)) {
            if (HeroAltarModule.Ins.isTheFiveMaxLevelHero(this._params.myHeroUuid)) {
                let viewData: ICommonTipsDialogData = {
                    commonTips: `您当前正在重置受庇佑的装备，重置后将影响装备共鸣的等级，是否继续？`,
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            EquipProxy.Ins.OneKeyRollBackEquipRequest({ heroUuid: this._params.myHeroUuid }, []);
                        }
                    }
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, viewData);
            } else {
                let notAltar = 0
                let equips = HeroEquipModule.Ins.getHeroEquips(this._params.myHeroUuid);
                equips.forEach(e => {
                    if (!e.isAltar)
                        notAltar++
                })
                if (notAltar == 0) {
                    PopMgr.Ins.show(i18n('您无法重置共鸣装备的等级'));
                    return
                } else {
                    EquipProxy.Ins.OneKeyRollBackEquipRequest({ heroUuid: this._params.myHeroUuid }, []);
                }
            }
        } else {
            PopMgr.Ins.show(i18n('装备已经重置'));
        }
    }

    private _onClickOneKeyUpLevelBtn(): void {
        if (!this._isMyHero) {
            return;
        }

        let notAltar = 0
        let equips = HeroEquipModule.Ins.getHeroEquips(this._params.myHeroUuid);
        equips.forEach(e => {
            if (!e.isAltar)
                notAltar++
        })
        if (notAltar == 0) {
            PopMgr.Ins.show(i18n('您无法强化共鸣装备的等级'));
            return
        }


        if (HeroEquipUtils.isCanOneKeyUpLevel(this._params.myHeroUuid)) {
            EquipProxy.Ins.EquipOneKeyUpGradeRequest({ heroUuid: this._params.myHeroUuid }, []);
        } else {
            PopMgr.Ins.show(i18n('没有可以批量强化的装备'));
        }
    }

    private _onClickEmptyArtifactItem(): void {
        if (!this._isMyHero) {
            return;
        }

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifact, true).allow) {
            if (this._params.teamId) {
                let param: IBattleFormationArtifactSelectViewData = {
                    heroUuid: this._params.myHeroUuid,
                    teamId: this._params.teamId
                }
                UIMgr.Ins.open(BattleFormationArtifactSelectView, UILayerType.View, param);
            } else {
                let param: IHeroArtifactSelectPanelData = {
                    heroUuid: this._params.myHeroUuid
                }
                UIMgr.Ins.open(ToySelectView, UILayerType.View, param);
            }
        }
    }

    private _onClickEmptyMagicalItem(): void {
        if (!this._isMyHero) {
            return;
        }

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) {
            let param: IMagicalSelectPanelData = {
                heroUuid: this._params.myHeroUuid,
                teamId: this._params.teamId
            }
            UIMgr.Ins.open(MagicalSelectPanel, UILayerType.View, param);
        }
    }

    private _onClickArtifactItem(): void {
        if (this._params?.teamId) {
            let artifactUuid = BattleFormationModule.Ins.getTeamHeroMainArtifactUuid(this._params.teamId, this._params.myHeroUuid);
            let artifact = HeroArtifactModule.Ins.getArtifact(artifactUuid);
            if (artifact && this._params?.myHeroUuid) {
                let param: ToyItemData = {
                    heroUUid: this._params.myHeroUuid,
                    toyInfo: artifact,
                    isShowUpStar: false,
                    teamId: this._params.teamId
                }
                UIMgr.Ins.open(ToyDetailView, UILayerType.View, param);
            }
        } else if (!this._isMyHero) {
            if (this._params.heroArtifact?.length) {
                let artifact = this._params.heroArtifact.get(0);
                let param: ToyItemData = {
                    toyInfo: artifact,
                    isUnShowBtn: true,
                    otherPlayerHeroCode: this._params.hero?.code
                }
                UIMgr.Ins.open(ToyDetailView, UILayerType.View, param);
            }
        }
    }

    private _onClickFishTank() {
        if (this._isMyHero) {
            if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, true).allow) return;
            let vo = new FishTankMainViewVo();
            vo.heroUuid = this._params.myHeroUuid;
            vo.teamId = this._params.teamId;
            UIMgr.Ins.open(FishTankMainView, UILayerType.View, vo);
        } else {
            let vo = new FishTankMainViewVo();
            vo.heroUuid = '';
            vo.showFishInfos = {
                level: this._params.fishTankLevel || 1,
                fishInfo: this._getFishDic(this._params.fishList)
            };
            UIMgr.Ins.open(FishTankMainView, UILayerType.View, vo);
        }
    }

    private _getFishDic(fishList: List<Fish_GameDef_S2C>): Dictionary<EFishType_Fishing_Enum, Dictionary<number, Fish_GameDef_S2C>> {
        let fishDic = new Dictionary<EFishType_Fishing_Enum, Dictionary<number, Fish_GameDef_S2C>>();
        fishList?.forEach((fish) => {
            if (fish.pos) {
                let fishCfg = FishLO.get(fish.code);
                let fishPosInfo = fishDic.getValue(fishCfg.type);
                if (!fishPosInfo) {
                    fishPosInfo = new Dictionary<number, Fish_GameDef_S2C>();
                    fishDic.add(fishCfg.type, fishPosInfo);
                }
                fishPosInfo.add(fish.pos, fish);
            }
        })
        return fishDic;
    }
}