/*
 * @Author: yg
 * @Date: 2022/05/06
 * @Description: 英雄品质item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { HERO_QUALITY_CONFIG } from "../../../core/constant/ClientEnum";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

@ccclass
export class HeroColorItem extends BaseComponent {
    @property(GameSprite)
    public colorIcon: GameSprite = undefined;


    public index: number;
    private _quality: number;

    public get quality() {
        return this._quality;
    }

    public set quality(quality: number) {
        if (this._quality != quality) {
            let config = HERO_QUALITY_CONFIG[quality];
            if (config) {
                this.colorIcon.source = config.icon;
            }
        }
    }
}