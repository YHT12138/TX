/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-09 17:31:41
 * @LastEditors: yf
 * @LastEditTime: 2023-01-10 16:07:15
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";


@RefClass
export class ActView350RewardView extends ActivityBasePanel {
    private _spine: GameSpine;
    private _btn_open: GameButton;
    private _img_lock: GameSprite;

    private id = 0
    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/newYear/ActView350RewardView'
    }

    init(root: cc.Node) {
        super.init(root)
        this._spine = this.ResBase.getComponent("spine", GameSpine);
        this._btn_open = this.ResBase.getComponent("btn_open", GameButton);
        this._img_lock = this.ResBase.getComponent("img_lock", GameSprite);
    }


    public initRunData(args?: any): void {
        this._img_lock.node.active = true
        this._spine.node.active = false
    }

    public updateView(params?: any): void {
        super.updateView(params)
        if (params && params.id) {
            this.id = params.id
        }
    }


    public addEvents() {
        super.addEvents()
        this._btn_open.addListener(BtnEventType.OnTouchTap, this._onBtnOpenTap, this)
        this._spine.setCompleteListener(this._onPlayDone.bind(this))
    }


    public removeEvents() {
        super.removeEvents()
        this._btn_open.removeListener(BtnEventType.OnTouchTap, this._onBtnOpenTap, this)
        this._spine.setCompleteListener(null)
    }

    private _onPlayDone() {
        ActivityModule.Ins.getCommonReward({
            code: this.code,
            jsonArgs: JSON.stringify({ code: this.id })
        });
    }

    private _onBtnOpenTap() {
        this._spine.node.active = true
        this._img_lock.node.active = false
        this._spine.play("ui_chunjie_kaihongbao", false, true)
    }


}