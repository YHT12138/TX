import { SummonerTitleLO } from "../../../config/SummonerTitleLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";


const { ccclass, property } = cc._decorator;

@ccclass
export class TittleItemComp extends cc.Component {

    @property(GameSpine)
    spine: GameSpine = null;


    @property(GameSprite)
    icon: GameSprite = null;





    public setCode(code: number) {
        let config = SummonerTitleLO.get(code)
        this.setConfig(config)
    }


    public setConfig(config: SummonerTitleLO) {
        if (config) {

            let spineSource = config.spienSource
            let spineAniName = config.titleSpine

            if (spineSource) {
                this.spine.node.active = true;
                this.icon.node.active = false
                this.spine.source = `summoner/ui/titleSpine/${spineSource}/${spineSource}`;
                this.spine.play(spineAniName, true, true)
            }
            else {
                this.spine.node.active = false;
                this.icon.node.active = true
                this.icon.source = ResPathUtils.getShuzhiPath(config.titleIcon);
            }
        }
    }

}
