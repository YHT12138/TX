/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-09-02 10:52:22
 * @LastEditors: yf
 * @LastEditTime: 2023-01-12 14:08:23
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BTN_COLOR, ITEM_COLOR_2_FRAME, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { ActivityDataItem } from "../base/ActivityDataItem";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView19Component extends BaseComponent {
    @property(GameSprite)
    public img_bg: GameSprite = undefined;
    @property(cc.Label)
    public lb_name: cc.Label = undefined;
    @property(cc.Label)
    public lb_cd: cc.Label = undefined;
    @property(ColorCostBtnComponent)
    public btn_buy: ColorCostBtnComponent = undefined;
    @property(GameSprite)
    public img_frame: GameSprite = undefined;
    @property(GameSprite)
    public img_icon: GameSprite = undefined;
    @property(cc.Label)
    public lb_desc: cc.Label = undefined;
    @property(cc.Label)
    public lb_amount: cc.Label = undefined;


    private _data: ActivityDataItem
    private _dirty = false
    public index = 0
    set data(data: any) {
        this._data = data
        this._dirty = true
        this.updateWhenDataChange()
    }
    get data() {
        return this._data
    }


    protected onEnable(): void {
        this.btn_buy.addListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected onDisable(): void {
        this.btn_buy.removeListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected update(dt: number): void {
        if (this._dirty) {
            this._dirty = false
            this.updateWhenDataChange()
        }
    }

    updateWhenDataChange() {
        this.lb_name.string = i18n(this.data.tip)
        this.lb_cd.string = i18n`${this.data.ext.cd / 60}分钟`

        this.img_icon.source = ResPathUtils.getShuzhiPath(this._data.ext.icon);
        this.img_frame.source = ITEM_COLOR_2_FRAME[this.data.ext.color];
        this.lb_desc.string = i18n(this.data.ext.desc)
        switch (this.data.ext.color) {
            case 2:
                this.lb_name.node.color = ColorUtils.hexToCCColor(0x8eefaf)
                break
            case 3:
                this.lb_name.node.color = ColorUtils.hexToCCColor(0x9cb9fd)
                break
            case 6:
                this.lb_name.node.color = ColorUtils.hexToCCColor(0xff8f58)
                break
            case 7:
                this.lb_name.node.color = ColorUtils.hexToCCColor(0xffe931)
                break

        }

        if (this.data.ext.isBest) {
            this.btn_buy.setData({
                color: BTN_COLOR.YELLOW,
                label: i18n("正在使用"),
            })
            this.btn_buy.cost = undefined
        } else if (this.data.status == REWARD_STATUS.AVAILABLE) {
            this.btn_buy.setData({
                color: BTN_COLOR.GREEN,
                label: i18n("已激活"),
            })
            this.btn_buy.cost = undefined
        } else if (this.data.ext.cost && !this.data.max) {
            this.btn_buy.setData({
                color: BTN_COLOR.YELLOW,
                label: "",
            })
            this.btn_buy.cost = {
                type: this.data.ext.cost[0],
                code: this.data.ext.cost[1],
                num: this.data.ext.cost[2],
            }
        } else {
            this.btn_buy.setData({
                color: BTN_COLOR.GRAY,
                label: i18n("未激活"),
            })
            this.btn_buy.cost = undefined
        }

        if (!this.data.ext.cost && this.data.max && this.data.status != REWARD_STATUS.AVAILABLE) {
            this.lb_amount.string = i18n`累充额度:${this.data.key}/${this.data.max}`
        } else {
            this.lb_amount.string = ``
        }
    }

    private _onBtnTap() {
        if (this.data.btnFunc) {
            this.data.btnFunc(this._data)
        }
    }
}