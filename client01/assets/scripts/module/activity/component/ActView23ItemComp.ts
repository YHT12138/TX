import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ROLE_ACTION, RoleSpine } from "../../../extension/game/RoleSpine";

const { ccclass, property } = cc._decorator;

export interface ActView23ItemCompData {
    rankData: any
}

@ccclass
export class ActView23ItemComp extends BaseComponent {
    @property(RoleSpine)
    roleSpine: RoleSpine = undefined

    @property(cc.Label)
    itemnum: cc.Label = undefined

    @property(cc.Label)
    itemName: cc.Label = undefined

    @property(cc.Label)
    itemRank: cc.Label = undefined

    @property(cc.Node)
    RankNode: cc.Node = undefined
    private _data: ActView23ItemCompData = null
    get data() {
        return this._data
    }
    set data(value: ActView23ItemCompData) {
        this._data = value
        if (value.rankData) {
            this.roleSpine.source = "model/ZSXJ_01/ZSXJ_01";
            this.roleSpine.playAction(ROLE_ACTION.PB, false, 0.8);
            this.node.opacity = 255;
            let serverId = '';
            if (value.rankData.playerBaseInfo.serverId) {
                serverId = i18n`[${value.rankData.playerBaseInfo.serverId}服]`;
            }
            this.itemName.string = serverId + value.rankData.playerBaseInfo.name
            this.itemnum.string = i18n`${value.rankData.key}M`;
            this.itemRank.string = i18n`第${value.rankData.rank}名`;
            // this.itemRank.fontSize = 23
        }
        else {
            this.node.opacity = 0
        }
    }

    onEnable() {

    }

    onDisable() {
        this.stopTween()
    }

    moveFast(bool: boolean) {
        if (bool) {
            this.roleSpine.playAction(ROLE_ACTION.PB, false, 1.5);
        } else {
            this.roleSpine.playAction(ROLE_ACTION.PB, false, 0.8);
        }
    }

    /**停止动作 */
    stopTween() {

    }

}