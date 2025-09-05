/*
 * @Author: yg
 * @Date: 2022/08/24
 * @Description: 武器重生界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { RollbackMagicalPreviewR_Magical_S2C } from "../../../proxy/proto/MagicalProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IMagicalRebornPanelItemData, MagicalRebornPanelItem } from "../items/MagicalRebornPanelItem";

export interface IMagicalRebornPanelData {
    uuid: string;
}

@RefClass
export class MagicalRebornPanel extends BasePanel {
    private _rewardList: ListView;
    private _cancelBtn: CommonButtonComponent;
    private _confirmBtn: CommonButtonComponent;
    private _ScrollView: cc.ScrollView;
    private _mask: cc.Widget;

    private _param: IMagicalRebornPanelData;

    private _maxScrollViewWidth: number;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalRebornView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(MagicalRebornPanelItem);
        this._cancelBtn = this.ResBase.getComponent("cancelBtn", CommonButtonComponent);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
        this._ScrollView = this.ResBase.getComponent("ScrollView", cc.ScrollView);
        this._mask = this.ResBase.getComponent("mask", cc.Widget);

        this._maxScrollViewWidth = this._ScrollView.node.width;
    }

    protected addEvents(): void {
        super.addEvents();
        this._cancelBtn.addListener(BtnEventType.OnTouchTap, this._onClickCancelBtn, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onClickConfirmBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._cancelBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCancelBtn, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onClickConfirmBtn, this);
    }

    public updateView(arg?: IMagicalRebornPanelData): void {
        super.updateView(arg);
        this._param = arg;
        this._rewardList.dataProvider = [];
        MagicalProxy.Ins.RollbackMagicalPreviewRequest({ uuid: this._param.uuid }, [this._updateRewrdList.bind(this)]);
    }

    private _updateRewrdList(s2c: RollbackMagicalPreviewR_Magical_S2C): void {
        if (s2c?.clientRewardPreview?.rewards?.length) {
            let listData: IMagicalRebornPanelItemData[] = [];
            s2c.clientRewardPreview.rewards.forEach((reward) => {
                listData.push({ itemData: { type: reward.type, code: reward.code, num: reward.num } });
            })
            this._rewardList.dataProvider = listData;

            let itemWidth = this._rewardList.itemWidth;
            let spacingX = this._rewardList.content.spacingX;
            let contentWidth = (itemWidth + spacingX) * listData.length;
            let scrollWidth = Math.min(this._maxScrollViewWidth, contentWidth);
            this._ScrollView.node.width = scrollWidth;
            this._mask.updateAlignment();
            this._ScrollView.scheduleOnce(() => {
                this._ScrollView.scrollToLeft(0);
                if (this._maxScrollViewWidth > contentWidth) {
                    this._rewardList.node.x = 0;
                }
            }, 0);
        }
    }

    private _onClickCancelBtn(): void {
        this.close();
    }

    private _onClickConfirmBtn(): void {
        MagicalProxy.Ins.RollbackMagicalRequest({ uuid: this._param.uuid }, []);
        this.close();
    }
}