import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { GameSpine } from "../../../extension/game/GameSpine";
import { IEntityData } from "../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;


export interface GameClub4399GuildCompData {
    isShowGetNode: boolean,
    isShowSpine: boolean,
    itemInfo: IEntityData,
    btnFun(info: GameClub4399GuildCompData): Function
}

@ccclass
export class GameClub4399GuildComp extends cc.Component implements IListItem {

    @property(BaseItem)
    itemNode: BaseItem = null;

    @property(cc.Node)
    getNode: cc.Node = null;


    @property(GameSpine)
    spineNode: GameSpine = null;

    index: number;

    private _data: GameClub4399GuildCompData = undefined

    get data(): GameClub4399GuildCompData {
        return this._data
    }

    set data(val: GameClub4399GuildCompData) {
        this._data = val
        this.getNode.active = this._data.isShowGetNode
        this.spineNode.node.active = this._data.isShowSpine
        this.itemNode.data = this._data.itemInfo
        this.itemNode.touchEnable = false


    }

    private _btnFun() {

        if (!this._data.isShowSpine) {

            if (this.itemNode.loader) {
                let worldPos = this.itemNode.node.parent.convertToWorldSpaceAR(this.itemNode.node.position);
                this.itemNode.loader.showDetails(this.itemNode.actionType, new cc.Vec4(worldPos.x, worldPos.y, this.node.width, this.node.height));
            }
            return
        }


        if (this._data.btnFun) {
            this._data.btnFun(this._data)
        }
    }


    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._btnFun, this)
    }


    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._btnFun, this)

    }


}
