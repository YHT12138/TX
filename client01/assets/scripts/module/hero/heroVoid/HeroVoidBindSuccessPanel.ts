import { ListView } from "../../../component/ui/list/ListView";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroStarComponent } from "../HeroStarComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../items/HeroUpgradeAttrItem";
import { HeroUtils } from "../utils/HeroUtils";


@RefClass
export class HeroVoidBindSuccessPanel extends BasePanel {
    private _attrs: ListView;
    private _skills: cc.Node;
    private _skill: SkillItemComponent;
    private _heroStarBig: HeroStarComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _starEffect: GameSpine;
    private _titleEffect: GameSpine;
    private _closeTips: cc.Label;
    private _content: GameSprite;

    private _data: {
        oldHero: Hero_GameDef_S2C;
        newHero: Hero_GameDef_S2C;
        isBind?: boolean;
        forceSpine?: string,
        forceSpineAniName?: string
    };

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroVoid/heroVoidBindSuccessPanel`;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(HeroUpgradeAttrItem);
        this._skills = this.ResBase.getNode("skills");
        this._skill = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._starEffect = this.ResBase.getComponent("starEffect", GameSpine);
        this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);
        this._content = this.ResBase.getComponent("content", GameSprite);

    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }

    public updateView(args) {
        super.updateView(args);
        if (!args) return;
        this._data = args;
        this.isClickMaskerToClose = false;

        let dataList: IHeroUpgradeAttrItemData[] = [];
        let oldHero = this._data.oldHero;
        let newHero = this._data.newHero;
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

        let activeSkillCode = HeroUtils.getHeroActiveSkillBySecLevel(oldHero.code, newHero.sectionLevel);
        this._skills.active = !!activeSkillCode;
        if (activeSkillCode) {
            this._skill.setData({ code: activeSkillCode, unlock: true });
        } else {
            this._skill.reset();
        }

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: newHero.code, uuid: newHero.uuid, originData: newHero }) as HeroDataLoader;

        this._heroDynamicModel.model = loader.model;

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;
        this._prepareAnim();


        if (this._data.newHero.starLevel > 0) {
            this._heroStarBig.node.active = true;
            this._heroStarBig.data = loader.getItemRenderData(BaseItemType.Normal).starInfo;
        } else {
            this._heroStarBig.node.active = false;
        }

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

        if (this._data.forceSpine) {
            this._titleEffect.source = this._data.forceSpine;
            this._titleEffect.play(this._data.forceSpineAniName, false, true);
        }
        else {
            if (this._data.isBind) {
                this._content.source = "hero/ui/upSection/gjsj_img_jbdc.png"
                this._titleEffect.source = `hero/spine/ui_jbdc/ui_jbdc.json`
                this._titleEffect.play('ui_jbdc', false, true);
            } else {
                this._content.source = "hero/ui/upSection/gjsj_img_jbjc.png"
                this._titleEffect.source = `hero/spine/ui_jcjb/ui_jcjb.json`
                this._titleEffect.play('ui_jcjb', false, true);
            }
        }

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