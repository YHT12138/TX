import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { GameSpine } from "../../extension/game/GameSpine";
import { ListView } from "../../component/ui/list/ListView";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "./items/HeroUpgradeAttrItem";
import { HeroDynamicModel } from "./HeroDynamicModel";
import { IHeroUpSectionSuccessViewData } from "./HeroUpSectionSuccessView";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { UIUtils } from "../../core/utils/UIUtils";
import { UIMgr } from "../../core/manager/UIMgr";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { HeroModule } from "./HeroModule";
import { HeroFosterLO } from "../../config/HeroFosterLO";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";



@RefClass
export class HeroUpPotentialitySuccessView extends BasePanel {

    private _attrs: ListView;
    private _heroDynamicModel: HeroDynamicModel;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _titleEffect: GameSpine;
    private _closeTips: cc.Label;


    private _data: IHeroUpSectionSuccessViewData;

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroUpPotentialitySuccessView`;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);

        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(HeroUpgradeAttrItem);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);

    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenDone, this);
    }


    public updateView(args: Hero_GameDef_S2C): void {
        super.updateView(args);
        if (!args) return;

        let curHero = args;
        let lv: number = curHero.fosterLevel || 1;
        let heroFosterCfg = HeroModule.Ins.getHeroFosterCfg(curHero.code, lv - 1);
        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("品阶："), leftAttr: lv - 1, rightAttr: lv, showBackground: true });

        let forsterAttr: number[][] = JSON.parse(heroFosterCfg.fosterAttr);
        let temp: number = forsterAttr.length;
        forsterAttr = forsterAttr.concat(JSON.parse(heroFosterCfg.upgradeAttr));

        let nextHeroCfg = HeroModule.Ins.getHeroFosterCfg(curHero.code, lv);
        let nextHeroAttr: number[][] = JSON.parse(nextHeroCfg.fosterAttr);
        nextHeroAttr = nextHeroAttr.concat(JSON.parse(nextHeroCfg.upgradeAttr));

        let len: number = nextHeroAttr.length;
        for (let i = 0; i < len; i++) {
            let type: number = nextHeroAttr[i][0];
            let leftAttr = forsterAttr[i] && forsterAttr[i][1] ? forsterAttr[i][1] : 0;
            dataList.push({
                name: i < temp ? `${GeneralConfig.getAttrName(type)}上限：` : `${GeneralConfig.getAttrName(type)}：`,
                leftAttr: i < temp ? leftAttr : leftAttr / 100, //GeneralConfig.getAttrValue(type, forsterAttr[i][1]),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                rightAttr: i < temp ? nextHeroAttr[i][1] : nextHeroAttr[i][1] / 100,
                rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                showBackground: i % 2 == 1,
            });
        }
        this._attrs.dataProvider = dataList;

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: curHero.code, uuid: curHero.uuid }) as HeroDataLoader;
        this._heroDynamicModel.model = loader.model;

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;

        this._prepareAnim();
    }

    private _prepareAnim(): void {
        // 标题动画播放完再显示模型
        UIUtils.setNodeRenderAble(this._modelGroup, false);
        UIUtils.setNodeRenderAble(this._maskNode, false);
        UIUtils.setNodeRenderAble(this._titleEffect.node, false);
        UIUtils.setNodeRenderAble(this._closeTips.node, false);
    }

    private _doAnim(): void {
        UIUtils.setNodeRenderAble(this._titleEffect.node, true);
        this._titleEffect.node.getComponent(cc.Widget).updateAlignment();
        this._titleEffect.play('ui_shengjiechenggong', false, true);
        this._titleEffect.setCompleteListener(() => {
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
        });
    }

    private _onViewOpenDone(target: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }
}