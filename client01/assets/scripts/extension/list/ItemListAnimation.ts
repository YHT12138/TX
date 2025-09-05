import { Listener } from "../eventListener/Listener";
import { ViewAnimation } from "../view/animations/ViewAnimation";
import { BaseItemRender } from "./BaseItemRender";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-01-30 11:31:46
 * @LastEditors: yf
 * @LastEditTime: 2023-02-03 16:33:33
 */

export enum ItemListAnimationEvents {
    PlayStart,
    PlayEnd,

}


export class ItemListAnimation extends Listener<ItemListAnimationEvents, ItemListAnimation>{

    /**
     * @description: 每一个之间动画播放间隔(单位秒)
     */
    public animationInterval: number = 0.1;
    /**
     * @description: 一次播放多少个,不得大于每帧创建数量
     */
    public oncePlayCount: number = 1;

    private _hasPlayAnimation = false
    /**
    * @description: 是否播完
    */
    get hasPlayAnimation() {
        return this._hasPlayAnimation
    }
    set hasPlayAnimation(value: boolean) {
        this._hasPlayAnimation = value
        if (!this._hasPlayAnimation) {
            this._hasPlayCount = 0
        }
    }


    public needPlayCount = 0
    private _hasPlayCount = 0
    private _animationDelayTimes: { openDelay: number; closeDelay: number }[] = [];

    public startAnimation(item: BaseItemRender<any>, index: number) {
        if (!item || !item.root) return

        let delay = Math.floor(index / this.oncePlayCount) * this.animationInterval
        let root = item.root

        let components = root.getComponents(ViewAnimation);
        if (components.length <= 0) {
            return;
        }
        if (this.hasPlayAnimation) {
            components.forEach((e) => {
                e.enabled && (e.enabled = false);
            });
            return;
        } else {
            components.forEach((e) => {
                !e.enabled && (e.enabled = true);
            });
        }

        components.forEach((component, componentIndex) => {
            component.setArgs();
            component.isAutoStart = false;

            if (this._animationDelayTimes[componentIndex] == undefined) {
                this._animationDelayTimes[componentIndex] = { openDelay: component.openDelay, closeDelay: component.closeDelay };
            }
            component.openDelay = this._animationDelayTimes[componentIndex].openDelay + delay;
            component.closeDelay = this._animationDelayTimes[componentIndex].closeDelay + delay;

            if (componentIndex == 0) {
                component.doOpen(this._onAnimationDone.bind(this, index));
            } else {
                component.doOpen(undefined);
            }
        });
        this.dispatchEvent(ItemListAnimationEvents.PlayStart, index)
    }


    private _onAnimationDone(index: number) {
        this._hasPlayCount++
        if (this._hasPlayCount >= this.needPlayCount) {
            this._hasPlayAnimation = true
        }
        this.dispatchEvent(ItemListAnimationEvents.PlayEnd, index)
    }


    public doneItemAnimation(item: BaseItemRender<any>, index: number) {
        if (item.root && !this._hasPlayAnimation) {
            let components = item.root.getComponents(ViewAnimation);
            components.forEach((c) => {
                c.doneOpenImmediately(this._onAnimationDone.bind(this, index));
            });
        }
    }

}