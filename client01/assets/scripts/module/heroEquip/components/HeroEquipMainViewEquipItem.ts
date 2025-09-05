/*
 * @Author: yg
 * @Date: 2022/04/24
 * @Description: 装备主界面装备item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { BaseItemType, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EquipProxy } from "../../../proxy/proxy/EquipProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../../common/entites/loader/HeroArtifactDataLoader";
import { HeroEquipDataLoader } from "../../common/entites/loader/HeroEquipDataLoader";
import { MagicalDataLoader } from "../../common/entites/loader/MagicalDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";
import { MagicalModule } from "../../magical/MagicalModule";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../../magical/views/MagicalDetailPanel";
import { PopAttrMgr } from "../../popAttr/PopAttrMgr";
import { HeroEquipModule } from "../HeroEquipModule";
import { HeroEquipUtils } from "../utils/HeroEquipUtils";
import { HeroEquipUpSectionPanel } from "../views/HeroEquipUpSectionPanel";
import { FishTankClientInfo_FishTank_S2C } from "../../../proxy/proto/FishTankProto";
import { FishTankMainView } from "../../fish_tank/FishTankMainView";
import { FishTankMainViewVo } from "../../fish_tank/vos/FishTankMainViewVo";
import { FishTankFishSwimCmp } from "../../fish_tank/components/FishTankFishSwimCmp";
import { FishTankFishSwimCmpVo } from "../../fish_tank/vos/FishTankFishSwimCmpVo";
import { FishTankModule } from "../../fish_tank/FishTankModule";
import { FishingBoxUpgradeLO } from "../../../config/FishingBoxUpgradeLO";

import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { HorseDataLoader } from "../../common/entites/loader/HorseDataLoader";
import { HorseModule } from "../../horse/HorseModule";
import { HorseDetailView, HorseDetailViewData } from "../../horse/HorseDetailView";
import { GameSpine } from "../../../extension/game/GameSpine";

const { ccclass, property } = cc._decorator;

const COLORSCR = {
    1 : "heroEquip/ui/mainView/common_img_zbkuang1",
    2 : "heroEquip/ui/mainView/common_img_zbkuang2",
    3 : "heroEquip/ui/mainView/common_img_zbkuang3",
    4 : "heroEquip/ui/mainView/common_img_zbkuang4",
    5 : "heroEquip/ui/mainView/common_img_zbkuang5",
    6 : "heroEquip/ui/mainView/common_img_zbkuang6",
    7 : "heroEquip/ui/mainView/common_img_zbkuang7",
};

const COLOR = {
    "2": "#e7ec74", //绿色
    "3": "#84cbe9", //蓝色
    "4": "#f788f0", //紫色
    "5": "#f47a5e", //橙色
    "6": "#ff6f77", //红色
    "7": "#fff498", //金色
};

const enum OperateBtnStyle {
    /**升级 */
    UpLevel,
    /**穿戴 */
    Dress,
    /**卸下 */
    Undress,
}

export const enum HeroEquipMainViewEquipItemStyle {
    /**装备 */
    Equip,
    /**风物志 */
    Toy,
    /**武器 */
    Magical,
    /**置物坊 */
    FishTank,
    /**宠物 */
    Horse,
    /**光环 */
    Halo,
    /**未开放 */
    NotOpen,
}

export interface IHeroEquipMainViewEquipItemData {
    euqipInfo?: Equip_GameDef_S2C;
    artifactInfo?: HeroArtifact_GameDef_S2C;
    magicalInfo?: Magical_GameDef_S2C;
    fishTankInfo?: FishTankClientInfo_FishTank_S2C;
    HorseInfo?: Vehicle_GameDef_S2C;

    type: HeroEquipMainViewEquipItemStyle;
    heroUuid: string;
    onClickPutOnBtn?: () => any;
    onClickPutDownBtn?: (info: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C | FishTankClientInfo_FishTank_S2C | Vehicle_GameDef_S2C) => any;
}

@ccclass
export class HeroEquipMainViewEquipItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public emptyImg: GameSprite = undefined;
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(cc.Node)
    public fishTank: cc.Node = undefined;
    @property(GameSprite)
    public fishTankHaveBg: GameSprite = undefined;
    @property(cc.Node)
    public startNode: cc.Node = undefined;
    @property(ColorCostBtnComponent)
    public operateBtn: ColorCostBtnComponent = undefined;
    @property(MathLabel)
    public itemLevel: MathLabel = undefined;
    @property(ListView)
    public attrList: ListView = undefined;
    @property(cc.Label)
    public emptyTips: cc.Label = undefined;
    @property(cc.Label)
    public equipName: cc.Label = undefined;
    @property(GameSprite)
    public redImg1: GameSprite = undefined;
    @property(GameSprite)
    public redImg2: GameSprite = undefined;
    @property(GameSprite)
    public img_altar: GameSprite = undefined;

    @property(GameSpine)
    public magcialAwakeSpine: GameSpine = undefined;

    private _heroStarComponent: HeroStarComponent;
    private _curUpLevel: number;
    private _curUpCost: number[][];
    private _curItemStyle: HeroEquipMainViewEquipItemStyle;
    private _curBtnStyle: OperateBtnStyle;

    public index: number;
    private _data: IHeroEquipMainViewEquipItemData;

    public get data(): IHeroEquipMainViewEquipItemData {
        return this._data;
    }

    public set data(data: IHeroEquipMainViewEquipItemData) {
        this.setData(data);
    }

    public setData(data: IHeroEquipMainViewEquipItemData): void {
        if (!data) return;
        this._data = data;

        this._curItemStyle = data.type;
        this._updateByItemStyle(this._curItemStyle);

        this._updateRed();
    }

    private _updateByItemStyle(itemStyle: HeroEquipMainViewEquipItemStyle): void {
        this.startNode.active = false;
        this.itemIcon.node.active = false;
        this.fishTank.active = false;
        this.emptyImg.node.active = false;
        this.emptyTips.node.active = false;
        this.itemLevel.node.active = false;
        this.attrList.node.active = false;
        this.operateBtn.node.active = false;
        this.equipName.node.active = false;
        this.img_altar.node.active = false;
        this.magcialAwakeSpine.node.active = false;
        let iconRotate = 0;
        switch (itemStyle) {
            case HeroEquipMainViewEquipItemStyle.Equip:
                this._updateEquipState();
                break;
            case HeroEquipMainViewEquipItemStyle.Toy:
                this._updateToyState();
                break;
            case HeroEquipMainViewEquipItemStyle.Magical:
                this._updateMagicalState();
                break;
            case HeroEquipMainViewEquipItemStyle.FishTank:
                this._updateFishTankState();
                break;
            case HeroEquipMainViewEquipItemStyle.Horse:
                this._updateHorseItem();
                iconRotate = 0;
                break;
            case HeroEquipMainViewEquipItemStyle.NotOpen:
                this._updateNotOpenState();
                break;
        }
        this.itemIcon.node.rotation = iconRotate;

    }

    private _updateEquipState(): void {
        this.itemIcon.node.active = true;
        this.attrList.node.active = true;
        this.operateBtn.node.active = true;
        this.equipName.node.active = true;

        this._curBtnStyle = OperateBtnStyle.UpLevel;

        let equipInfo = this.data.euqipInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: equipInfo.code, uuid: equipInfo.uuid }) as HeroEquipDataLoader;
        //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(loader.color));
        this.itemBg.node.getComponent(GameSprite).source = COLORSCR[loader.color];
        this.itemIcon.source = loader.icon;
        if (equipInfo.level) {
            this.itemLevel.node.active = true;
            this.itemLevel.value = equipInfo.level;
        }
        let secLevel = equipInfo.sectionLevel;
        let suitNum = HeroEquipUtils.getHeroSuitNum(this.data.heroUuid, secLevel);
        let euqipCfg = HeroEquipUtils.getEquipSectionCostCfg(equipInfo.code, secLevel);
        this.equipName.string = euqipCfg.name + (suitNum > 0 ? `(${suitNum}/4)` : '');
        let color = euqipCfg.color;
        this.equipName.node.color = cc.color().fromHEX(COLOR[color] ?? "#ffffff");
        let upgradeCfg = HeroEquipUtils.getEquipLevelCostCfg(equipInfo.code, equipInfo.level || 1);
        this._updateAttrList(JSON.parse(upgradeCfg.attr));
        this._updateUpLevelBtnState();


        if (equipInfo.isAltar) {
            this.img_altar.node.active = true
            this.img_altar.source = "hero/ui/zbgm_img_gongming.png"
        } else {
            this.img_altar.node.active = false
        }
    }

    private _updateToyState(): void {
        this.operateBtn.node.active = true;

        let toyInfo = this.data.artifactInfo;
        this.operateBtn.cost = undefined;
        if (toyInfo) {
            this._curBtnStyle = OperateBtnStyle.Undress;
            this.operateBtn.string = i18n('卸 下');
            this.operateBtn.color = BTN_COLOR.GREEN;

            this.startNode.active = true;
            this.equipName.node.active = true;
            this.itemIcon.node.active = true;

            if (!this._heroStarComponent) {
                this._heroStarComponent = this.startNode.getComponent(HeroStarComponent);
            }
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: toyInfo.code, uuid: toyInfo.uuid }) as HeroArtifactDataLoader;
            let renderData = loader.getItemRenderData(BaseItemType.Plus);
            this._heroStarComponent.data = renderData.starInfo;
            this._heroStarComponent.setGap(renderData.starInfo.gap);
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(loader.color));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[loader.color];
            this.itemIcon.source = renderData.icon2;
            this.equipName.node.color = cc.color().fromHEX(COLOR[loader.color] ?? "#ffffff");
            this.equipName.string = loader.name;
        } else {
            this._curBtnStyle = OperateBtnStyle.Dress;
            this.operateBtn.string = i18n('风物志选择');
            this.operateBtn.color = BTN_COLOR.YELLOW;

            let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifact, false);
            this.emptyImg.node.active = true;
            this.emptyImg.source = 'heroEquip/ui/mainView/toy_icon_07';
            this.emptyTips.node.active = true;
            this.emptyTips.string = unlockInfo.allow ? i18n('暂无风物志穿戴') : unlockInfo.ext.tips;
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
        }
    }

    //风物志初始化
    private _updateMagicalState(): void {
        this.operateBtn.node.active = true;

        let magicalInfo = this.data.magicalInfo;
        this.operateBtn.cost = undefined;
        if (magicalInfo) {
            this._curBtnStyle = OperateBtnStyle.Undress;
            this.operateBtn.string = i18n('卸 下');
            this.operateBtn.color = BTN_COLOR.GREEN;

            this.startNode.active = true;
            this.equipName.node.active = true;
            this.itemIcon.node.active = true;
            this.itemLevel.node.active = true;

            if (!this._heroStarComponent) {
                this._heroStarComponent = this.startNode.getComponent(HeroStarComponent);
            }
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magicalInfo.code, uuid: magicalInfo.uuid }) as MagicalDataLoader;
            let renderData = loader.getItemRenderData(BaseItemType.Plus);
            this._heroStarComponent.data = renderData.starInfo;
            this._heroStarComponent.setGap(renderData.starInfo.gap);
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(loader.color));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[loader.color];

            this.itemIcon.source = renderData.icon2;
            this.equipName.node.color = cc.color().fromHEX(COLOR[loader.color] ?? "#ffffff");
            this.equipName.string = loader.name;
            this.itemLevel.value = loader.level;
            if (renderData.magiclAwakeLevel && renderData.magiclAwakeLevel > 0) {
                this.magcialAwakeSpine.node.active = true;
                this.magcialAwakeSpine.node.scaleX = 1.4;
                this.magcialAwakeSpine.node.scaleY = 1.3;
                this.magcialAwakeSpine.node.y = 30
            }

        } else {
            this._curBtnStyle = OperateBtnStyle.Dress;
            this.operateBtn.string = i18n('武器选择');
            this.operateBtn.color = BTN_COLOR.YELLOW;

            let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, false);
            this.emptyImg.node.active = true;
            this.emptyImg.source = 'heroEquip/ui/mainView/magical_icon_607';
            this.emptyTips.node.active = true;
            this.emptyTips.string = unlockInfo.allow ? i18n('暂无武器穿戴') : unlockInfo.ext.tips;
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
        }
    }

    private _updateFishTankState(): void {
        this.operateBtn.node.active = true;

        this._curBtnStyle = OperateBtnStyle.Undress;
        this.fishTank.active = true;

        let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, false);
        if (unlockInfo.allow) {
            let costInfo = FishTankModule.Ins.getUpgradeCostInfoByUuid(this._data.heroUuid);
            if (costInfo.cost) {
                let loader = costInfo.cost;
                this.operateBtn.cost = { type: loader.type, code: loader.code, num: loader.num };;
                this.operateBtn.string = i18n(costInfo.desc);
                if (EntityDataLoader.Ins.checkEnough([[loader.type, loader.code, loader.num]])) {
                    if (costInfo.isDoBreak) {
                        this.operateBtn.color = BTN_COLOR.PURPLE;
                    } else {
                        this.operateBtn.color = BTN_COLOR.YELLOW;
                    }
                } else {
                    this.operateBtn.color = BTN_COLOR.GRAY;
                }
            } else {
                this.operateBtn.cost = undefined;
                this.operateBtn.string = unlockInfo.allow ? i18n('查 看') : unlockInfo.ext.tips;
                this.operateBtn.color = BTN_COLOR.YELLOW;
            }

            let fishTankInfo = this._data.fishTankInfo;
            if (fishTankInfo) {
                this.itemLevel.node.active = true;
                this.itemLevel.value = fishTankInfo.level;
                let upgradeCfg = FishingBoxUpgradeLO.get(fishTankInfo.level);
                if (upgradeCfg) {
                    //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(upgradeCfg.color));
                    this.itemBg.node.getComponent(GameSprite).source = COLORSCR[upgradeCfg.color];
                } else {
                    //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
                    this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
                }

                if (upgradeCfg.nextLevel < 1) {
                    this.operateBtn.cost = undefined;
                    this.operateBtn.string = i18n('已满级');
                    this.operateBtn.color = BTN_COLOR.YELLOW;
                }
            } else {
                //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
                this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
            }

            let fishTankClientInfoS2C = FishTankModule.Ins.getFishTankClientInfoByUuid(this._data.heroUuid);
            this.fishTankHaveBg.node.active = fishTankClientInfoS2C.fishInfos?.length > 0;
        } else {
            this.operateBtn.cost = undefined;
            this.operateBtn.string = unlockInfo.allow ? i18n('查 看') : unlockInfo.ext.tips;
            this.operateBtn.color = BTN_COLOR.YELLOW;
            this.itemLevel.node.active = false;
        }
    }


    private _updateHorseItem(): void {
        this.operateBtn.node.active = true;
        let horseInfo = this.data.HorseInfo;
        this.operateBtn.cost = undefined;
        if (horseInfo) {
            this._curBtnStyle = OperateBtnStyle.Undress;
            this.operateBtn.string = i18n('卸 下');
            this.operateBtn.color = BTN_COLOR.GREEN;

            this.startNode.active = true;
            this.equipName.node.active = true;
            this.itemIcon.node.active = true;
            if (!this._heroStarComponent) {
                this._heroStarComponent = this.startNode.getComponent(HeroStarComponent);
            }
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeVehicle, code: horseInfo.code }) as HorseDataLoader;

            let renderData = loader.getItemRenderData(BaseItemType.Plus);
            this._heroStarComponent.data = renderData.starInfo;
            this._heroStarComponent.setGap(renderData.starInfo.gap);
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(loader.color));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[loader.color];
            this.itemIcon.source = ResPathUtils.getShuzhiPath(loader.config.icon2);
            this.equipName.node.color = cc.color().fromHEX(COLOR[loader.color] ?? "#ffffff");
            this.equipName.string = loader.name;

        }
        else {
            this._curBtnStyle = OperateBtnStyle.Dress;
            this.operateBtn.string = i18n('宠物选择');
            this.operateBtn.color = BTN_COLOR.YELLOW;

            let unlockInfo = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, false);
            this.emptyImg.node.active = true;
            this.emptyImg.source = 'heroEquip/ui/mainView/toy_icon_08';
            this.emptyTips.node.active = true;
            this.emptyTips.string = unlockInfo.allow ? i18n('暂无宠物穿戴') : unlockInfo.ext.tips;
            //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
            this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
        }
    }

    private _updateNotOpenState(): void {
        this.emptyImg.node.active = true;
        this.emptyTips.node.active = true;

        this.emptyImg.source = 'hero/ui/mainView/juese_img_wkf';
        this.emptyTips.string = i18n`敬请期待`;
        //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(0));
        this.itemBg.node.getComponent(GameSprite).source = COLORSCR[1];
    }

    private _updateRed(): void {
        let showRed1 = false;
        switch (this._curItemStyle) {
            case HeroEquipMainViewEquipItemStyle.Toy:
                showRed1 = HeroEquipModule.Ins.haveArtifactEquip(this.data.heroUuid);
                break;
            case HeroEquipMainViewEquipItemStyle.Magical:
                showRed1 = !MagicalModule.Ins.getHeroMagical(this.data.heroUuid) && MagicalModule.Ins.isHaveNoHeroMagical();
                break;
            case HeroEquipMainViewEquipItemStyle.Horse:
                showRed1 = !this._data.HorseInfo && HorseModule.Ins.isHaveUnWearHorse();
                break;
        }
        this.redImg1.node.active = showRed1;

        let showRed2 = false;
        switch (this._curItemStyle) {
            case HeroEquipMainViewEquipItemStyle.Toy:
                showRed2 = this.data.artifactInfo && HeroEquipModule.Ins.isArtifactCanUpStar(this.data.heroUuid);
                break;
            case HeroEquipMainViewEquipItemStyle.Magical:
                showRed2 = this.data.magicalInfo && MagicalModule.Ins.isHeroMagicalHaveRed(this.data.heroUuid);
                break;
            case HeroEquipMainViewEquipItemStyle.FishTank:
                showRed2 = this.data.fishTankInfo && FishTankModule.Ins.checkFishTankRpByUuid(this.data.heroUuid);
                break;
            case HeroEquipMainViewEquipItemStyle.Horse:
                showRed2 = this.data.HorseInfo && HorseModule.Ins.isHorseCanUpLvAndStar(this.data.HorseInfo);
                break;

        }
        this.redImg2.node.active = showRed2;
    }

    private _getBgColor(Color: number) {
        switch (Color) {
            case 2:
                return '#9a9e5d' //绿色
            case 3:
                return '#6a74bc' //蓝色
            case 4:
                return '#86548f'//紫色
            case 5:
                return '#ea6345'//橙色
            case 6:
                return '#e6535a'//红色
            case 7:
                return '#FFC24D'//金色
            default:
                return '#828282';
        }
    }

    private _updateUpLevelBtnState(): void {
        let equipInfo = this.data.euqipInfo;
        if (!equipInfo) return;

        this.operateBtn.node.active = true;
        if (HeroEquipUtils.isUpSectionLevel(equipInfo)) {
            this.operateBtn.string = i18n('进阶');
            this.operateBtn.color = BTN_COLOR.PURPLE;
            this._curUpCost = HeroEquipUtils.getUpSectionCost(equipInfo.code, equipInfo.sectionLevel);
            this._updateUpLevelCost();
        } else {
            let maxLevel = HeroEquipUtils.getMaxLevel(equipInfo.code, equipInfo.sectionLevel);
            if (equipInfo.level < maxLevel) {
                let costInfo = HeroEquipUtils.getCanUpLevelAndCostInfo(equipInfo.code, equipInfo.level, HeroEquipUtils.getMaxLevelWithMaster(equipInfo));
                this._curUpLevel = costInfo.upLevel;
                this._curUpCost = costInfo.cost;
                this.operateBtn.string = this._curUpLevel > 1 ? i18n`强化${this._curUpLevel}次` : i18n`强 化`;
                let enough = EntityDataLoader.Ins.checkEnough(this._curUpCost, false);
                this.operateBtn.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
                this._updateUpLevelCost();
            } else {
                this.operateBtn.cost = undefined;
                this.operateBtn.string = i18n('已满级');
                this.operateBtn.color = BTN_COLOR.YELLOW;
            }
        }
    }

    private _updateAttrList(attrs: number[][]): void {
        let listData: IHeroAttrItemComponentData[] = [];
        attrs?.forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            listData.push({ type: type, value: value, showAttrIcon: false, valuePrefix: '+' });
        })
        this.attrList.setItemComponent(HeroAttrItemComponent);
        this.attrList.dataProvider = listData;
    }

    private _updateUpLevelCost(): void {
        this.operateBtn.cost = { type: this._curUpCost[0][0], code: this._curUpCost[0][1], num: this._curUpCost[0][2] };
    }

    public onEnable(): void {
        this.operateBtn.addListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this._openDetailView, this);
    }

    public onDisable(): void {
        this.operateBtn.removeListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this._openDetailView, this);
    }

    private _onOperateBtnClick(): void {
        if (this._curItemStyle == HeroEquipMainViewEquipItemStyle.NotOpen) return;

        switch (this._curBtnStyle) {
            case OperateBtnStyle.UpLevel:
                this._onUpLevelBtnClick();
                break;
            case OperateBtnStyle.Dress:
                this._onPutOnBtnClick();
                break;
            case OperateBtnStyle.Undress:
                this._onPutDownBtnClick();
                break;

        }
    }

    private _onUpLevelBtnClick(): void {
        let equipInfo = this.data.euqipInfo;
        if (!equipInfo) return;
        if (equipInfo.isAltar) {
            PopMgr.Ins.show(i18n('您无法强化共鸣装备的等级'));
            return
        }

        if (HeroEquipUtils.isUpSectionLevel(equipInfo)) {
            UIMgr.Ins.open(HeroEquipUpSectionPanel, UILayerType.View, { equipUuid: equipInfo.uuid });
        } else {
            if (HeroEquipUtils.checkCanUpLevelWithMaster(equipInfo)) {
                if (EntityDataLoader.Ins.checkEnough(this._curUpCost, true, EntityGetWayType.Panel)) {
                    let showCost = this._curUpCost[0];
                    let btn = this.operateBtn.costNum as MathLabel;
                    showCost[2] = btn.value;
                    let suffix = btn.suffix;
                    EquipProxy.Ins.EquipUpGradeRequest({ uuid: equipInfo.uuid, num: this._curUpLevel }, [() => {
                        let pos = this.operateBtn.node.convertToWorldSpaceAR(cc.Vec3.ZERO)
                        PopAttrMgr.Ins.showCostTips(showCost, suffix, pos);

                        // this.upLevelCostTips.showTips(showCost, suffix);
                    }]);
                }
            } else {
                let maxLevel = HeroEquipUtils.getMaxLevel(equipInfo.code, equipInfo.sectionLevel);
                if (equipInfo.level < maxLevel) {
                    PopMgr.Ins.show(i18n('装备等级不能高于主公等级'));
                } else {
                    PopMgr.Ins.show(i18n('已满级'));
                }
            }
        }
    }

    private _onPutOnBtnClick(): void {
        this.data.onClickPutOnBtn();
    }

    private _onPutDownBtnClick(): void {
        let info: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C | FishTankClientInfo_FishTank_S2C | Vehicle_GameDef_S2C = undefined;
        switch (this._curItemStyle) {
            case HeroEquipMainViewEquipItemStyle.Toy:
                info = this.data.artifactInfo;
                break;
            case HeroEquipMainViewEquipItemStyle.Magical:
                info = this.data.magicalInfo;
                break;
            case HeroEquipMainViewEquipItemStyle.FishTank:
                info = this.data.fishTankInfo;
                break;
            case HeroEquipMainViewEquipItemStyle.Horse:
                info = this.data.HorseInfo;
                break;
        }
        info && this.data.onClickPutDownBtn(info);
    }

    private _openDetailView(): void {
        switch (this._curItemStyle) {
            case HeroEquipMainViewEquipItemStyle.Equip:
                this._openEquipDetail();
                break;
            case HeroEquipMainViewEquipItemStyle.Toy:
                this._openToyDetail();
                break;
            case HeroEquipMainViewEquipItemStyle.Magical:
                this._openMagicalDetail();
                break;
            case HeroEquipMainViewEquipItemStyle.FishTank:
                this._openFishTankDetail();
            case HeroEquipMainViewEquipItemStyle.Horse:
                this._openHorseDetail();
                break;
        }
    }

    private _openHorseDetail() {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Vehicle, true).allow) return;
        if (this._data?.HorseInfo) {
            let cDa: HorseDetailViewData = {
                horseInfo: this._data.HorseInfo,
                showUpBtn: true,
                showPutDownBtn: true,
                horseLevelBig: HorseModule.Ins.getReallyLevel(),
                horseLevelPre: HorseModule.Ins.horseMainLevel
            }
            UIMgr.Ins.open(HorseDetailView, UILayerType.View, cDa);
        }

    }

    private _openEquipDetail(): void {
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: this.data.euqipInfo.code, uuid: this.data.euqipInfo.uuid });
        let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
        loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
    }

    private _openToyDetail(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifact, true).allow) return;
        if (!this._data.artifactInfo) return;
        let data: ToyItemData = {
            heroUUid: this._data.heroUuid,
            toyInfo: this._data.artifactInfo,
            isShowUpStar: true,
            blackNum: 0.65,
            isUnShowWear: true
        }

        UIMgr.Ins.open(ToyDetailView, UILayerType.View, data);
    }

    private _openMagicalDetail(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) return;
        if (!this._data.magicalInfo) return;
        let param: IMagicalDetailPanelData = {
            myMagicalUuid: this._data.magicalInfo.uuid,
        }

        UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
    }

    private _openFishTankDetail(): void {
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.FishTank, true).allow) return;
        // if (!this._data.fishTankInfo) return;

        let vo = new FishTankMainViewVo();
        vo.heroUuid = this._data.heroUuid;
        UIMgr.Ins.open(FishTankMainView, UILayerType.View, vo);
    }
}