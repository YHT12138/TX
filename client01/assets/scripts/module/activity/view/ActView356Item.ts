/*
 * @Author: yg
 * @Date: 2023/02/21
 * @Description: 狗神送花活动item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { Act356DefaultCode } from "./ActView356";

const { ccclass, property } = cc._decorator;

type ItemConfigType = {
    showLine: boolean;
    showItemLightDecorate: boolean;
    NormalItemBgDark: string,
    NoramlItemBgLight: string,
    DogItemBg: string,
    DogItemSpine: string,
    DogItemSpineAnim: string,
    RewardItemBg: string,
    spineScale?: number,
    qualityLevel?: number,
    //翻开后的图标
    uiShuiZhu: string
    //翻开后的图标y坐标（默认0）
    uiShuiZhuY?: number
    lineSource: string

    bg2?: string

    //暗状态也有图标
    darkIcon?: string
}

const ItemConfig: { [code: number]: ItemConfigType } = {
    [356]: {
        showLine: false,
        showItemLightDecorate: false,
        NormalItemBgDark: 'activity/ui/356/auto/nsj_im_gezi1',
        NoramlItemBgLight: 'activity/ui/356/auto/nsj_im_gezi2',
        DogItemBg: 'activity/ui/356/auto/nsj_im_gezi3',
        DogItemSpine: 'activity/ui/356/spine/common_tou/common_tou',
        DogItemSpineAnim: 'daiji',
        RewardItemBg: 'activity/ui/356/auto/nsj_im_gezi4',
        uiShuiZhu: 'activity/ui/356/auto/520_img_zhu',
        lineSource: 'activity/ui/356/auto/520_img_lj'

    },
    [1356]: {
        showLine: true,
        showItemLightDecorate: true,
        NormalItemBgDark: 'activity/ui/356/auto/520_img_dik4',
        NoramlItemBgLight: 'activity/ui/356/auto/520_img_dik1',
        DogItemBg: 'activity/ui/356/auto/520_img_dik2',
        DogItemSpine: 'activity/ui/356/spine/ui_zhdx/ui_zhdx',
        DogItemSpineAnim: 'ui_zhdx',
        RewardItemBg: 'activity/ui/356/auto/520_img_dik3',
        uiShuiZhu: 'activity/ui/356/auto/520_img_zhu',
        lineSource: 'activity/ui/356/auto/520_img_lj'

    },

    [3356]: {
        showLine: false,
        showItemLightDecorate: true,
        NormalItemBgDark: 'activity/ui/356/auto/sdhd_img_xuekeng',
        NoramlItemBgLight: 'activity/ui/356/auto/sdhd_img_xuekeng',

        DogItemBg: 'activity/ui/356/auto/sdhd_img_xuekeng',
        DogItemSpine: 'activity/ui/356/spine/ui_xr_hctt/ui_xr_hctt',
        DogItemSpineAnim: 'ui_daiji',
        RewardItemBg: 'activity/ui/356/auto/sdhd_img_xuekeng',
        uiShuiZhu: 'activity/ui/356/auto/sdhd_img_xueren1',
        lineSource: 'activity/ui/356/auto/520_img_lj',
        bg2: 'activity/ui/356/auto/sdhd_img_xuekuai',
        darkIcon: 'activity/ui/356/auto/sdhd_img_xueren2',
        uiShuiZhuY: 10
    },

    [2356]: {
        showLine: true,
        showItemLightDecorate: true,
        NormalItemBgDark: 'activity/ui/356/auto/stpd_img_dik3',
        NoramlItemBgLight: 'activity/ui/356/auto/stpd_img_dik5',
        DogItemBg: 'activity/ui/356/auto/stpd_img_dik2',
        DogItemSpine: 'model/ZZ_skin_02/ZZ_skin_02',
        DogItemSpineAnim: 'daiji',
        RewardItemBg: 'activity/ui/356/auto/stpd_img_dik1',
        spineScale: 0.2,
        qualityLevel: MODEL_QUALITY.LOW,
        uiShuiZhu: 'activity/ui/356/auto/stpd_img_shuizhu',
        lineSource: 'activity/ui/356/auto/stpd_img_lj'

    },
}

export interface IActView356ItemData {
    type: Act365ItemType;
    state: Act365ItemNormalState | Act365ItemDogState | Act365ItemRewardState;
    line: number;
    actCode: number;
    itemSpineOffsetY: number;

    reward?: number[];
}

export enum Act365ItemType {
    /**正常 */
    Normal,
    /**狗头 */
    Dog,
    /**奖励 */
    Reward,
}

export enum Act365ItemNormalState {
    /**暗 */
    Dark,
    /**亮 */
    Light,
}

export enum Act365ItemDogState {
    /**显示狗头 */
    Dog,
    /**空 */
    Empty,
}

export enum Act365ItemRewardState {
    /**显示奖励 */
    Reward,
    /**已领取奖励 */
    Received,
}

let FlagOfset = 0;
export const ACT_356_BOTTOM = 1 << FlagOfset++;
export const ACT_356_RIGHT = 1 << FlagOfset++;
export const ACT_356_LEFT_BOTTOM = 1 << FlagOfset++;
export const ACT_356_RIGHT_BOTTOM = 1 << FlagOfset++;

@ccclass
export class ActView356Item extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;

    @property(GameSprite)
    public itemBg2: GameSprite = undefined;

    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(GameSpine)
    public itemSpine: GameSpine = undefined;
    @property(cc.Label)
    public itemRewardNum: cc.Label = undefined;
    @property(cc.Label)
    public itemRewardReceivedTips: cc.Label = undefined;
    @property(cc.Node)
    public lineGp: cc.Node = undefined;
    @property(GameSprite)
    public itemBottomLine: GameSprite = undefined;
    @property(GameSprite)
    public itemRightLine: GameSprite = undefined;
    @property(GameSprite)
    public itemLeftBottomLine: GameSprite = undefined;
    @property(GameSprite)
    public itemRightBottomLine: GameSprite = undefined;
    @property(GameSprite)
    public itemLightDecorate: GameSprite = undefined;

    private _itemConfig: ItemConfigType;

    public index: number;
    private _data: IActView356ItemData;

    public get data(): IActView356ItemData {
        return this._data;
    }

    public set data(data: IActView356ItemData) {
        this.setData(data);
    }

    public setData(data: IActView356ItemData): void {
        if (!data) return;
        this._data = data;
        this._itemConfig = ItemConfig[data.actCode] ?? ItemConfig[Act356DefaultCode];

        this.itemIcon.node.active = false;
        this.itemSpine.node.active = false;
        this.itemRewardNum.node.active = false;
        this.itemRewardReceivedTips.node.active = false;
        this.itemLightDecorate.node.active = false;
        this.itemBg2.node.active = false;
        UIUtils.setGrey(this.itemBg.node, false);
        switch (data.type) {
            case Act365ItemType.Normal:
                this._updateNormal(data.state as Act365ItemNormalState);
                break;
            case Act365ItemType.Dog:
                this._updateDog(data.state as Act365ItemDogState);
                break;
            case Act365ItemType.Reward:
                this._updateReward(data.state as Act365ItemRewardState);
                break;
        }
        this._updateLine(data.line);
    }

    private _updateNormal(state: Act365ItemNormalState): void {
        this.itemLightDecorate.node.active = this._itemConfig.showItemLightDecorate && state == Act365ItemNormalState.Light;
        this.itemLightDecorate.source = this._itemConfig.uiShuiZhu;
        if (this._itemConfig?.bg2) {
            this.itemBg2.source = this._itemConfig.bg2;
            this.itemBg2.node.active = true;
        }

        if (state == Act365ItemNormalState.Dark) {
            this.itemBg.source = this._itemConfig.NormalItemBgDark;
            if (this._itemConfig?.darkIcon) {
                this.itemLightDecorate.source = this._itemConfig?.darkIcon;
                this.itemLightDecorate.node.active = true;
            }
        }
        else {
            this.itemBg.source = this._itemConfig.NoramlItemBgLight;
        }

        if (this._itemConfig?.uiShuiZhuY) {
            this.itemLightDecorate.node.y = this._itemConfig?.uiShuiZhuY;
        }
        else {
            this.itemLightDecorate.node.y = 0;
        }

    }

    private _updateDog(state: Act365ItemDogState): void {
        this.itemBg.source = this._itemConfig.DogItemBg;
        if (state == Act365ItemDogState.Dog) {
            this.itemSpine.node.active = true;
            this.itemSpine.node.scale = this._itemConfig.spineScale ?? 1;
            this.itemSpine.qualityLevel = this._itemConfig.qualityLevel ?? MODEL_QUALITY.NORMAL
            this.itemSpine.node.y = this.data.itemSpineOffsetY;
            this.itemSpine.source = this._itemConfig.DogItemSpine;
            this.itemSpine.play(this._itemConfig.DogItemSpineAnim, true, false);
        }
    }

    private _updateReward(state: Act365ItemRewardState): void {
        this.itemBg.source = this._itemConfig.RewardItemBg;
        if (state == Act365ItemRewardState.Received) {
            this.itemRewardReceivedTips.node.active = true;
            this.itemSpine.node.active = true;
            this.itemSpine.node.scale = this._itemConfig.spineScale ?? 1;
            this.itemSpine.qualityLevel = this._itemConfig.qualityLevel ?? MODEL_QUALITY.NORMAL
            this.itemSpine.node.y = this.data.itemSpineOffsetY;
            this.itemSpine.source = this._itemConfig.DogItemSpine;
            this.itemSpine.play(this._itemConfig.DogItemSpineAnim, true, false);
            UIUtils.setGrey(this.itemBg.node, true);
        } else {
            let reward = this.data.reward;
            if (!reward) return;
            this.itemIcon.node.active = true;
            this.itemRewardNum.node.active = true;
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
            this.itemIcon.source = loader.icon;
            this.itemRewardNum.string = `x${reward[2]}`;
        }
    }

    private _updateLine(state: number): void {
        if (this._itemConfig.showLine) {
            this.lineGp.active = true;
            this.itemBottomLine.node.active = !!(state & ACT_356_BOTTOM);
            this.itemRightLine.node.active = !!(state & ACT_356_RIGHT);
            this.itemLeftBottomLine.node.active = !!(state & ACT_356_LEFT_BOTTOM);
            this.itemRightBottomLine.node.active = !!(state & ACT_356_RIGHT_BOTTOM);

            this.itemBottomLine.source = this._itemConfig.lineSource
            this.itemRightLine.source = this._itemConfig.lineSource
            this.itemLeftBottomLine.source = this._itemConfig.lineSource
            this.itemRightBottomLine.source = this._itemConfig.lineSource



        } else {
            this.lineGp.active = false;
        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        if (this.data.type == Act365ItemType.Reward) {
            let reward = this.data.reward;
            if (!reward) return;
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
            let worldPos = this.node.parent.convertToWorldSpaceAR(this.node.position);
            loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
        }
    }
}