/*
 * @Author: yg
 * @Date: 2022/10/14
 * @Description: 长按进度提示组件
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

@ccclass
export class LongClickTipsComponent extends BaseComponent {
    @property(GameSprite)
    public tipsImg: GameSprite = undefined;


    private _responseTime: number = 0.5;
    /**
     * @description: 响应长按时长
     */
    public get responseTime(): number {
        return this._responseTime;
    }
    public set responseTime(value: number) {
        this._responseTime = value;
    }

    protected start(): void {
        if (!this.tipsImg) return;

        this.tipsImg.fillRange = 0;
    }

    public touchStart(): void {
        if (!this.tipsImg) return;
        if (this._responseTime > 0) {
            cc.Tween.stopAllByTarget(this.tipsImg);
            cc.tween(this.tipsImg)
                .set({ fillRange: 0 })
                .to(this._responseTime, { fillRange: 1 })
                .set({ fillRange: 0 })
                .start();
        }
    }

    public touchStop(): void {
        if (!this.tipsImg) return;
        cc.Tween.stopAllByTarget(this.tipsImg);
        this.tipsImg.fillRange = 0;
    }
}