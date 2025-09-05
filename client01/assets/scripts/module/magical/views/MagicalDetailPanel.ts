/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器详情界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR, COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroModule } from "../../hero/HeroModule";
import { IHeroEquipMainViewData } from "../../heroEquip/HeroEquipMainView";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { IMagicalDetailPanelRandomAttrItemData, MagicalDetailPanelRandomAttrItem } from "../items/MagicalDetailPanelRandomAttrItem";
import { MagicalModule } from "../MagicalModule";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { MagicalUtil } from "../utils/MagicalUtil";
import { IMagicalTrainPanelData, MagicalTrainPanel } from "./MagicalTrainPanel";
import { MagicAwakeSkillSelectView, MagicAwakeSkillSelectViewData } from "./MagicAwakeSkillSelectView";

export interface IMagicalDetailPanelData {
    /**完整武器数据，传递该字段表示仅展示该武器，不可操作 */
    magicalInfo?: Magical_GameDef_S2C;
    /**武器uuid，使用该字段标识是玩家自己的武器，可操作 */
    myMagicalUuid?: string;
    /**英雄uuid，传递则只显示穿戴按钮 */
    heroUuid?: string;
    /**是否不展示操作按钮 */
    notShowOperateBtn?: boolean;
    /**显示去佩戴按钮 */
    showGoWearBtn?: boolean;
    /**是否不展示所属英雄 */
    notShowHero?: boolean;
    /**队伍id */
    teamId?: number;

    /**只显示选择按钮 */
    justShowSelectBtn?: boolean;
    /**选择按钮点击回调 */
    selectBtnCB?: (magical: Magical_GameDef_S2C) => any;
}

@RefClass
export class MagicalDetailPanel extends BasePanel {
    private _magicalItem: BaseItem;
    private _magicalName: cc.Label;
    private _magicalQuality: cc.Label;
    private _heroNode: cc.Node;
    private _heroIcon: GameSprite;
    private _basicAttrList: ListView;
    private _randomAttrList: ListView;
    private _magicalDesc: cc.Label;
    private _upBtn: CommonButtonComponent;
    private _wearBtn: CommonButtonComponent;
    private _btnGroup: cc.Node;
    private _randomAttrGroup: cc.Node;
    private _goWearBtn: CommonButtonComponent;
    private _upStarAttrList: ListView;
    private _upStarAttrGroup: cc.Node;
    private _selectBtn: CommonButtonComponent;
    private _transformAttrGroup: cc.Node;
    private _transformAttrList: ListView;
    private _transformLevel: GameLabel;
    private _baseHidBtn: GameSprite;
    private _randomHidBtn: GameSprite;
    private _upStarHidBtn: GameSprite;

    private _tranHidBtn: GameSprite;
    private _changeSkillBtn: GameButton;

    private _awakeList: ListView;
    private _awakeHidBtn: GameSprite;


    private _param: IMagicalDetailPanelData;

    private _curMagicalInfo: Magical_GameDef_S2C;

    private _isMyMagical: boolean;



    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalDetailView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._magicalItem = this.ResBase.getComponent("magicalItem", BaseItem);
        this._magicalItem.isShowNumLabel = false;
        this._magicalItem.touchEnable = false;
        this._magicalName = this.ResBase.getComponent("magicalName", cc.Label);
        this._magicalQuality = this.ResBase.getComponent("magicalQuality", cc.Label);
        this._heroNode = this.ResBase.getNode("heroNode");
        this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._randomAttrList = this.ResBase.getComponent("randomAttrList", ListView);
        this._randomAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._magicalDesc = this.ResBase.getComponent("magicalDesc", cc.Label);
        this._upBtn = this.ResBase.getComponent("upBtn", CommonButtonComponent);
        this._wearBtn = this.ResBase.getComponent("wearBtn", CommonButtonComponent);
        this._btnGroup = this.ResBase.getNode("btnGroup");
        this._randomAttrGroup = this.ResBase.getNode("randomAttrGroup");
        this._goWearBtn = this.ResBase.getComponent("goWearBtn", CommonButtonComponent);
        this._upStarAttrList = this.ResBase.getComponent("upStarAttrList", ListView);
        this._upStarAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._upStarAttrGroup = this.ResBase.getNode("upStarAttrGroup");
        this._selectBtn = this.ResBase.getComponent("selectBtn", CommonButtonComponent);
        this._transformAttrGroup = this.ResBase.getNode("transformAttrGroup");
        this._transformAttrList = this.ResBase.getComponent("transformAttrList", ListView);
        this._transformAttrList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._transformLevel = this.ResBase.getComponent("transformLevel", GameLabel);
        this._tranHidBtn = this.ResBase.getComponent("tranHidBtn", GameSprite);
        this._upStarHidBtn = this.ResBase.getComponent("upStarHidBtn", GameSprite);
        this._randomHidBtn = this.ResBase.getComponent("randomHidBtn", GameSprite);
        this._baseHidBtn = this.ResBase.getComponent("baseHidBtn", GameSprite);
        this._awakeList = this.ResBase.getComponent("awakeList", ListView);
        this._awakeList.setItemComponent(MagicalDetailPanelRandomAttrItem);
        this._awakeHidBtn = this.ResBase.getComponent("awakeHidBtn", GameSprite);
        this._changeSkillBtn = this.ResBase.getComponent("changeSkillBtn", GameButton);

    }

    protected addEvents(): void {
        super.addEvents();
        this._upBtn.addListener(BtnEventType.OnTouchTap, this._onUpBtnClick, this);
        this._wearBtn.addListener(BtnEventType.OnTouchTap, this._onWearBtnClick, this);
        this._goWearBtn.addListener(BtnEventType.OnTouchTap, this._onGoWearBtnClick, this);
        this._selectBtn.addListener(BtnEventType.OnTouchTap, this._onSelectBtnClick, this);

        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdate, this);

        this._baseHidBtn.node.on(cc.Node.EventType.TOUCH_END, this._hideBaseList, this);
        this._randomHidBtn.node.on(cc.Node.EventType.TOUCH_END, this._hideRandomList, this);
        this._upStarHidBtn.node.on(cc.Node.EventType.TOUCH_END, this._hideUpStarList, this);
        this._tranHidBtn.node.on(cc.Node.EventType.TOUCH_END, this._hideTransList, this);
        this._awakeHidBtn.node.on(cc.Node.EventType.TOUCH_END, this._hideAwakeList, this);

        MagicalModule.Ins.addListener(MagicalModuleEventType.magicalAwakeSkill, this._changeSkill, this);

        this._changeSkillBtn.addListener(BtnEventType.OnTouchEnd, this._openChangSkillView, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._upBtn.removeListener(BtnEventType.OnTouchTap, this._onUpBtnClick, this);
        this._wearBtn.removeListener(BtnEventType.OnTouchTap, this._onWearBtnClick, this);
        this._goWearBtn.removeListener(BtnEventType.OnTouchTap, this._onGoWearBtnClick, this);
        this._selectBtn.removeListener(BtnEventType.OnTouchTap, this._onSelectBtnClick, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdate, this);
        this._baseHidBtn.node.off(cc.Node.EventType.TOUCH_END, this._hideBaseList, this);
        this._randomHidBtn.node.off(cc.Node.EventType.TOUCH_END, this._hideRandomList, this);
        this._upStarHidBtn.node.off(cc.Node.EventType.TOUCH_END, this._hideUpStarList, this);
        this._tranHidBtn.node.off(cc.Node.EventType.TOUCH_END, this._hideTransList, this);
        this._awakeHidBtn.node.off(cc.Node.EventType.TOUCH_END, this._hideAwakeList, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.magicalAwakeSkill, this._changeSkill, this);

        this._changeSkillBtn.removeListener(BtnEventType.OnTouchEnd, this._openChangSkillView, this);


    }

    private _updateChangeSkillBtn() {
        if (this._isMyMagical) {
            if (this._curMagicalInfo.extremeSkill) {
                let canOperate = !this._param.notShowOperateBtn && this._isMyMagical;
                this._changeSkillBtn.node.active = canOperate;
            }
        }
        else {
            this._changeSkillBtn.node.active = false;
        }

    }
    private _openChangSkillView() {
        let data: MagicAwakeSkillSelectViewData = {
            magicInfo: this._curMagicalInfo,
            click: (code: number) => {
                MagicalProxy.Ins.SelectExtremeSkillMagicalRequest({ uuid: this._curMagicalInfo.uuid, skillId: code });
            },
            level: this._curMagicalInfo.extremeLevel,
            chooseSkill: this._curMagicalInfo.extremeSkill
        }
        UIMgr.Ins.open(MagicAwakeSkillSelectView, UILayerType.View, data);

    }

    private _hideBaseList() {
        this._basicAttrList.node.active = !this._basicAttrList.node.active;

        this._baseHidBtn.source = this._basicAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';

    }
    private _hideRandomList() {
        this._randomAttrList.node.active = !this._randomAttrList.node.active;
        this._randomHidBtn.source = this._randomAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';

    }
    private _hideUpStarList() {
        this._upStarAttrList.node.active = !this._upStarAttrList.node.active;
        this._upStarHidBtn.source = this._upStarAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';


    }
    private _hideTransList() {
        this._transformAttrList.node.active = !this._transformAttrList.node.active;
        this._tranHidBtn.source = this._transformAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';

    }

    private _hideAwakeList() {
        this._awakeList.node.active = !this._awakeList.node.active;
        this._awakeHidBtn.source = this._awakeList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';

    }

    public updateView(arg?: IMagicalDetailPanelData): void {
        super.updateView(arg);
        this._param = arg;
        this._isMyMagical = !!arg.myMagicalUuid;
        this._updateCurMagicalInfo();
        this._updateMagicalInfo();
        this._updateAttrAndSkill();
        this._updateBtnState();
        //如果觉醒，默认隐藏基础，升星，改造
        let curMagica = this._curMagicalInfo;
        if (curMagica.extremeLevel) {
            if (this._basicAttrList.node.active) this._basicAttrList.node.active = false;
            if (this._upStarAttrList.node.active) this._upStarAttrList.node.active = false;
            if (this._transformAttrList.node.active) this._transformAttrList.node.active = false;
        }

        this._oriHidBtn()
    }

    private _oriHidBtn() {
        this._baseHidBtn.source = this._basicAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';
        this._randomHidBtn.source = this._randomAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';
        this._upStarHidBtn.source = this._upStarAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';
        this._tranHidBtn.source = this._transformAttrList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';
        this._awakeHidBtn.source = this._awakeList.node.active ? 'magical/ui/auto/zzsq_btn_shensuo' : 'magical/ui/auto/zzsq_btn_shensuo2';
    }

    private _updateCurMagicalInfo(): void {
        this._curMagicalInfo = this._param.magicalInfo ?? MagicalModule.Ins.getMagical(this._param.myMagicalUuid);
    }

    private _updateMagicalInfo(): void {
        let loader = EntityDataLoader.Ins.getDataLoader({
            type: EEntityType_Common_Enum.EEntityTypeMagical,
            code: this._curMagicalInfo.code,
            originData: this._curMagicalInfo,
        });
        this._magicalItem.loader = loader;
        this._magicalName.string = loader.name;
        this._magicalName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
        this._magicalQuality.string = i18n`品质：${COLOR_CONFIG[loader.color].qualityName}`;
        let heroUuid = this._curMagicalInfo.heroUuid;
        this._heroNode.active = !!heroUuid && !this._param.notShowHero && this._isMyMagical;
        if (this._heroNode.active) {
            let hero = HeroModule.Ins.getHero(heroUuid);
            let heroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, hero.code) as HeroDataLoader;
            this._heroIcon.source = heroLoader.avatar3;
        }
        this._magicalDesc.string = loader.desc;
    }


    /**随机属性列表更新 */
    private _updateRandomList() {
        let star = this._curMagicalInfo.reformStar ?? 0;
        let attrAddPercent = MagicalUtil.getMagicalTransformStarCfg(this._curMagicalInfo.code, star)?.attr ?? 0;
        let showAttrAdd = attrAddPercent > 0;
        attrAddPercent = attrAddPercent / 100;
        let randomAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let randomSkilllistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        this._curMagicalInfo.entry?.foreach((pos, info) => {
            if (info.isShow) {
                let cfg = MagicalUtil.getMagicalAttrUpStarCfg(info.id, info.level);
                if (cfg.skill) {
                    randomSkilllistData.push({ skillId: MagicalUtil.getMagicalTransformSkillCfg(info.id, star) ?? cfg.skill });
                } else {
                    let attr: number[][] = JSON.parse(cfg.attr);
                    let type = attr[0][0];
                    let value = attr[0][1];
                    let appendTxt: string;
                    if (showAttrAdd) {
                        let addValue = Math.floor(value * attrAddPercent);
                        appendTxt = `(+${GeneralConfig.getAttrValue(type, addValue)}${GeneralConfig.getAttrSuffix(type)})`;
                    }
                    randomAttrlistData.push({ type: type, value: value, valuePrefix: '+', appendTxt: appendTxt });
                }
            }
        })
        this._randomAttrList.dataProvider = randomAttrlistData.concat(randomSkilllistData);
        this._randomAttrGroup.active = this._randomAttrList.dataProvider.length > 0;
    }

    /**更新基础属性列表 */
    private _updateBaseList() {
        let star = this._curMagicalInfo.reformStar ?? 0;
        let attrAddPercent = MagicalUtil.getMagicalTransformStarCfg(this._curMagicalInfo.code, star)?.attr ?? 0;
        let showAttrAdd = attrAddPercent > 0;
        attrAddPercent = attrAddPercent / 100;
        let basicAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let upLevelCfg = MagicalUtil.getMagicalUpLevelCfg(this._curMagicalInfo.code, this._curMagicalInfo.level || 1);

        (JSON.parse(upLevelCfg.attr) as number[][]).forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            let appendTxt: string;
            if (showAttrAdd) {
                let addValue = Math.floor(value * attrAddPercent);
                appendTxt = `(+${GeneralConfig.getAttrValue(type, addValue)}${GeneralConfig.getAttrSuffix(type)})`;
            }
            basicAttrlistData.push({ type: type, value: value, valuePrefix: '+', appendTxt: appendTxt });
        })
        this._basicAttrList.dataProvider = basicAttrlistData;
    }

    private _changeSkill() {
        this._updateCurMagicalInfo();
        this._updateAwakeList();
    }

    private _updateAwakeList() {
        let randomAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let randomSkilllistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let curMagica = this._curMagicalInfo;
        if (curMagica.extremeLevel) {
            if (curMagica.extremeSkill) {
                randomSkilllistData.push({ skillId: curMagica.extremeSkill });
            }
            let info = MagicalModule.Ins.getMagicAwakeInfo(curMagica.code, curMagica.extremeLevel);
            let arrts: number[][] = JSON.parse(info.attr);
            arrts.forEach((value) => {
                let type = value[0];
                let num = value[1];
                if (num) {
                    randomAttrlistData.push({ type: type, value: num, valuePrefix: '+', appendTxt: '' });
                }
            })

        }
        this._awakeList.dataProvider = randomAttrlistData.concat(randomSkilllistData);
        this._awakeList.node.parent.active = this._awakeList.dataProvider.length > 0;
        this._updateChangeSkillBtn();
    }

    private _updateAttrAndSkill(): void {
        this._updateRandomList();
        this._updateBaseList();
        this._updateAwakeList();

        let star = this._curMagicalInfo.reformStar ?? 0;
        let attrAddPercent = MagicalUtil.getMagicalTransformStarCfg(this._curMagicalInfo.code, star)?.attr ?? 0;
        let showAttrAdd = attrAddPercent > 0;
        attrAddPercent = attrAddPercent / 100;


        let upStarAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        MagicalUtil.getMagicalUpStarTotalAttrs(this._curMagicalInfo).forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            if (value > 0) {
                let appendTxt: string;
                if (showAttrAdd) {
                    let addValue = Math.floor(value * attrAddPercent);
                    appendTxt = `(+${GeneralConfig.getAttrValue(type, addValue)}${GeneralConfig.getAttrSuffix(type)})`;
                }
                upStarAttrlistData.push({ type: type, value: value, valuePrefix: '+', appendTxt: appendTxt });
            }
        });
        this._upStarAttrList.dataProvider = upStarAttrlistData;
        this._upStarAttrGroup.active = this._upStarAttrList.dataProvider.length > 0;

        let transformAttrlistData: IMagicalDetailPanelRandomAttrItemData[] = [];
        let transformAttrMap: { [type: number]: number } = {};
        let transformLevel = this._curMagicalInfo.reformLevel ?? 0;
        if (transformLevel > 0) {
            let cfg = MagicalUtil.getMagicalTransformLevelCfg(this._curMagicalInfo.code, transformLevel);
            let attrs: number[][] = JSON.parse(cfg?.attr);
            attrs?.forEach?.((attr) => {
                let type = attr[0];
                if (!transformAttrMap[type]) transformAttrMap[type] = 0;
                transformAttrMap[type] += attr[1];
            })
            this._transformLevel.string = `Lv.${transformLevel}`;
        }
        let transformSection = this._curMagicalInfo.reformSection ?? 0;
        if (transformSection > 0) {
            let cfg = MagicalUtil.getMagicalTransformSectionCfg(this._curMagicalInfo.code, transformSection);
            let attrs: number[][] = JSON.parse(cfg?.attr);
            attrs?.forEach?.((attr) => {
                let type = attr[0];
                if (!transformAttrMap[type]) transformAttrMap[type] = 0;
                transformAttrMap[type] += attr[1];
            })
        }
        for (let type in transformAttrMap) {
            let value = transformAttrMap[type];
            if (value > 0) {
                let appendTxt: string;
                if (showAttrAdd) {
                    let addValue = Math.floor(value * attrAddPercent);
                    appendTxt = `(+${GeneralConfig.getAttrValue(+type, addValue)}${GeneralConfig.getAttrSuffix(+type)})`;
                }
                transformAttrlistData.push({ type: +type, value: value, valuePrefix: '+', appendTxt: appendTxt });
            }
        }
        this._transformAttrList.dataProvider = transformAttrlistData;
        this._transformAttrGroup.active = this._transformAttrList.dataProvider.length > 0;
    }

    private _updateBtnState(): void {
        let canOperate = !this._param.notShowOperateBtn && this._isMyMagical;
        this._btnGroup.active = canOperate;
        let showGoWear = !!this._param.showGoWearBtn;
        // 去穿戴和穿戴按钮只显示一个
        this._goWearBtn.node.active = !this._curMagicalInfo.heroUuid && showGoWear;
        this._wearBtn.node.active = !this._goWearBtn.node.active;
        if (canOperate) {
            this._upBtn.node.active = !this._param.heroUuid && !this._param.teamId;
            if (this._param.teamId) {
                let teamMagical = BattleFormationModule.Ins.getTeamMagical(this._param.teamId, this._param.myMagicalUuid);
                this._wearBtn.string = teamMagical.heroUuid ? i18n('卸 下') : i18n('穿 戴');
            } else {
                this._wearBtn.string = this._curMagicalInfo.heroUuid ? i18n('卸 下') : i18n('穿 戴');
            }
        }

        if (this._param.justShowSelectBtn) {
            this._goWearBtn.node.active = false;
            this._wearBtn.node.active = false;
            this._upBtn.node.active = false;
            this._selectBtn.node.active = true;
        } else {
            this._selectBtn.node.active = false;
        }

        let heroUuid = this._curMagicalInfo.heroUuid;
        let red = this._isMyMagical && heroUuid && !this._param.teamId && MagicalModule.Ins.isHeroMagicalHaveRed(heroUuid);
        if (red) {
            NoticeMgr.Ins.addNoticeImg(this._upBtn.node);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._upBtn.node);
        }
    }

    private _onMagicalListUpdate(): void {
        if (!this._isMyMagical) return;

        this._updateCurMagicalInfo();
        this._updateMagicalInfo();
        this._updateAttrAndSkill();
        this._updateBtnState();
    }

    private _onUpBtnClick(): void {
        if (!this._isMyMagical) return;
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) return;

        let param: IMagicalTrainPanelData = {
            magicalInfo: this._curMagicalInfo
        }
        UIMgr.Ins.open(MagicalTrainPanel, UILayerType.View, param);
        this.close();
    }

    private _onWearBtnClick(): void {
        if (!this._isMyMagical) return;
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) return;

        if (this._param.teamId) {
            let magical = BattleFormationModule.Ins.getTeamMagical(this._param.teamId, this._param.myMagicalUuid);
            if (magical?.heroUuid) {
                let mainHeroUuid = BattleFormationModule.Ins.getMainHero(this._param.teamId, magical.heroUuid);
                BattleFormationModule.Ins.teamHeroChangeMaigcal(this._param.teamId, mainHeroUuid);
            } else if (this._param.heroUuid) {
                BattleFormationModule.Ins.teamHeroChangeMaigcal(this._param.teamId, this._param.heroUuid, this._param.myMagicalUuid);
            }
        } else {
            let magicalInfo = this._curMagicalInfo;
            if (magicalInfo.heroUuid) {
                MagicalProxy.Ins.PutDownMagicalRequest({ uuid: magicalInfo.uuid, heroUuid: magicalInfo.heroUuid }, []);
            } else if (this._param.heroUuid) {
                MagicalProxy.Ins.PutOnMagicalRequest({ uuid: magicalInfo.uuid, heroUuid: this._param.heroUuid }, [() => {
                    PopMgr.Ins.show(i18n('穿戴成功'));
                }]);
            }
        }

        this.close();
    }

    private _onGoWearBtnClick(): void {
        if (!this._isMyMagical) return;
        if (!UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, true).allow) return;

        let formationHeros = HeroModule.Ins.uuidListOnPos;
        let targetHero = '';
        for (let i = 0; i < formationHeros.length; i++) {
            if (formationHeros[i]) {
                let uuid = formationHeros[i];
                if (!targetHero) targetHero = uuid;
                if (!MagicalModule.Ins.getHeroMagical(uuid)) {
                    targetHero = uuid;
                    break;
                }
            }
        }
        let param: IHeroEquipMainViewData = {
            heroUuid: targetHero
        }
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Equip, false, param);
    }

    private _onSelectBtnClick(): void {
        this._param.selectBtnCB?.(this._curMagicalInfo);
        this.close();
    }
}