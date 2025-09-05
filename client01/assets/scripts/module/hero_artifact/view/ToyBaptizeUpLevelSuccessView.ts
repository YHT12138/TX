import { ListView } from "../../../component/ui/list/ListView";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { InsprieSuccessViewItemData, InsprieSuccessViewItem } from "../../Tournament/items/InsprieSuccessViewItem";



export interface ToyBaptizeUpLevelSuccessViewData {
    data: InsprieSuccessViewItemData[],
    toy: number
}

@RefClass
export class ToyBaptizeUpLevelSuccessView extends BasePanel {
    private _attrs: ListView;

    private _jbs_img_gwsj: GameSprite;


    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _starEffect: GameSpine;
    private _titleEffect: GameSpine;
    private _closeTips: cc.Label;

    public constructor() {
        super()
        this.skinName = 'toyMain/prefabs/view/toyBaptizeUpLevelSuccessView'
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(InsprieSuccessViewItem);


        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._starEffect = this.ResBase.getComponent("starEffect", GameSpine);
        this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);
        this._jbs_img_gwsj = this.ResBase.getComponent("jbs_img_gwsj", GameSprite);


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

    public updateView(args?: ToyBaptizeUpLevelSuccessViewData) {
        super.updateView(args);
        this.isClickMaskerToClose = false;
        let dataLists: InsprieSuccessViewItemData[] = args.data;
        this._attrs.dataProvider = dataLists;

        let icon = HeroArtifactLO.get(args.toy).icon
        this._jbs_img_gwsj.source = ResPathUtils.getShuzhiPath(icon);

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
        this._titleEffect.play('ui_jinglianjinjie', false, true);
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