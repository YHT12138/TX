/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2023-01-03 17:53:33
 */

import { FishLO } from "../../../config/FishLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { FishModelComponent } from "./FishModelComponent";

const { ccclass, property } = cc._decorator;


@ccclass
export class FishDebugItemComponent extends BaseComponent {
    @property(FishModelComponent)
    public model: FishModelComponent = undefined;
    @property(GameSprite)
    public image_icon: GameSprite = undefined;
    @property(cc.Label)
    public label_name: cc.Label = undefined;

    public index: number;

    set data(fishCode: number) {
        let fishCfg = FishLO.get(fishCode)
        if (this.label_name) {
            this.label_name.string = fishCfg.name
        }
        if (this.image_icon) {
            this.image_icon.source = ResPathUtils.getShuzhiPath(fishCfg.icon)
        }
        if (this.model) {
            this.model.data = fishCfg.code
        }
    }
}