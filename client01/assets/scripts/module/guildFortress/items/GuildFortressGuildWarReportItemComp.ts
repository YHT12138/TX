import { IListItem } from "../../../component/ui/list/ListView";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressPlayerItem } from "./GuildFortressPlayerItem";


const { ccclass, property } = cc._decorator;

export interface GuildFortressGuildWarReportItemCompData {
    playerId: number,
    killNum: number,
    attactNum: number,
    playerNama: string,
    btnFun?(data: GuildFortressGuildWarReportItemCompData): void,
    isCloseBtn?: boolean,
    gameId: number,
}

@ccclass
export class GuildFortressGuildWarReportItemComp extends cc.Component implements IListItem {
    index: number;
    @property(GameLabel)
    name_1: GameLabel = null;
    @property(GameLabel)
    killLb: GameLabel = null;
    @property(GameLabel)
    attackLb: GameLabel = null;
    @property(CommonButtonComponent)
    btn_check: CommonButtonComponent = null;
    @property(cc.Node)
    playerInfoNode: cc.Node = null;


    private _data: GuildFortressGuildWarReportItemCompData = undefined

    get data() {
        return this._data
    }


    set data(value: GuildFortressGuildWarReportItemCompData) {
        this._data = value;
        this.name_1.string = this._data.playerNama
        let comp = this.playerInfoNode.getComponent(GuildFortressPlayerItem)
        comp.blockTouch = true;
        comp.data = { playerId: this._data.playerId }
        this.killLb.string = `击杀次数:${this._data.killNum}`
        this.attackLb.string = `攻城次数:${this._data.attactNum}`
        this.btn_check.node.active = !this._data.isCloseBtn
    }


    protected onEnable(): void {
        this.btn_check.addListener(BtnEventType.OnTouchEnd, this._click, this)
    }
    protected onDisable(): void {
        this.btn_check.removeListener(BtnEventType.OnTouchEnd, this._click, this)

    }


    private _click() {
        if (this._data.btnFun) {
            this._data.btnFun(this._data)
        }
    }
}
