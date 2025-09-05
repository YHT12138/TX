import { ListView } from "../../../component/ui/list/ListView";
import { SummonerUpSectionLO } from "../../../config/SummonerUpSectionLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../../hero/items/HeroUpgradeAttrItem";
import { SummonerModule } from "../SummonerModule";
import { SummonerUtils } from "../utils/SummonerUtils";

export interface ISummonerUpSectionSuccessViewData {

}

@RefClass
export class SummonerUpSectionSuccessView extends BasePanel {
    private _attrs: ListView;
    private _skills: cc.Node;
    private _heroStarBig: HeroStarComponent;
    private _heroDynamicModel: HeroDynamicModel;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _closeTips: cc.Label;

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
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);

        this._heroStarBig.node.parent.active = false;
        this._skills.active = false;

        this._heroDynamicModel.qualityLevel = SummonerUtils.getSummonerModelQuality();
       
        this._heroDynamicModel.model = SummonerUtils.getSummonerSkinPath()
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

    public updateView(args?: ISummonerUpSectionSuccessViewData) {
        super.updateView(args);
        this.isClickMaskerToClose = false;

        let summonerInfo = SummonerModule.Ins.info;
        let curSection = summonerInfo.sectionLevel;
        let lastSection = curSection - 1;
        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("阶级："), leftAttr: lastSection, rightAttr: curSection });
        dataList.push({ name: i18n("等级上限："), leftAttr: SummonerUtils.getSectionMaxLevel(lastSection), rightAttr: SummonerUtils.getSectionMaxLevel(curSection) });
        let lastSecCfg = SummonerUpSectionLO.get(lastSection);
        let curSecCfg = SummonerUpSectionLO.get(curSection);
        let curAttrs: number[][] = JSON.parse(lastSecCfg.attr);
        let nextAttrs: number[][] = JSON.parse(curSecCfg.attr);
        for (let i = 0; i < nextAttrs.length; i++) {
            let type = nextAttrs[i][0];
            dataList.push({
                name: `${GeneralConfig.getAttrName(type)}：`,
                leftAttr: GeneralConfig.getAttrValue(type, curAttrs[i] ? curAttrs[i][1] : 0, 0),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                rightAttr: GeneralConfig.getAttrValue(type, nextAttrs[i][1], 0),
                rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                formatValue: true
            });
        }
        this._attrs.dataProvider = dataList;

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
    }

    private _onViewOpenDone(target: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }
}