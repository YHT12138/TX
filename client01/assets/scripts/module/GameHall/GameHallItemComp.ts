import { IListItem } from "../../component/ui/list/ListView";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameSprite } from "../../extension/game/GameSprite";
import { NoticeMgr } from "../notice/NoticeMgr";
import { GameHallEntranceConfigData } from "./GameHallEntranceConfig";

const { ccclass, property } = cc._decorator;


export interface GameHallItemCompData extends GameHallEntranceConfigData {

    /**排序滑动 */
    index?: number
}


@ccclass
export class GameHallItemComp extends BaseComponent implements IListItem {

    public index: number;

    @property(GameSprite)
    bg: GameSprite = undefined

    @property(cc.Node)
    redParten: cc.Node = undefined


    private _data: GameHallItemCompData = null
    get data() {
        return this._data
    }
    set data(value: GameHallItemCompData) {
        if (this._data?.noticeType) {
            NoticeMgr.Ins.removeNoticeListener(this._data.noticeType)
        }

        this._data = value
        this.bg.source = value.bg
        if (this._data?.noticeType) {
            NoticeMgr.Ins.addNoticeListener(this._data.noticeType, this.redParten)
        }


    }


    protected onDisable(): void {
        if (this._data?.noticeType) {
            NoticeMgr.Ins.removeNoticeListener(this._data.noticeType)
        }
    }

    protected onEnable(): void {

    }


}