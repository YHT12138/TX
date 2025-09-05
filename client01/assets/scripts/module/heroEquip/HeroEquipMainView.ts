/*
 * @Author: yg
 * @Date: 2022/04/24
 * @Description: 装备主界面
 */

import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { EquipLO } from "../../config/EquipLO";
import { FishingBoxUpgradeLO } from "../../config/FishingBoxUpgradeLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { FishTankClientInfo_FishTank_S2C, FishTankUpGrade_FishTank_C2S } from "../../proxy/proto/FishTankProto";
import { HeroArtifact_GameDef_S2C, Vehicle_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EquipProxy } from "../../proxy/proxy/EquipProxy";
import { FishTankProxy } from "../../proxy/proxy/FishTankProxy";
import { HeroArtifactProxy } from "../../proxy/proxy/HeroArtifactProxy";
import { MagicalProxy } from "../../proxy/proxy/MagicalProxy";
import { BagModule } from "../bag/BagModule";
import { BagModuleEventType } from "../bag/types/BagModuleEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { ICommonTipsDialogData, CommonTipsDialog } from "../common/view/CommonTipsDialog";
import { FishTankMainView } from "../fish_tank/FishTankMainView";
import { FishTankModule } from "../fish_tank/FishTankModule";
import { FishTankEventType } from "../fish_tank/types/FishTankEventType";
import { FishTankMainViewVo } from "../fish_tank/vos/FishTankMainViewVo";
import { HeroModule } from "../hero/HeroModule";
import { HeroAltarModule } from "../heroAltar/HeroAltarModule";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { IHeroArtifactSelectPanelData, ToySelectView } from "../hero_artifact/toySystem/ToySelectView";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { IMagicalSelectPanelData, MagicalSelectPanel } from "../magical/views/MagicalSelectPanel";
import { NoticeMgr } from "../notice/NoticeMgr";
import { SummonerBattleSkillSetPanel } from "../summoner/views/SummonerBattleSkillSetPanel";
import { IHeroEquipMainViewEquipItemData, HeroEquipMainViewEquipItem, HeroEquipMainViewEquipItemStyle } from "./components/HeroEquipMainViewEquipItem";
import { IHeroEquipMainViewHeroItemData, HeroEquipMainViewHeroItem } from "./components/HeroEquipMainViewHeroItem";
import { HeroEquipModule } from "./HeroEquipModule";
import { EHeroEquipEventType } from "./types/EHeroEquipEventType";
import { HeroEquipUtils } from "./utils/HeroEquipUtils";
import { HorseModule } from "../horse/HorseModule";
import { HorseEventType } from "../horse/comp/HorseEventType";
import { HorseSelectView } from "../horse/HorseSelectView";
import { VehicleProxy } from "../../proxy/proxy/VehicleProxy";

export interface IHeroEquipMainViewData {
    heroUuid?: string;
}

@RefClass
export class HeroEquipMainView extends BaseView {
    private _resourceBarComponent: ResourceBarComponent;
    private _equipList: ScrollerListComponent<IHeroEquipMainViewEquipItemData>;
    private _heroList: ListView;
    private _oneKeyRebornBtn: CommonButtonComponent;
    private _oneKeyUpLevelBtn: CommonButtonComponent;
    private _setSkillBtn: CommonButtonComponent;

    private _curSelectHeroUuid: string;

    public constructor() {
        super();
        this.skinName = "heroEquip/prefabs/heroEquipMainView";
        // this.alwaysCache = true;
        this.isPlayDefaultCloseSound = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._resourceBarComponent = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._equipList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._equipList.setItemComponent(HeroEquipMainViewEquipItem);
        this._heroList = this.ResBase.getComponent("heroList", ListView);
        this._heroList.setItemComponent(HeroEquipMainViewHeroItem);
        this._oneKeyRebornBtn = this.ResBase.getComponent("oneKeyRebornBtn", CommonButtonComponent);
        this._oneKeyUpLevelBtn = this.ResBase.getComponent("oneKeyUpLevelBtn", CommonButtonComponent);
        this._setSkillBtn = this.ResBase.getComponent("setSkillBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._oneKeyRebornBtn.addListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);
        this._oneKeyUpLevelBtn.addListener(BtnEventType.OnTouchTap, this._onClickOneKeyUpLevelBtn, this);
        this._setSkillBtn.addListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);

        HeroEquipModule.Ins.addListener(EHeroEquipEventType.EquipListUpdate, this._onEquipUpdate, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ArtifactListUpdate, this._onArtifactUpdate, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.HeroMagicalListUpdate, this._onMagicalUpdate, this);
        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        FishTankModule.Ins.addListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
        HorseModule.Ins.addListener(HorseEventType.horseUpdate, this._horseUpdate, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._oneKeyRebornBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOneKeyRebornBtn, this);
        this._oneKeyUpLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOneKeyUpLevelBtn, this);
        this._setSkillBtn.removeListener(BtnEventType.OnTouchTap, this._onSetSkillBtnClick, this);

        HeroEquipModule.Ins.removeListener(EHeroEquipEventType.EquipListUpdate, this._onEquipUpdate, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ArtifactListUpdate, this._onArtifactUpdate, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.HeroMagicalListUpdate, this._onMagicalUpdate, this);
        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);
        FishTankModule.Ins.removeListener(FishTankEventType.FishTankClientInfoUpdate, this._onFishTankClientInfoUpdateHandler, this);
        HorseModule.Ins.removeListener(HorseEventType.horseUpdate, this._horseUpdate, this);

    }

    public updateView(arg?: IHeroEquipMainViewData): void {
        super.updateView(arg);
        this._updateResourceBar();
        this._updateCurSelectUuid(arg?.heroUuid);
        // this._setSkillBtn.node.active = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.SummonerDestiny, false).allow;
        this._setSkillBtn.node.active = false;
    }

    private _updateResourceBar(): void {
        let costInfo: { [code: number]: number } = {};
        let equipCode = EquipLO.store.getKeyByIndex(0);
        HeroEquipUtils.getEquipLevelCfgCost(equipCode, 2).forEach((cost) => {
            costInfo[cost[1]] = cost[0];
        });
        for (let i = 0, len = FishingBoxUpgradeLO.store.length; i < len; i++) {
            let upgradeCfg = FishingBoxUpgradeLO.store.getValueByIndex(i);

            let upLevelCost = upgradeCfg.costs?.entites?.get(0);
            if (upLevelCost) {
                costInfo[upLevelCost.code] = upLevelCost.type;
            }

            let breakCost = upgradeCfg.breakOutCosts?.entites?.get(0);
            if (breakCost) {
                costInfo[breakCost.code] = breakCost.type;
                // 找到突破消耗就可以退出了
                break;
            }
        }
        let datas: any[][] = [];
        for (let code in costInfo) {
            datas.push([costInfo[code], +code, true]);
        }
        this._resourceBarComponent.setData({ data: datas });
    }

    private _updateCurSelectUuid(uuid?: string): void {
        if (uuid) {
            this._curSelectHeroUuid = uuid;
        } else {
            if (!this._curSelectHeroUuid || !HeroModule.Ins.isHeroOnFormation(this._curSelectHeroUuid)) {
                let formationHeros = HeroModule.Ins.uuidListOnPos;
                for (let i = 0; i < formationHeros.length; i++) {
                    if (formationHeros[i]) {
                        this._curSelectHeroUuid = formationHeros[i];
                        break;
                    }
                }
            }
        }
        this._updateBtnState();
        this._updateBtnRed();
        this._updateEquipList();
        this._updateHeroList();
    }

    private _updateBtnState(): void {
        let canOneKeyUpLevel = HeroEquipUtils.isCanOneKeyUpLevel(this._curSelectHeroUuid);
        this._oneKeyUpLevelBtn.color = canOneKeyUpLevel ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
    }

    private _updateBtnRed(): void {
        let canOneKeyUpLevel = HeroEquipUtils.isCanOneKeyUpLevel(this._curSelectHeroUuid);
        if (canOneKeyUpLevel) {
            NoticeMgr.Ins.addNoticeImg(this._oneKeyUpLevelBtn.node);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._oneKeyUpLevelBtn.node);
        }
    }

    private _updateHeroListRed(): void {
        this._heroList.node.children.forEach((node) => {
            node.getComponent(HeroEquipMainViewHeroItem).updateRed();
        })
    }

    private _updateHeroList(): void {
        let listData: IHeroEquipMainViewHeroItemData[] = [];
        let formationHeros = HeroModule.Ins.uuidListOnPos;
        for (let i = 0; i < formationHeros.length; i++) {
            let hero = HeroModule.Ins.getHero(formationHeros[i]);
            if (hero) {
                listData.push({
                    hero: hero,
                    selected: hero?.uuid == this._curSelectHeroUuid,
                    onClick: this._updateCurSelectUuid.bind(this)
                })
            }
        }
        this._heroList.dataProvider = listData;
    }

    private _updateEquipList(): void {
        let listData: IHeroEquipMainViewEquipItemData[] = [];
        let equips = HeroEquipModule.Ins.getHeroEquips(this._curSelectHeroUuid);
        for (let i = 0; i < equips.length; i++) {
            listData.push({
                euqipInfo: equips[i],
                type: HeroEquipMainViewEquipItemStyle.Equip,
                heroUuid: this._curSelectHeroUuid,
            })
        }
        if (this._curSelectHeroUuid) {
            listData.push({
                artifactInfo: HeroArtifactModule.Ins.getHeroArtifact(this._curSelectHeroUuid),
                type: HeroEquipMainViewEquipItemStyle.Toy,
                heroUuid: this._curSelectHeroUuid,
                onClickPutOnBtn: this._onClickPutOnArtifact.bind(this),
                onClickPutDownBtn: this._onClickPutDownArtifact.bind(this),
            })
            listData.push({
                magicalInfo: MagicalModule.Ins.getHeroMagical(this._curSelectHeroUuid),
                type: HeroEquipMainViewEquipItemStyle.Magical,
                heroUuid: this._curSelectHeroUuid,
                onClickPutOnBtn: this._onClickPutOnMagical.bind(this),
                onClickPutDownBtn: this._onClickPutDownMagical.bind(this),
            })
            listData.push({
                fishTankInfo: FishTankModule.Ins.getFishTankClientInfoByUuid(this._curSelectHeroUuid),
                type: HeroEquipMainViewEquipItemStyle.FishTank,
                heroUuid: this._curSelectHeroUuid,
                // onClickPutOnBtn: this._onClickPutOnFishTank.bind(this),
                onClickPutDownBtn: this._onClickPutDownFishTank.bind(this),
            })


            listData.push({
                HorseInfo: HorseModule.Ins.getHeroPosHorse(this._curSelectHeroUuid),
                type: HeroEquipMainViewEquipItemStyle.Horse,
                heroUuid: this._curSelectHeroUuid,
                onClickPutOnBtn: this._openHorseSelectView.bind(this),
                onClickPutDownBtn: this._horsePutDown.bind(this),
            })



        }
        this._equipList.replaceAll(listData);
        this._equipList.emptyTip.active = listData.length == 0;
    }

    private _openHorseSelectView() {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, true).allow) return;
        UIMgr.Ins.open(HorseSelectView, UILayerType.View, this._curSelectHeroUuid);
    }
    private _horsePutDown(info: Vehicle_GameDef_S2C) {
        VehicleProxy.Ins.vehiclePutOnRequest({ heroUuid: this._curSelectHeroUuid, code: 0 });
    }

    private _onClickPutOnArtifact(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifact, true).allow) return
        let param: IHeroArtifactSelectPanelData = {
            heroUuid: this._curSelectHeroUuid
        }
        UIMgr.Ins.open(ToySelectView, UILayerType.View, param);
    }

    private _onClickPutDownArtifact(artifactInfo: HeroArtifact_GameDef_S2C): void {
        HeroArtifactProxy.Ins.HeroArtifactPutDownRequest({ uuid: artifactInfo.uuid, heroUuid: this._curSelectHeroUuid }, []);
    }

    private _onClickPutOnMagical(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) return;
        let param: IMagicalSelectPanelData = {
            heroUuid: this._curSelectHeroUuid
        }
        UIMgr.Ins.open(MagicalSelectPanel, UILayerType.View, param);
    }

    private _onClickPutOnFishTank(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, true).allow) return;
        let vo = new FishTankMainViewVo();
        vo.heroUuid = this._curSelectHeroUuid;
        UIMgr.Ins.open(FishTankMainView, UILayerType.View, vo);
    }

    private _onClickPutDownMagical(magicalInfo: HeroArtifact_GameDef_S2C): void {
        MagicalProxy.Ins.PutDownMagicalRequest({ heroUuid: this._curSelectHeroUuid, uuid: magicalInfo.uuid }, []);
    }

    private _onClickPutDownFishTank(fishTankInfo: FishTankClientInfo_FishTank_S2C): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, true).allow) return;

        if (fishTankInfo) {
            let upgradeCfg = FishingBoxUpgradeLO.get(fishTankInfo.level);

            if (upgradeCfg.nextLevel < 1) {
                PopMgr.Ins.show(i18n("已满级"))
                return;
            }
        } else {
            PopMgr.Ins.show(i18n("置物坊数据出错，请重新登录"))
            return;
        }

        let costInfo = FishTankModule.Ins.getUpgradeCostInfoByUuid(this._curSelectHeroUuid);
        if (costInfo.cost) {
            let loader = costInfo.cost;
            if (EntityDataLoader.Ins.checkEnough([[loader.type, loader.code, loader.num]])) {
                let c2s: FishTankUpGrade_FishTank_C2S = new FishTankUpGrade_FishTank_C2S();
                c2s.heroUuid = this._curSelectHeroUuid;
                FishTankProxy.Ins.FishTankUpGradeRequest(c2s, [costInfo.isDoBreak]);
            } else {
                PopMgr.Ins.show(i18n("货币不足"))
            }
        } else {
            PopMgr.Ins.show(i18n("找不到消耗配置"))
        }
    }

    private _onEquipUpdate(): void {
        this._updateBtnState();
        this._updateEquipList();
        this._updateBtnRed();
        this._updateHeroListRed();
    }

    private _onItemUpdate(): void {
        this._updateEquipList();
        this._updateBtnState();
        this._updateBtnRed();
        this._updateHeroListRed();
    }

    private _onArtifactUpdate(): void {
        this._updateEquipItemByType(HeroEquipMainViewEquipItemStyle.Toy);
        this._updateHeroListRed();
    }

    private _onMagicalUpdate(): void {
        this._updateEquipItemByType(HeroEquipMainViewEquipItemStyle.Magical);
        this._updateHeroListRed();
    }

    /**
     * 置物坊信息更新回调
     * @param target
     * @param args
     * @returns
     */
    private _onFishTankClientInfoUpdateHandler(target: FishTankModule, args: [FishTankClientInfo_FishTank_S2C]) {
        let info = args[0];
        if (info.heroUuid != this._curSelectHeroUuid) {
            return;
        }

        this._updateEquipItemByType(HeroEquipMainViewEquipItemStyle.FishTank);
        this._updateHeroListRed();
    }

    private _onClickOneKeyRebornBtn(): void {
        if (HeroEquipUtils.isCanOneKeyReborn(this._curSelectHeroUuid)) {
            if (HeroAltarModule.Ins.isTheFiveMaxLevelHero(this._curSelectHeroUuid)) {
                let viewData: ICommonTipsDialogData = {
                    commonTips: i18n`您当前正在重置受祝福的装备，重置后将影响装备共鸣的等级，是否继续？`,
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            EquipProxy.Ins.OneKeyRollBackEquipRequest({ heroUuid: this._curSelectHeroUuid }, []);
                        }
                    }
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, viewData);
            } else {
                let notAltar = 0
                let equips = HeroEquipModule.Ins.getHeroEquips(this._curSelectHeroUuid);
                equips.forEach(e => {
                    if (!e.isAltar)
                        notAltar++
                })
                if (notAltar == 0) {
                    PopMgr.Ins.show(i18n('您无法重置共鸣装备的等级'));
                    return
                } else {
                    EquipProxy.Ins.OneKeyRollBackEquipRequest({ heroUuid: this._curSelectHeroUuid }, []);
                }
            }
        } else {
            PopMgr.Ins.show(i18n('装备已经重置'));
        }
    }

    private _onClickOneKeyUpLevelBtn(): void {
        let notAltar = 0
        let equips = HeroEquipModule.Ins.getHeroEquips(this._curSelectHeroUuid);
        equips.forEach(e => {
            if (!e.isAltar)
                notAltar++
        })
        if (notAltar == 0) {
            PopMgr.Ins.show(i18n('您无法强化共鸣装备的等级'));
            return
        }
        if (HeroEquipUtils.isCanOneKeyUpLevel(this._curSelectHeroUuid)) {
            EquipProxy.Ins.EquipOneKeyUpGradeRequest({ heroUuid: this._curSelectHeroUuid }, []);
        } else {
            PopMgr.Ins.show(i18n('没有可以批量强化的装备'));
        }
    }

    private _onSetSkillBtnClick(): void {
        UIMgr.Ins.open(SummonerBattleSkillSetPanel, UILayerType.View);
    }

    protected onClose() {
        AudioMgr.Ins.playSound(AudioConfig.UI_Switch);
        super.onClose()
    }


    private _horseUpdate() {
        //更新红点，和节点
        this._updateHeroListRed();
        this._updateEquipItemByType(HeroEquipMainViewEquipItemStyle.Horse);
    }

    private _updateEquipItemByType(type: HeroEquipMainViewEquipItemStyle) {
        let dataProvider = this._equipList.dataProvider;
        for (let i = 0; i < dataProvider.length; i++) {
            let one = dataProvider[i];
            if (one && one.type == type) {
                switch (type) {
                    case HeroEquipMainViewEquipItemStyle.Toy:
                        one.artifactInfo = HeroArtifactModule.Ins.getHeroArtifact(this._curSelectHeroUuid);
                        break;
                    case HeroEquipMainViewEquipItemStyle.Magical:
                        one.magicalInfo = MagicalModule.Ins.getHeroMagical(this._curSelectHeroUuid);
                        break;
                    case HeroEquipMainViewEquipItemStyle.Horse:
                        one.HorseInfo = HorseModule.Ins.getHeroPosHorse(this._curSelectHeroUuid);
                        break;
                    case HeroEquipMainViewEquipItemStyle.FishTank:
                        one.fishTankInfo = FishTankModule.Ins.getFishTankClientInfoByUuid(this._curSelectHeroUuid);
                        break;
                }
                this._equipList.updateItem(i, one);
                break
            }
        }

    }
}