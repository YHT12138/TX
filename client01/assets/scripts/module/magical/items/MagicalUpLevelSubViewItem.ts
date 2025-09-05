/*
 * @Author: yg
 * @Date: 2022/08/19
 * @Description: 武器升级子界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { MagicalLO } from "../../../config/MagicalLO";
import { COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { MagicalModule } from "../MagicalModule";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../views/MagicalDetailPanel";

const { ccclass, property } = cc._decorator;

export interface IMagicalUpLevelSubViewItemData {
    index: number;
    magicalInfo: Magical_GameDef_S2C;
    chooseNum: number;
    locked: boolean;
    onChooseNumUpdate: (data: IMagicalUpLevelSubViewItemData, changeNum: number) => any;
}

@ccclass
export class MagicalUpLevelSubViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public chooseNum: cc.Label = undefined;
    @property(GameButton)
    public minusBtn: GameButton = undefined;
    @property(GameSprite)
    public lockImg: GameSprite = undefined;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    /**是否在点击中 */
    private _isOnTouch: boolean;
    /**开始点击时的位置 */
    private _touchStartLocation: cc.Vec2;
    /**是否长按 */
    private _isLongClick: boolean;

    public index: number;
    private _data: IMagicalUpLevelSubViewItemData;

    public get data(): IMagicalUpLevelSubViewItemData {
        return this._data;
    }

    public set data(data: IMagicalUpLevelSubViewItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalUpLevelSubViewItemData): void {
        if (!data) return;
        this._data = data;

        let magicalInfo = data.magicalInfo;
        this.baseItem.data = { type: EEntityType_Common_Enum.EEntityTypeMagical, code: magicalInfo.code, uuid: magicalInfo.uuid };
        this.lockImg.node.active = data.locked;
        UIUtils.setGrey(this.node, this.data.locked);
        this._updateChooseState();
    }

    private _updateChooseState(): void {
        let select = this.data.chooseNum > 0;
        this.minusBtn.node.active = select;
        this.chooseNum.node.active = !this.data.locked;
        this.chooseNum.string = `${this.data.chooseNum}/${this.data.magicalInfo.num}`;
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.baseItemNode.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.baseItemNode.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
        this.minusBtn.addListener(BtnEventType.OnTouchTap, this._onMinusBtnClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.baseItemNode.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.baseItemNode.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
        this.minusBtn.removeListener(BtnEventType.OnTouchTap, this._onMinusBtnClick, this);
    }

    private _onTouchStart(event: cc.Event.EventTouch) {
        this._isOnTouch = true;
        this._isLongClick = false;
        let location = event.getLocation();
        this._touchStartLocation = location;
        this.scheduleOnce(() => {
            if (this._isOnTouch) {
                this._isLongClick = true;
                let magical = this.data.magicalInfo;
                let cfg = MagicalLO.get(magical.code);
                if (cfg.type == MagicalType_Magical_Enum.Normal) {
                    let param: IMagicalDetailPanelData = {
                        myMagicalUuid: magical.uuid,
                        notShowOperateBtn: true
                    }
                    UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
                } else {
                    let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid });
                    let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
                    loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
                }
            }
        }, 0.3);
    }

    private _onTouchMove(event: cc.Event.EventTouch) {
        let location = event.getLocation();
        if (cc.Vec2.distance(location, this._touchStartLocation) > 10) {
            this._isOnTouch = false;
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        this.unscheduleAllCallbacks();
        if (!this._isOnTouch) return;

        this._isOnTouch = false;
        if (!this._isLongClick) {
            if (this.data.locked) {
                let cfg = MagicalLO.get(this.data.magicalInfo.code);
                if (!this.data.magicalInfo.isInit) {
                    PopMgr.Ins.show(i18n('不能消耗已培养过的武器'));
                } else if (cfg.color > MagicalModule.Ins.MaxExpMagicalColoe) {
                    PopMgr.Ins.show(i18n`不能消耗${COLOR_CONFIG[cfg.color].name}武器`);
                } else if (this.data.magicalInfo.heroUuid) {
                    PopMgr.Ins.show(i18n`不能消耗已穿戴武器`);
                } else {
                    PopMgr.Ins.show(i18n('不能消耗高于当前品质的武器'));
                }
                return;
            }
            this.data.onChooseNumUpdate(this.data, 1);
        }
    }

    private _onMinusBtnClick(): void {
        this.data.onChooseNumUpdate(this.data, -1);
    }
}