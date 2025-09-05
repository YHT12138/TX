/*
 * @Author: jinkyle.li
 * @Date: 2022-11-01 15:51:07
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-10 17:29:36
 */

import { FishEquipLO } from "../../../config/FishEquipLO";
import { COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { FishingModule } from "../FishingModule";

const { ccclass, property } = cc._decorator;

@ccclass
export class FishingEquipComponent extends BaseComponent {

    @property(cc.Integer)
    code: number = 0;

    @property(GameSprite)
    equipBg: GameSprite = undefined;
    @property(GameSprite)
    equipIcon: GameSprite = undefined;
    @property(cc.Label)
    equipLevel: cc.Label = undefined;
    @property(cc.Label)
    equipName: cc.Label = undefined;

    public set data(code: number) {
        this.code = code
        this.refresh()
    }

    public refresh() {
        let cfg = FishEquipLO.get(this.code)
        let equipInfo = FishingModule.Ins.getFishEquipInfoByType(cfg.type);
        if (equipInfo) {
            let equipLevelCfg = FishingModule.Ins.fishEquipUpgradeMap.getValue(equipInfo.code).getValue(equipInfo.levelId);
            this.equipBg.source = ITEM_COLOR_2_FRAME[equipLevelCfg.color] ?? '';
            if (this.equipLevel) {
                this.equipLevel.string = equipLevelCfg.name;
            }
            this.equipIcon.source = ResPathUtils.getShuzhiPath(cfg.icon);
            if (this.equipName) {
                this.equipName.string = cfg.name;
                this.equipName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[equipLevelCfg.color] ?? "#ffffff");
            }
        }
    }
}
