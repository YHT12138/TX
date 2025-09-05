import { GameButton } from "../../../extension/game/GameButton";
import { HighPVPBattleListItemComp, HighPVPBattleListItemCompData } from "./HighPVPBattleListItemComp";


const { ccclass, property } = cc._decorator;

@ccclass
export class HighPVPBattleRecordItemComp extends cc.Component {

    @property(cc.Node)
    itemNode: cc.Node = null;


    set data(value: HighPVPBattleListItemCompData) {
        this.itemNode.getComponent(HighPVPBattleListItemComp).data = value
        let comp = this.node.getComponent(GameButton)
        if (comp) comp.enabled = false
    }


}
