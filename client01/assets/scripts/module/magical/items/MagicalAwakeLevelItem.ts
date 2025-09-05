import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MagicalModule } from "../MagicalModule";


const { ccclass, property } = cc._decorator;



/**武器角标 */
@ccclass
export class MagicalAwakeLevelItem extends BaseComponent {

    @property(GameLabel)
    level: GameLabel = null;

    @property(GameSprite)
    icon: GameSprite = null;


    public setData(awakeLevel: number) {
        if (awakeLevel && awakeLevel > 0) {
            this.level.string = awakeLevel.toString();
            let icon = MagicalModule.Ins.getMagicaAwakeLevelIcon(awakeLevel);
            this.icon.source = ResPathUtils.getShuzhiPath(icon);
            this.node.active = false;
        }
        else {
            this.node.active = false;
        }
    }


}
