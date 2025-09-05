/*
 * @Author: jinkyle.li
 * @Date: 2022-11-01 15:51:07
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:42:33
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";
import { FishingSimpleDetailView, FishingSimpleDetailViewVo } from "../view/FishingSimpleDetailView";

const { ccclass, property } = cc._decorator;

export interface IFishingHandBookFishRenderData {
    chapterCode: number;
    handBookCode: number,
    fishCode: number;
    isUnlock: boolean;
}

@ccclass
export class FishingHandBookFishRenderComponent extends BaseComponent implements IListItem {
    @property(cc.Node)
    base_item_node: cc.Node = undefined;
    @property(GameLabel)
    public label_name: GameLabel = undefined;
    @property(cc.Label)
    public label_unlock_tips: cc.Label = undefined;
    @property(GameButton)
    public itemClick: GameButton = undefined;
    @property(cc.Node)
    private red_point: cc.Node = undefined;

    public index: number;
    private _data: IFishingHandBookFishRenderData;
    private baseItem: BaseItem;

    set data(data: IFishingHandBookFishRenderData) {
        this._data = data
        this.setData(data);
    }

    protected onLoad(): void {
        this.baseItem = this.base_item_node.getComponent(BaseItem);
    }

    protected onEnable(): void {
        if (this.itemClick) {
            this.itemClick.addListener(BtnEventType.OnTouchEnd, this._onItemClick, this)
        }

        FishingModule.Ins.addListener(FishingEventType.FishingHistoryUpdate, this._onFishingHistoryUpdateHandler, this);
        FishingModule.Ins.addListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
    }

    protected onDisable(): void {
        if (this.itemClick) {
            this.itemClick.removeListener(BtnEventType.OnTouchEnd, this._onItemClick, this)
        }

        FishingModule.Ins.removeListener(FishingEventType.FishingHistoryUpdate, this._onFishingHistoryUpdateHandler, this);
        FishingModule.Ins.removeListener(FishingEventType.FishLookOverFishUpdate, this._onFishLookOverFishUpdateHandler, this);
    }

    private _onItemClick() {
        let fishLoader = this.baseItem.loader;
        if (fishLoader && this._data.isUnlock) {

            let data = FishingModule.Ins.fishingHistoryInfoMap.getValue(this._data.fishCode);

            let worldPoint = this.base_item_node.convertToWorldSpaceAR(cc.Vec3.ZERO);
            let vo: FishingSimpleDetailViewVo = {
                fishCode: fishLoader.code,
                posInfo: worldPoint,
                historySize: data.maxSize,
                attr: data.attr,
            }
            UIMgr.Ins.open(FishingSimpleDetailView, UILayerType.View, vo);
            FishingModule.Ins.lookOverFish(this._data.chapterCode, this._data.handBookCode, this._data.fishCode);
        }else{
            MsgUtils.Ins.addMidMsg("尚未解锁")
        }
    }

    public setData(data: IFishingHandBookFishRenderData): void {
        if (!data) return;
        let fishLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeFish, data.fishCode);
        this.label_unlock_tips.node.active = !data.isUnlock
        this.label_unlock_tips.node.color =  cc.color().fromHEX(COLOR_2_FONT_COLOR[fishLoader.color]);
        UIUtils.setGrey(this.base_item_node, !data.isUnlock);
        this.baseItem.loader = fishLoader;
        this.label_name.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[fishLoader.color]);

        if(!data.isUnlock){
            this.label_name.string = "???";
            this.baseItem.touchEnable = false;
            this.baseItem.icon.node.active = false;
            this.itemClick.enabled = false;
        }else{
            this.label_name.string = fishLoader.name;
            this.baseItem.touchEnable = false;
            this.baseItem.icon.node.active = true;
            this.itemClick.enabled = true;
        }
        

        // let unlockLevel = FishLO.get(data.fishCode).lockLevel
        // this.label_unlock_tips.string = `画师${unlockLevel}级\n解锁`
        // this.label_unlock_tips.node.active = unlockLevel > FishingModule.Ins.fishingInfo.fishingLevel


        this.red_point.active = FishingModule.Ins.isChapterUnlock(this._data.chapterCode) && FishingModule.Ins.checkIsNewFishAndNotLookByCode(this._data.chapterCode, this._data.handBookCode, this._data.fishCode);
    }

    /**
 * 鱼历史数据更新
 */
    private _onFishingHistoryUpdateHandler() {
        this.red_point.active = FishingModule.Ins.isChapterUnlock(this._data.chapterCode) && FishingModule.Ins.checkIsNewFishAndNotLookByCode(this._data.chapterCode, this._data.handBookCode, this._data.fishCode);
    }

    /**
     * 查看过的鱼的数据更新
     */
    private _onFishLookOverFishUpdateHandler() {
        this.red_point.active = FishingModule.Ins.isChapterUnlock(this._data.chapterCode) && FishingModule.Ins.checkIsNewFishAndNotLookByCode(this._data.chapterCode, this._data.handBookCode, this._data.fishCode);
    }
}