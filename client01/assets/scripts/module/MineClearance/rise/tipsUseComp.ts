
/**
 * 地图界面顶部道具提示comp
 */
import { GameSprite } from "../../../extension/game/GameSprite";
import { AbyssMazeGridType_AbyssMaze_Enum } from "../../../proxy/proto/AbyssMazeProto";
const { ccclass, property } = cc._decorator;



export interface TipsUseCompData {
    type: AbyssMazeGridType_AbyssMaze_Enum,
    numDesc: string,
}

@ccclass
export class TipsUseComp extends cc.Component {

    @property(GameSprite)
    icon: GameSprite = undefined

    @property(cc.Label)
    lb_use: cc.Label = undefined

    private _data: TipsUseCompData = undefined
    get data() {
        return this._data
    }
    set data(data: TipsUseCompData) {
        this._data = data
        if (data.type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
            this.icon.source = 'MineClearance/ui/auto/common_icon_boss'
        }
        else if (data.type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest) {
            this.icon.source = 'MineClearance/ui/auto/common_icon_bx'
        }
        else if (data.type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
            this.icon.source = 'MineClearance/ui/auto/common_icon_zd'
        }
        this.lb_use.string = data.numDesc
        this.icon.scale = 0.5
    }
}