import { BaseComponent } from "../../../extension/components/BaseComponent";
import { NNoticeLO } from "../../../config/NNoticeLO";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EncodeUtils } from "../../../core/utils/EncodeUtils";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-02 11:01:23
 * @LastEditors: yf
 * @LastEditTime: 2023-07-11 14:02:33
 */
const { ccclass, property } = cc._decorator


export type AnnouncementPanelItemData = {
    index: number,
    titleStr: string,
    bgSrc: string,
    descStr: string,
}

@ccclass
export class AnnouncementPanelItem extends BaseComponent {

    @property(cc.Node)
    public gp_title: cc.Node = undefined;
    @property(GameLabel)
    public lb_index: GameLabel = undefined;
    @property(GameLabel)
    public lb_title: GameLabel = undefined;
    @property(GameSprite)
    public img_title: GameSprite = undefined;
    @property(GameRichText)
    public lb_content: GameRichText = undefined;

    public index = 0
    private _data: AnnouncementPanelItemData

    get data() {
        return this._data
    }
    set data(v) {
        this._data = v
        this.dataChange()
    }


    dataChange() {
        if (!this._data) return

        this.lb_index.string = (this.data.index + 1) + ""
        this.lb_title.string = this.data.titleStr
        this.img_title.source = this.data.bgSrc
        this.lb_content.string = EncodeUtils.decodePhpDatabaseEncode(EncodeUtils.decodeWebStr(this._data.descStr)) + "\n";

    }

    onEnable() { }
    onDisable() { }
}