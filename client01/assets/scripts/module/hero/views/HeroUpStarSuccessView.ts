import { ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroStarComponent } from "../HeroStarComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../items/HeroUpgradeAttrItem";


export interface IHeroUpStarSuccessViewData {
    oldHero: Hero_GameDef_S2C;
    newHero: Hero_GameDef_S2C;
}

@RefClass
export class HeroUpStarSuccessView extends BasePanel {
    private _attrs: ListView;
    private _skills: cc.Node;
    private _heroStarBig: HeroStarComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _tweenGroup: cc.Node;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _closeTips: cc.Label;
    private _titleLabel: GameSprite;

    private _data: IHeroUpStarSuccessViewData;

    private _tweenNode: cc.Node;
    private _tempPos = new cc.Vec3();

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroUpSectionSuccessView`;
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
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._tweenGroup = this.ResBase.getNode("tweenGroup");
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);
        this._titleLabel = this.ResBase.getComponent("titleLabel", GameSprite);

        this._skills.active = false;
        this._heroStarBig.node.parent.active = true;
        this._titleLabel.source = "hero/ui/upSection/gjsj_img_biaotidi1";
    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    public updateView(args?: IHeroUpStarSuccessViewData) {
        super.updateView(args);
        if (!args) return;
        this._data = args;
        this.isClickMaskerToClose = false;

        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("星级："), leftAttr: this._data.oldHero.starLevel, rightAttr: this._data.newHero.starLevel, showBackground: true });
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

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._data.newHero.code, uuid: this._data.newHero.uuid }) as HeroDataLoader;
        this._heroDynamicModel.model = loader.model;

        let starLevel = this._data.newHero.starLevel;
        this._heroStarBig.data = { starLevel: starLevel };
        let starIndex = GeneralConfig.getHeroStarInfo(starLevel).num - 1;
        this._heroStarBig.stars.forEach((star, index) => {
            star.enabled = index != starIndex;
        });

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;
        this._prepareAnim();
    }

    private _prepareAnim(): void {
        // 标题动画播放完再显示模型
        UIUtils.setNodeRenderAble(this._modelGroup, false);
        UIUtils.setNodeRenderAble(this._maskNode, false);
        UIUtils.setNodeRenderAble(this._closeTips.node, false);
    }

    private _doAnim(): void {
        UIUtils.setNodeRenderAble(this._modelGroup, true);
        UIUtils.setNodeRenderAble(this._maskNode, true);
        // 模型动画
        cc.tween(this._modelGroup)
            .set({ opacity: 0 })
            .to(0.1, { opacity: 255 })
            .delay(0.3)
            .call(() => this._playStarTween())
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
            }).start();
    }

    private _playStarTween(): void {
        this._clear();
        let starIndex = GeneralConfig.getHeroStarInfo(this._data.newHero.starLevel).num - 1;
        let targetStarNode = this._heroStarBig.stars[starIndex].node;
        this._tweenNode = cc.instantiate(targetStarNode);
        this._tweenGroup.addChild(this._tweenNode);
        this._tweenNode.getComponent(GameSprite).enabled = true;
        this._tweenNode.scale = 10;
        targetStarNode.parent.convertToWorldSpaceAR(targetStarNode.position, this._tempPos);
        this._tweenNode.setPosition(this._tweenNode.parent.convertToNodeSpaceAR(this._tempPos));

        cc.tween(this._tweenNode)
            .to(0.2, { scale: targetStarNode.scale * this._heroStarBig.node.parent.scale })
            .call(() => {
                this._tweenNode.getComponent(GameSprite).enabled = false;
                targetStarNode.getComponent(GameSprite).enabled = true;
                this.isClickMaskerToClose = true;
            }).start();
    }

    private _onViewOpenAnimationDone(uiMgr: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }

    private _clear(): void {
        if (this._tweenNode) {
            cc.Tween.stopAllByTarget(this._tweenNode);
            this._tweenNode.destroy();
            this._tweenNode = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }
}