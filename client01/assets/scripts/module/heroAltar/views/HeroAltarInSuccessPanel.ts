/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-07-06 16:41:06
 * @LastEditors: yf
 * @LastEditTime: 2023-08-01 19:44:09
 */
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { ListView } from "../../../component/ui/list/ListView";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../../hero/items/HeroUpgradeAttrItem";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UIUtils } from "../../../core/utils/UIUtils";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroLO } from "../../../config/HeroLO";
import { HeroSectionLO } from "../../../config/HeroSectionLO";
import { SKILL_CODE } from "../../../core/constant/ClientEnum";

export interface IHeroUpSectionSuccessViewData {
    oldHero: Hero_GameDef_S2C;
    newHero: Hero_GameDef_S2C;
}

@RefClass
export class HeroAltarInSuccessPanel extends BasePanel {
    private _attrs: ListView;
    private _heroStarBig: HeroStarComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _starEffect: GameSpine;
    private _titleEffect: GameSpine;
    private _closeTips: cc.Label;


    private _data: IHeroUpSectionSuccessViewData;

    public constructor() {
        super()
        this.skinName = `heroAltar/prefabs/heroAltarInSuccessPanel`;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(HeroUpgradeAttrItem);
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._starEffect = this.ResBase.getComponent("starEffect", GameSpine);
        this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);

        this._heroStarBig.node.active = false;
    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }

    public initRunData() {
        super.initRunData();

        AudioMgr.Ins.playSound(AudioConfig.UI_HeroUpSection);
    }

    public updateView(args?: IHeroUpSectionSuccessViewData) {
        super.updateView(args);
        if (!args) return;
        this._data = args;
        this.isClickMaskerToClose = false;

        let dataList: IHeroUpgradeAttrItemData[] = [];
        let oldHero = this._data.oldHero;
        let newHero = this._data.newHero;
        dataList.push({ name: i18n("等级："), leftAttr: oldHero.level, rightAttr: newHero.level });
        let oldHeroAttr = this._data.oldHero.attr;
        let newHeroAttr = this._data.newHero.attr;
        for (let i = 1; i <= 4; i++) {
            dataList.push({
                name: `${GeneralConfig.getAttrName(i)}：`,
                leftAttr: GeneralConfig.getAttrValue(i, oldHeroAttr.getValue(i)),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(i),
                rightAttr: GeneralConfig.getAttrValue(i, newHeroAttr.getValue(i)),
                rightAttrSuffix: GeneralConfig.getAttrSuffix(i),
                formatValue: true
            });
        };
        this._attrs.dataProvider = dataList;

        let heroCfg = HeroLO.get(oldHero.code);
        let skillDatas = []
        for (let secLevel = oldHero.sectionLevel + 1; secLevel <= newHero.sectionLevel; secLevel++) {
            let targetSecCfg = HeroSectionLO.get(secLevel);
            if (!targetSecCfg) continue
            let skillUnlock = JSON.parse(heroCfg.skillUnlock);
            let skillPos = skillUnlock.indexOf(targetSecCfg.id);
            if (skillPos != -1) {
                let skillCode = heroCfg[SKILL_CODE[skillPos]];
                if (skillCode) {
                    skillDatas.push({ code: skillCode, unlock: true })
                }
            }
        }

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: newHero.code, uuid: newHero.uuid }) as HeroDataLoader;
        this._heroDynamicModel.model = loader.model;

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;
        this._prepareAnim();
    }

    private _prepareAnim(): void {
        // 标题动画播放完再显示模型
        UIUtils.setNodeRenderAble(this._modelGroup, false);
        UIUtils.setNodeRenderAble(this._maskNode, false);
        UIUtils.setNodeRenderAble(this._starEffect.node, false);
        UIUtils.setNodeRenderAble(this._titleEffect.node, false);
        UIUtils.setNodeRenderAble(this._closeTips.node, false);
    }

    private _doAnim(): void {
        UIUtils.setNodeRenderAble(this._titleEffect.node, true);
        this._titleEffect.node.getComponent(cc.Widget).updateAlignment();
        this._starEffect.node.getComponent(cc.Widget).updateAlignment();
        this._titleEffect.play('ui_gongmingchenggong', false, true);
        this._titleEffect.setCompleteListener(() => {
            UIUtils.setNodeRenderAble(this._modelGroup, true);
            UIUtils.setNodeRenderAble(this._maskNode, true);
            UIUtils.setNodeRenderAble(this._starEffect.node, true);
            // 模型动画
            cc.tween(this._modelGroup)
                .set({ opacity: 0 })
                .to(0.1, { opacity: 255 })
                .start();
            // 遮罩动画
            let maskNode = this._maskNode;
            this._layoutGroup.getComponent(cc.Layout).enabled = false;
            maskNode.getComponent(cc.Layout).enabled = false;
            cc.Tween.stopAllByTarget(maskNode);
            let targetHeight = maskNode.height;
            cc.tween(maskNode)
                .set({ height: 0 })
                .to(0.4, { height: targetHeight })
                .call(() => {
                    UIUtils.setNodeRenderAble(this._closeTips.node, true);
                    this.isClickMaskerToClose = true;
                }).start();
        });
    }

    private _onViewOpenDone(target: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }
}