import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem } from "../../component/ui/list/ListView";
import { GameSprite } from "../../extension/game/GameSprite";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { HandBook_Type } from "./selector/IHandBoolSelector";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { UIUtils } from "../../core/utils/UIUtils";

const { ccclass, property } = cc._decorator;


export interface HandBookMainTypeBtnCompData {
    icon: string;
    iconChoose: string,
    bg: string;
    bg_choose: string;
    text: string;
    handBookType: HandBook_Type,
    /**是否选中 */
    isChooseType?: boolean,
    noticeType: number
}


@ccclass
export class HandBookMainTypeBtnComp extends BaseComponent implements IListItem {


    @property(GameSprite)
    icon: GameSprite = null;

    @property(GameSprite)
    iconBg: GameSprite = null;



    @property(cc.Label)
    text: cc.Label = null;

    @property(cc.Node)
    noticeParent: cc.Node = undefined;


    public index: number = undefined

    private _data: HandBookMainTypeBtnCompData
    set data(data: HandBookMainTypeBtnCompData) {
        this._data = data;
        this.updateItem()
        if (this._data.noticeType) {
            NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
            NoticeMgr.Ins.addNoticeListener(this._data.noticeType, this.noticeParent, { x: 15, y: 20 })
        }
    }
    get data() {
        return this._data;
    }

    updateItem() {
        this.text.string = i18n(this._data.text)

        let moduleColor = null
        if (this._data.isChooseType) {
            this.iconBg.source = this._data.bg_choose;
            this.icon.source = this._data.iconChoose
            moduleColor = '24180e'
        }
        else {
            this.iconBg.source = this._data.bg;
            this.icon.source = this._data.icon
            moduleColor = '85a1ba'
        }
        this.text.node.color = (new cc.Color()).fromHEX(moduleColor)

        // if (this.data.handBookType == HandBook_Type.Magic && !UnlockMgr.Ins.checkPass(MODULE_Common_Enum.Magical, false).allow) {
        //     UIUtils.setGrey(this.node, true)
        // }
        // else {
        //     UIUtils.setGrey(this.node, false)
        // }

    }





    onDisable() {
        if (this._data?.noticeType) {
            NoticeMgr.Ins.removeNoticeListener(this._data.noticeType);
        }
    }






}
