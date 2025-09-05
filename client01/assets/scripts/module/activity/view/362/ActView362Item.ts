/*
 * @Author: yg
 * @Date: 2023/04/17
 * @Description: 砸地鼠活动item
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export enum Act362RatType {
    Normal,
    Queen,
    King,
}

export interface IActView362ItemData {
    showBg: boolean;
    showRat: boolean;
    ratType: Act362RatType;
    index: number;
    curAttackNum?: number;
    maxAttackNum?: number;
    onClick: (index: number) => any;
    code:number;
}

const RatEffectConfig: { [code:number]:{[type: number]: { effect: string, upAnim: string, normalAnim: string, downAnim: string, hitAnim: string, scale: number } }} = {
    [362]: {
        [Act362RatType.Normal]: {
            effect: 'activity/ui/362/spine/DS_01/DS_01',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 0.49,
        },

        [Act362RatType.Queen]: {
            effect: 'activity/ui/362/spine/DS_03/DS_03',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 1,
        },
        [Act362RatType.King]: {
            effect: 'activity/ui/362/spine/DS_02/DS_02',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 1,
        }
    },
    [2362]: {
        [Act362RatType.Normal]: {
            effect: 'activity/ui/362/spine/QE_01/QE_01',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 1,
        },

        [Act362RatType.Queen]: {
            effect: 'activity/ui/362/spine/QE_02/QE_02',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 0.9,
        },
        [Act362RatType.King]: {
            effect: 'activity/ui/362/spine/QE_03/QE_03',
            upAnim: 'chuxian',
            normalAnim: 'daiji',
            downAnim: 'xiaoshi',
            hitAnim: 'shouji',
            scale: 0.9,
        }

    }
}

@ccclass
export class ActView362Item extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSpine)
    public ratSpine: GameSpine = undefined;
    @property(cc.Node)
    public touchNode: cc.Node = undefined;
    @property(cc.Label)
    public hpTxt?: cc.Label = undefined;


    public index: number;
    private _data: IActView362ItemData;

    public get data(): IActView362ItemData {
        return this._data;
    }

    public set data(data: IActView362ItemData) {
        this.setData(data);
    }

    public setData(data: IActView362ItemData): void {
        if (!data) return;
        this._data = data;

        this.doNormalAnim();
        this.itemBg.node.active = data.showBg;
        this.ratSpine.node.active = data.showRat;
        let config = RatEffectConfig[data.code][data.ratType];
        this.ratSpine.source = config.effect;
        this.ratSpine.node.scale = config.scale;

        if (this.hpTxt) {
            let maxAttackNum = data.maxAttackNum;
            if (maxAttackNum) {
                this.hpTxt.node.parent.active = true;
                this.hpTxt.string = `${maxAttackNum - (data.curAttackNum ?? 0)}/${maxAttackNum}`;
            } else {
                this.hpTxt.node.parent.active = false;
            }
        }
    }

    public onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let data = this.data;
        data?.onClick?.(data.index);
    }

    public doNormalAnim(): void {
        let config = RatEffectConfig[this.data?.code][this.data?.ratType];
        if (!config) return;

        this.ratSpine.node.active = true;
        this.ratSpine.play(config.normalAnim, true, false);
        this.ratSpine.timeScale = 1;
    }

    public doUpAnim(timeScale = 1): void {
        let config = RatEffectConfig[this.data?.code][this.data?.ratType];
        if (!config) return;

        this.ratSpine.node.active = true;
        this.ratSpine.play(config.upAnim, false, true);
        this.ratSpine.timeScale = timeScale;
    }

    public doHitAnim(timeScale = 1): void {
        let config = RatEffectConfig[this.data?.code][this.data?.ratType];
        if (!config) return;

        this.ratSpine.node.active = true;
        this.ratSpine.play(config.hitAnim, false, true);
        this.ratSpine.timeScale = timeScale;
    }

    public doDownAnim(timeScale = 1): void {
        let config = RatEffectConfig[this.data?.code][this.data?.ratType];
        if (!config) return;

        this.ratSpine.node.active = true;
        this.ratSpine.play(config.downAnim, false, true);
        this.ratSpine.timeScale = timeScale;
    }
}