/*
 * @Author: yg
 * @Date: 2023/09/15
 * @Description: 风物志洗练界面item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IToyBaptizeViewItemData {
    slotId: number;
    attrId: number;
    attrValue: number;
    lock: boolean;
    open: boolean;
    showItemBg: boolean;
    hideOpenTips: boolean;
    onLockBtnClick: (slotId: number) => any;
}

enum LockBtnState {
    Unopen,
    Lock,
    Unlock,
}

@ccclass
export class ToyBaptizeViewItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(cc.Node)
    public attrGp: cc.Node = undefined;
    @property(cc.Label)
    public attrName: cc.Label = undefined;
    @property(cc.Label)
    public attrValue: cc.Label = undefined;
    @property(cc.Label)
    public attrMaxValue: cc.Label = undefined;
    @property(cc.Node)
    public lockGp: cc.Node = undefined;
    @property(cc.Label)
    public unlockTips: cc.Label = undefined;
    @property(GameButton)
    public lockBtn: GameButton = undefined;
    @property(cc.Label)
    public rightTips: cc.Label = undefined;
    @property(GameSprite)
    public lockBtnStateBg: GameSprite = undefined;
    @property(GameSprite)
    public lockBtnStateBgImg: GameSprite = undefined;
    @property(cc.Node)
    public attrEmptyGp: cc.Node = undefined;


    public index: number;
    private _data: IToyBaptizeViewItemData;

    public get data(): IToyBaptizeViewItemData {
        return this._data;
    }

    public set data(data: IToyBaptizeViewItemData) {
        this.setData(data);
    }

    public setData(data: IToyBaptizeViewItemData): void {
        if (!data) return;
        this._data = data;

        this.attrGp.active = false;
        this.lockGp.active = false;
        this.attrEmptyGp.active = false;
        if (data.open) {
            if (data.attrId) {
                this.attrGp.active = true;
                let cfg = HeroArtifactBaptizeLO.get(data.attrId);
                let colorStr = COLOR_2_FONT_COLOR[cfg?.attrQuality] ?? '#ffffff';
                if (cfg.attrQuality == 7) {
                    colorStr = '#f5ff56'
                }
                this.attrName.node.color = cc.color().fromHEX(colorStr);
                this.attrValue.node.color = cc.color().fromHEX(colorStr);
                this.attrMaxValue.node.color = cc.color().fromHEX(colorStr);
                if (cfg) {
                    this.attrName.string = GeneralConfig.getAttrName(cfg.attrType);
                    this.attrValue.string = `+${GeneralConfig.getAttrValueStr(cfg.attrType, data.attrValue)}`;
                    let range: [weight: number, range: [number, number]][] = JSON.parse(cfg.attrRange);
                    let maxAttrValue = 0;
                    range.forEach((info) => {
                        if (info[1][1] > maxAttrValue) maxAttrValue = info[1][1];
                    })
                    this.attrMaxValue.string = `（${GeneralConfig.getAttrValueStr(cfg.attrType, maxAttrValue)}）`;
                } else {
                    this.attrName.string = `error:${data.attrId}`;
                    this.attrValue.string = '';
                    this.attrMaxValue.string = '';
                }
            } else {
                this.attrEmptyGp.active = true;
            }
            this._setLockBtnState(data.lock ? LockBtnState.Lock : LockBtnState.Unlock)
        } else {
            this.lockGp.active = true;

            this._setLockBtnState(LockBtnState.Unopen);
        }
    }

    private _setLockBtnState(state: LockBtnState): void {
        if (state == LockBtnState.Unopen) {
            this.lockBtnStateBg.node.x = -36;
            this.lockBtnStateBg.node.scale = 1.45;
            this.lockBtnStateBg.node.scaleY = 1.38;
            this.lockBtnStateBg.source = 'resources/ui/common/btn/common_btn_xdik2';
            this.lockBtnStateBgImg.source = 'toyMain/ui/wjxl_img_wenhao';
            this.rightTips.string = i18n('未开启');
            let limit: number[][] = JSON.parse(ConstLO.get('HeroArtifactBaptizeUnlockCount')?.constValue) || [];
            let data = this.data;
            if (data.hideOpenTips) {
                this.unlockTips.string = i18n`???`;
            } else {
                let slotId = data.slotId;
                limit?.forEach((value) => {
                    if (slotId == value[0]) this.unlockTips.string = i18n`${value[1]}星解锁`;
                })
            }
        } else if (state == LockBtnState.Unlock) {
            this.lockBtnStateBg.node.x = -36;
            this.lockBtnStateBg.node.scale = 1.45;
            this.lockBtnStateBg.node.scaleY = 1.38;
            this.lockBtnStateBg.source = 'resources/ui/common/btn/common_btn_xdik';
            this.lockBtnStateBgImg.source = 'toyMain/ui/wjxl_img_suo2';
            this.rightTips.string = i18n('锁定');
        } else {
            this.lockBtnStateBg.node.x = 36;
            this.lockBtnStateBg.node.scale = 1.45;
            this.lockBtnStateBg.node.scaleY = 1.38;
            this.lockBtnStateBg.source = 'resources/ui/common/btn/common_btn_xdik';
            this.lockBtnStateBgImg.source = 'toyMain/ui/wjxl_img_suo1';
            this.rightTips.string = i18n('锁定');
        }
    }

    public onEnable(): void {
        this.lockBtn.addListener(BtnEventType.OnTouchTap, this._onLockBtnClick, this);
    }

    public onDisable(): void {
        this.lockBtn.removeListener(BtnEventType.OnTouchTap, this._onLockBtnClick, this);
    }

    private _onLockBtnClick(): void {
        let data = this.data;
        if (data?.slotId && data.onLockBtnClick) {
            data.onLockBtnClick(data.slotId);
        }
    }
}