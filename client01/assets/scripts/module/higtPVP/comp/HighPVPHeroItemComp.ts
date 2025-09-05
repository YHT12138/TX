import { BaseItem } from "../../../component/ui/item/BaseItem";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { SBasePet_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;


export interface HighPVPHeroItemCompData {
    nodeScale: number,
    nodePos?: { x: number, y: number };
    nodeInfo: SBasePet_GameDef_S2C,
    //为真隐藏
    isHide?: boolean
}


@ccclass
export class HighPVPHeroItemComp extends cc.Component {

    @property(GameSprite)
    emptyNode: GameSprite = null;

    @property(cc.Node)
    hideNode: cc.Node = null;

    @property(BaseItem)
    baseItemNode: BaseItem = null;


    private _data: HighPVPHeroItemCompData = undefined
    set data(value: any) {
        this._data = value
        if (this._data.nodeInfo && !this._data.isHide) {
            this.baseItemNode.node.active = true
            this.emptyNode.node.active = false
            let data: IEntityData = { type: EEntityType_Common_Enum.EEntityTypeHero, code: this._data.nodeInfo.code, originData: this._data.nodeInfo };
            this.baseItemNode.data = data
            this.hideNode.active = false
        }
        else {
            this.baseItemNode.node.active = false
            this.emptyNode.node.active = true;
            if (this._data.isHide) {
                this.emptyNode.source = 'resources/ui/common/item_frame/common_img_newpinzhikuang_7'
            }
            else {
                this.emptyNode.source = 'resources/ui/common/item_frame/common_img_newpinzhikuang_kong'
            }
            this.hideNode.active = this._data.isHide
        }
        if (this._data.nodePos) {
            this.node.setPosition(this._data.nodePos.x, this._data.nodePos.y)
        }
        this.node.scale = this._data.nodeScale ?? 0.3
    }

    get data() {
        return this._data
    }


}
