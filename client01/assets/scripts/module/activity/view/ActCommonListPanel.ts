/*
 * @Descripttion: 通用活动任务界面
 * @version:
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2023-01-12 19:35:41
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActCommonListPanel extends ActivityBasePanel {
    protected _lb_title: cc.Label;
    protected _img_viewBg: GameSprite;
    protected _lb_time: cc.Label;
    protected _list: ScrollerListComponent<ActivityDataItem>;
    protected _lb_extTip: cc.RichText;
    private _btn_close: CommonButtonComponent;
    private _timeNode: cc.Node;
    //用来显示道具
    protected _gp_exp: cc.Node
    protected _sp_cost_icon0: GameSprite;
    protected _sp_cost_icon: GameSprite;
    protected _lb_cost_num0: cc.Label;
    protected _lb_cost_num: cc.Label;

    //周卡适配
    protected _buyNode: cc.Node;
    protected _funBuy: Function = undefined
    protected _ColorBtn_buy: CommonButtonComponent;
    protected _tip_buy: cc.Label;

    protected _offSetPos: cc.Vec2 = undefined

    public constructor() {
        super()
        this.skinName = `activity/prefabs/ActListPanel`
    }

    init(root: cc.Node) {
        super.init(root)
        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._lb_extTip = this.ResBase.getComponent("lb_extTip", cc.RichText);
        this._gp_exp = this.ResBase.getNode("gp_exp");
        this._sp_cost_icon0 = this.ResBase.getComponent("sp_cost_icon0", GameSprite);
        this._sp_cost_icon = this.ResBase.getComponent("sp_cost_icon", GameSprite);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._buyNode = this.ResBase.getNode("buyNode");
        this._ColorBtn_buy = this.ResBase.getComponent("ColorBtn_buy", CommonButtonComponent);
        this._tip_buy = this.ResBase.getComponent("tip_buy", cc.Label);
        this._lb_cost_num0 = this.ResBase.getComponent("lb_cost_num0", cc.Label);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", cc.Label);
        this._timeNode = this.ResBase.getNode("timeNode");
    }

    public initRunData() {
        this._list.scrollerView.scrollToTopLeft()
    }

    public updateView(params?: any) {
        super.updateView(params)
        this._lb_extTip.string = ''
        this._gp_exp.opacity = 0
        if (this._buyNode) this._buyNode.active = false
        this._funBuy = undefined
        this._offSetPos = this._list.scrollerView.getScrollOffset()
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.replaceAll(arr);

        this.decorateTitleImg(this._img_viewBg)
        this.decorateTitle(this._lb_title)

        this.decorateTimer(this._lb_time)
    }


    public getDataList(): ActivityDataItem[] {
        return []
    }

    addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown);

        if (this._ColorBtn_buy) {
            this._ColorBtn_buy.addListener(BtnEventType.OnTouchTap, this.btnTabBuy, this)
        }
    }

    removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._funBuy = undefined

        if (this._ColorBtn_buy) {
            this._ColorBtn_buy.removeListener(BtnEventType.OnTouchTap, this.btnTabBuy, this)
        }
    }

    /**购买回调 */
    btnTabBuy() {
        if (this._funBuy) {
            this._funBuy()
        }
    }

    onBtnTap(data: ActivityDataItem) {

    }



    /**显示当前轮次 */
    updateRounds(finishRound: number, allRound: number, tittleX?: number, tittleY?: number) {
        this._gp_exp.opacity = 255
        this._lb_extTip.string = i18n`完成轮次 : ${finishRound}/${allRound}`
        // this._gp_exp.setPosition(185.785, -61.412)
        this._lb_cost_num.node.opacity = 0
        this._lb_cost_num0.node.opacity = 0
        this._sp_cost_icon.node.opacity = 0
        this._sp_cost_icon0.node.opacity = 0

        // this._gp_exp.x = tittleX ? tittleX : 185.785
        // this._gp_exp.y = tittleY ? tittleY : -61.412
    }

    /**只有一种道具的，显示为当前拥有： */
    updateItemOneShow(itemInfo: IEntityDataLoader, tittleX?: number, tittleY?: number) {
        this._gp_exp.opacity = 255
        // this._gp_exp.setPosition(185.785, -61.412)
        this._lb_cost_num.node.opacity = 255
        this._sp_cost_icon.node.opacity = 255
        //要文字
        this._lb_cost_num0.node.opacity = 0
        this._sp_cost_icon0.node.opacity = 0
        this._lb_extTip.string = i18n`当前拥有:`

        this._lb_cost_num.string = String(itemInfo.hasNum)
        this._lb_cost_num.fontSize = 34
        this._sp_cost_icon.source = (itemInfo.icon)

        this._gp_exp.x = tittleX ? tittleX : 185.785
        this._gp_exp.y = tittleY ? tittleY : -61.412
    }

    /**2种道具的： */
    updateItemsShow(itemInfo1: IEntityDataLoader, itemInfo2: IEntityDataLoader, tittleX?: number, tittleY?: number) {

        this._gp_exp.opacity = 255
        this._lb_cost_num.node.opacity = 255
        this._lb_cost_num0.node.opacity = 255
        this._sp_cost_icon.node.opacity = 255
        this._sp_cost_icon0.node.opacity = 255


        //字体大小不一样的
        this._lb_cost_num.string = String(itemInfo1.hasNum)
        this._lb_cost_num.fontSize = 28
        this._sp_cost_icon.source = (itemInfo1.icon)

        this._lb_cost_num0.string = String(itemInfo2.hasNum)
        this._lb_cost_num0.fontSize = 28
        this._sp_cost_icon0.source = (itemInfo2.icon)
        this._gp_exp.x = tittleX ? tittleX : 185.785
        this._gp_exp.y = tittleY ? tittleY : -61.412

    }


}