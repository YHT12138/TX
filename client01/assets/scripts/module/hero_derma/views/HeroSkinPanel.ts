/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 英雄皮肤界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroDermaLO } from "../../../config/HeroDermaLO";
import { HeroLO } from "../../../config/HeroLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroDermaProxy } from "../../../proxy/proxy/HeroDermaProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroModule } from "../../hero/HeroModule";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../../hero/HeroSkillAwakeComp";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { HeroDermaModule } from "../HeroDermaModule";
import { HeroSkinPanelItem, IHeroSkinPanelItemData } from "../items/HeroSkinPanelItem";
import { HeroDermaModuleEventType } from "../types/HeroDermaModuleEventType";
import { HeroDermaUtil } from "../utils/HeroDermaUtil";
import { HeroSkinUPLevelView } from "./HeroSkinUpLevelView";
import { INewHeroSkinGetPanelData, NewHeroSkinGetPanel } from "./NewHeroSkinGetPanel";

export interface IHeroSkinPanelData {
    heroUuid: string;
}

const enum BtnState {
    /**激活 */
    Active,
    /**穿戴 */
    PutOn,
    /**卸下  */
    PutDown,
    /**使用默认皮肤 */
    UseDefaule,
}

@RefClass
export class HeroSkinPanel extends BasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _attrList: ListView;
    private _skinList: ScrollerListComponent<IHeroSkinPanelItemData>;
    private _operateBtn: ColorCostBtnComponent;
    private _attrBg: GameSprite;
    private _qualityBg: GameSprite;
    private _qualityName: cc.Label;
    private _heroSkillAwakeItem: HeroSkillAwakeComp;
    private _skill_icon: GameSprite;
    private _label: GameLabel;
    private _ColorBtn: CommonButtonComponent;
    private _baseSpine: GameSpine;

    private _curSelectIndex: number;
    private _curHero: Hero_GameDef_S2C;
    private _curBtnState: BtnState;
    private _curActiveCost: number[][];

    private _param: IHeroSkinPanelData;


    public constructor() {
        super();
        this.skinName = "heroDerma/prefabs/heroSkinPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        this._skinList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._skinList.setItemComponent(HeroSkinPanelItem);
        this._operateBtn = this.ResBase.getComponent("operateBtn", ColorCostBtnComponent);
        this._attrBg = this.ResBase.getComponent("attrBg", GameSprite);
        this._qualityBg = this.ResBase.getComponent("qualityBg", GameSprite);
        this._qualityName = this.ResBase.getComponent("qualityName", cc.Label);
        this._heroSkillAwakeItem = this.ResBase.getComponent("heroSkillAwakeItem", HeroSkillAwakeComp);
        this._skill_icon = this.ResBase.getComponent("skill_icon", GameSprite);
        this._label = this.ResBase.getComponent("label", GameLabel);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._baseSpine = this.ResBase.getComponent("baseSpine", GameSpine);

    }

    protected addEvents(): void {
        super.addEvents();
        this._operateBtn.addListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
        this._ColorBtn.addListener(BtnEventType.OnTouchTap, this._upLevelBtnClick, this);


        HeroDermaModule.Ins.addListener(HeroDermaModuleEventType.DermaInfoUpdate, this._onHeroDermaListUpdate, this);
        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._operateBtn.removeListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
        this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this._upLevelBtnClick, this);

        HeroDermaModule.Ins.removeListener(HeroDermaModuleEventType.DermaInfoUpdate, this._onHeroDermaListUpdate, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);
    }

    public updateView(arg?: IHeroSkinPanelData): void {
        super.updateView(arg);
        this._param = arg;

        this._curSelectIndex = 0;
        this._updateCurHero();
        this._updateSkinList(true);
        this._updateCurSelectSkin();
        this._updateSkinSkill();

    }

    private _updateUpLevelBtn() {

        let selectskin = this._skinList.dataProvider[this._curSelectIndex];
        let skincode = selectskin.avaCfg.code;
        if (selectskin.actived && HeroDermaModule.Ins.getHeroSkinUpLevelInfo(skincode, 2)) {
            let skinData = HeroDermaModule.Ins.getDermaInfoByCode(skincode);
            if (skinData && skinData.level && skinData.level == 2) {
                this._ColorBtn.node.active = false;

            }
            else {
                this._ColorBtn.node.active = true;

                if (HeroDermaModule.Ins.isHeroSkinCanUpLevel(skincode)) {
                    NoticeMgr.Ins.addNoticeImg(this._ColorBtn.node, undefined, 0.77);
                }
                else {
                    NoticeMgr.Ins.removeNoticeImg(this._ColorBtn.node);
                }
            }



        }
        else {
            this._ColorBtn.node.active = false;
        }
    }

    private _upLevelBtnClick() {
        let selectskin = this._skinList.dataProvider[this._curSelectIndex];
        let skincode = selectskin.avaCfg.code;
        UIMgr.Ins.open(HeroSkinUPLevelView, UILayerType.View, { code: skincode, name: selectskin.avaCfg.name });

    }

    private _updateCurHero(): void {
        this._curHero = HeroModule.Ins.getHero(this._param.heroUuid);
    }

    private _updateSkinList(updateIndex = false): void {
        let cfgs = HeroDermaUtil.getHeroSkinCfgsByCode(this._curHero.code);
        let listData: IHeroSkinPanelItemData[] = [];
        let avatarCfg = AvatarLO.get(HeroLO.get(this._curHero.code).avatarCode);
        let dressedIndex = -1;
        let canActiceIndex = -1;
        listData.push({
            avaCfg: avatarCfg,
            isDefault: true,
            dressed: !this._curHero.dermaCode,
            selected: this._curSelectIndex == 0,
            actived: true,
            canActive: false,
            index: 0,
            onSelect: this._onSkinItemClick.bind(this)
        })
        if (listData[0].dressed) dressedIndex = 0;
        cfgs.forEach((cfg, index) => {
            let avaCfg = AvatarLO.get(cfg.code);
            if (avaCfg) {
                let trueIndex = index + 1;
                let itemData: IHeroSkinPanelItemData = {
                    avaCfg: avaCfg,
                    isDefault: false,
                    dressed: this._curHero.dermaCode == cfg.code,
                    selected: this._curSelectIndex == trueIndex,
                    actived: !!HeroDermaModule.Ins.getDermaInfoByCode(cfg.code),
                    canActive: HeroDermaModule.Ins.isSkinCanActive(cfg.code),
                    index: trueIndex,
                    onSelect: this._onSkinItemClick.bind(this)
                }
                listData.push(itemData);
                if (itemData.dressed) dressedIndex = itemData.index;
                if (canActiceIndex == -1) {
                    if (itemData.canActive) canActiceIndex = itemData.index;
                }
            }
        })
        if (updateIndex) {
            if (canActiceIndex != -1) {
                this._curSelectIndex = canActiceIndex;
            } else if (dressedIndex != -1) {
                this._curSelectIndex = dressedIndex;
            } else {
                this._curSelectIndex = 0;
            }
            listData.forEach((data, index) => {
                data.selected = this._curSelectIndex == index;
            })
        }

        // if (listData.length <= 3) {
        //     this._skinList.layout.spacingX = 25
        // }
        // else {
        //     this._skinList.layout.spacingX = -3
        // }
        this._skinList.layout.spacingX = -3
        this._skinList.replaceAll(listData)
    }

    private _onSkinItemClick(index: number): void {
        if (this._curSelectIndex != index) {
            let oldItemData = this._skinList.dataProvider[this._curSelectIndex];
            oldItemData.selected = false;
            this._skinList.updateItem(this._curSelectIndex, oldItemData);
            this._curSelectIndex = index;
            let newItemData = this._skinList.dataProvider[this._curSelectIndex];
            this._updateSkinSkill();
            newItemData.selected = true;
            this._skinList.updateItem(this._curSelectIndex, newItemData);
            this._updateCurSelectSkin();


        }
    }

    private _isSkinSkill(skinCode: number): boolean {
        let info = HeroModule.Ins.getHero(this._param.heroUuid);
        if (info && info.dermaCode && info.dermaCode == skinCode) {
            return true;
        }
        return false;
    }

    private _updateSkinSkill(): void {
        let selectskin = this._skinList.dataProvider[this._curSelectIndex];
        let skincode = selectskin.avaCfg.code;
        let skinskill = HeroDermaLO.get(skincode) ?? undefined
        if (skinskill) {
            let skillid = skinskill.skill
            let skillbase = SkillBaseLO.get(skillid);

            if (skillid) {
                this._heroSkillAwakeItem.node.active = true;
                if (this._isSkinSkill(skincode)) {
                    UIUtils.setGrey(this._heroSkillAwakeItem.node, false)
                }
                else {
                    UIUtils.setGrey(this._heroSkillAwakeItem.node, true)
                }
                let skillData: IHeroAwakeSkillItemData = {
                    code: skillid,
                    showSkillType: false,
                };
                this._heroSkillAwakeItem.data = skillData;
                this._heroSkillAwakeItem.skillName.string = "";
                this._heroSkillAwakeItem.background.source = "resources/ui/skill/common_img_pifuk";
                this._heroSkillAwakeItem.background.scale = 0.8;
                this._skill_icon.source = "ext-res/shuzhi/" + skillbase.iconName;
                this._label.string = skillbase.name

            }
            else {
                this._heroSkillAwakeItem.node.active = false;
            }
        }
        else {
            this._heroSkillAwakeItem.node.active = false;
        }

    }

    private _updateCurSelectSkin(): void {
        let itemData = this._skinList.dataProvider[this._curSelectIndex]
        // 更新模型
        let avatarCfg = itemData.avaCfg;
        let model = avatarCfg.model;
        let color = avatarCfg.dermaColor;
        this._heroDynamicModel.model = ResPathUtils.getModelPath(`${model}/${model}`);
        this._qualityBg.node.active = !itemData.isDefault;
        this._qualityName.string = itemData.isDefault ? i18n('经典') : COLOR_CONFIG[color].qualityName;

        let dermaCfg = HeroDermaLO.get(avatarCfg.code);
        // 更新属性列表
        let listData: IHeroAttrItemComponentData[] = [];
        HeroDermaModule.Ins.getSkinAttr(itemData.avaCfg.code).forEach((attr) => {
            listData.push({ type: attr[0], value: attr[1] });
        })
        this._attrList.dataProvider = listData;
        this._attrBg.node.active = listData.length > 0;

        // 更新按钮状态
        if (itemData.isDefault) {
            if (this._curHero.dermaCode) {
                this._operateBtn.node.active = true;
                this._operateBtn.cost = undefined;
                this._curBtnState = BtnState.UseDefaule;
                this._operateBtn.string = i18n('装 扮');
            } else {
                this._operateBtn.node.active = false;
            }
        } else {
            this._operateBtn.node.active = true;
            if (HeroDermaModule.Ins.getDermaInfoByCode(dermaCfg.code)) {
                this._operateBtn.cost = undefined;
                if (this._curHero.dermaCode == dermaCfg.code) {
                    this._curBtnState = BtnState.PutDown;
                    this._operateBtn.string = i18n('卸 下');


                } else {
                    this._curBtnState = BtnState.PutOn;
                    this._operateBtn.string = i18n('装 扮');


                }
            } else {
                this._curBtnState = BtnState.Active;
                this._curActiveCost = JSON.parse(dermaCfg.costs);
                this._operateBtn.cost = { type: this._curActiveCost[0][0], code: this._curActiveCost[0][1], num: this._curActiveCost[0][2] };
                this._operateBtn.string = i18n('激 活');
            }
        }

        this._updateUpLevelBtn();
        this._updateBaseModel();
    }

    private _updateBaseModel() {
        let itemData = this._skinList.dataProvider[this._curSelectIndex]

        let info = HeroDermaModule.Ins.getSkinBaseSpine(itemData.avaCfg.code);
        if (info) {
            this._baseSpine.node.active = true;
            this._baseSpine.source = info.source;
            this._baseSpine.play(info.aniName, true, false);
        }
        else {
            this._baseSpine.node.active = false;
        }
    }

    private _showNewSkinGetPanel(heroCode: number, avatarCode: number): void {
        let param: INewHeroSkinGetPanelData = {
            heroCode: heroCode,
            avatarCode: avatarCode
        };
        UIMgr.Ins.open(NewHeroSkinGetPanel, UILayerType.View, param);
    }

    private _onHeroDermaListUpdate(): void {
        this._updateSkinList();
        this._updateCurSelectSkin();
        this._updateUpLevelBtn();

    }

    private _onHeroListUpdate(): void {
        this._updateCurHero();
        this._updateSkinList();
        this._updateCurSelectSkin();
        this._updateSkinSkill()
    }

    private _onOperateBtnClick(): void {
        let cfg = this._skinList.dataProvider[this._curSelectIndex].avaCfg;
        switch (this._curBtnState) {
            case BtnState.Active:
                if (EntityDataLoader.Ins.checkEnough(this._curActiveCost, true)) {
                    let heroCode = this._curHero.code;
                    let avatarCode = cfg.code;
                    HeroDermaProxy.Ins.HeroDermaActivateRequest({ code: avatarCode }, [() => {
                        this._showNewSkinGetPanel(heroCode, avatarCode);
                    }]);

                }
                break;
            case BtnState.PutOn:
                HeroDermaProxy.Ins.HeroDermaPutOnRequest({ uuid: HeroDermaModule.Ins.getDermaInfoByCode(cfg.code).uuid, heroUuid: this._param.heroUuid }, [() => {
                    PopMgr.Ins.show(i18n('装扮成功'));
                }]);

                break;
            case BtnState.PutDown:
                HeroDermaProxy.Ins.HeroDermaPutDownRequest({ uuid: HeroDermaModule.Ins.getDermaInfoByCode(cfg.code).uuid, heroUuid: this._param.heroUuid }, [() => {
                    PopMgr.Ins.show(i18n('卸下成功'));
                }]);

                break;
            case BtnState.UseDefaule:
                let dermaCode = this._curHero.dermaCode;
                HeroDermaProxy.Ins.HeroDermaPutDownRequest({ uuid: HeroDermaModule.Ins.getDermaInfoByCode(dermaCode).uuid, heroUuid: this._param.heroUuid }, [() => {
                    PopMgr.Ins.show(i18n('装扮成功'));

                }]);
                break;
        }
    }
}