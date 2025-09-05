/*
 * @Descripttion: 通用活动任务界面
 * @version:
 * @Author: yf
 * @Date: 2021-11-22 13:57:56
 * @LastEditors: yf
 * @LastEditTime: 2023-01-07 16:36:36
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ActivityImgLO } from "../../../config/ActivityImgLO";
import { ACTIVITY_ENTRANCE } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ActEntranceBgColor } from "../ActEntranceView";
import { ActivityConfig } from "../ActivityConfig";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityDataItem } from "../base/ActivityDataItem";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


@RefClass
export class ActCommonListView extends ActivityBaseView {
    protected _img_viewBg: GameSprite;
    protected _lb_time: cc.Label;
    protected _list: ScrollerListComponent<ActivityDataItem>;
    protected _lb_extTip: cc.RichText;
    private _timeNode: cc.Node;
    //用来显示道具
    protected _gp_exp: cc.Node
    /**左边 */
    protected _sp_cost_icon0: GameSprite;
    /**右边 */
    protected _sp_cost_icon: GameSprite;
    protected _buyNode: cc.Node;

    //自定义描述字
    protected _descUseLb: GameLabel;


    protected _btn_rank_person: CommonButtonComponent;
    protected _rankFun: Function = undefined;


    protected _btn_rank_rew: CommonButtonComponent;
    protected _rewFun: Function = undefined;


    protected _lb_cost_num0: cc.Label;
    protected _lb_cost_num: cc.Label;
    protected _ColorBtn_buy: CommonButtonComponent;
    protected _funBuy: Function = undefined
    /**左边道具 */
    private _costLoader0: IEntityDataLoader = undefined

    /**右边道具 */
    private _costLoader: IEntityDataLoader = undefined
    protected _tip_buy: cc.Label;



    public constructor() {
        super()
        this.skinName = `activity/prefabs/ActListSubView`
    }

    init(root: cc.Node) {
        super.init(root)
        this._img_viewBg = this.ResBase.getComponent("img_viewBg", GameSprite);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._lb_extTip = this.ResBase.getComponent("lb_extTip", cc.RichText);
        this._gp_exp = this.ResBase.getNode("gp_exp");
        this._sp_cost_icon0 = this.ResBase.getComponent("sp_cost_icon0", GameSprite);
        this._sp_cost_icon = this.ResBase.getComponent("sp_cost_icon", GameSprite);

        this._lb_cost_num0 = this.ResBase.getComponent("lb_cost_num0", cc.Label);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", cc.Label);
        this._timeNode = this.ResBase.getNode("timeNode");
        this._buyNode = this.ResBase.getNode("buyNode");
        this._ColorBtn_buy = this.ResBase.getComponent("ColorBtn_buy", CommonButtonComponent);
        this._tip_buy = this.ResBase.getComponent("tip_buy", cc.Label);
        this._btn_rank_person = this.ResBase.getComponent("btn_rank_person", CommonButtonComponent);
        this._btn_rank_rew = this.ResBase.getComponent("btn_rank_rew", CommonButtonComponent);
        this._descUseLb = this.ResBase.getComponent("descUseLb", GameLabel);

    }

    public updateView(params?: any) {
        super.updateView(params)
        if (this._descUseLb) this._descUseLb.string = '';
        this._lb_extTip.string = ''
        this._gp_exp.opacity = 0
        this._costLoader0 = undefined
        this._costLoader = undefined
        if (this._btn_rank_person) this._btn_rank_person.node.active = false
        this._rankFun = undefined
        if (this._buyNode) this._buyNode.active = false
        this._funBuy = undefined
        if (this._btn_rank_rew) this._btn_rank_rew.node.active = false
        this._rewFun = undefined
        let arr: ActivityDataItem[] = this.getDataList()
        this._list.replaceAll(arr)
        this.decorateTitleImg(this._img_viewBg)
        let config = ActivityConfig.Ins.getActivityImg(this.code)


        if (config && this._timeNode && config.entrance) {
            if (this._isNeedShowTime(this.code)) {
                this.decorateTimer(this._lb_time)
                this._timeNode.active = true
            }
            else {
                this._timeNode.active = false
            }
        } else {
            this._timeNode.active = false
        }

    }

    private _isNeedShowTime(code: number): boolean {
        let endDt = ActivityModule.Ins.getActivityEndDt(this.code);
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime;
        //大于2个月不显示
        let intTime = 60 * 24 * 60 * 60;
        return leftTime < intTime;
    }


    public getDataList(): ActivityDataItem[] {
        return []
    }

    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, ActEntranceBgColor.LightBrown);

        this._sp_cost_icon.node.on(cc.Node.EventType.TOUCH_END, this.checkCost1, this)

        this._sp_cost_icon0.node.on(cc.Node.EventType.TOUCH_END, this.checkCost0, this)
        if (this._ColorBtn_buy) {
            this._ColorBtn_buy.addListener(BtnEventType.OnTouchTap, this.btnTabBuy, this)
        }

        if (this._btn_rank_person)
            this._btn_rank_person.addListener(BtnEventType.OnTouchEnd, this._rankBtnTab, this)

        if (this._btn_rank_rew) {
            this._btn_rank_rew.addListener(BtnEventType.OnTouchEnd, this._rewBtnTap, this)
        }

    }

    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)

        this._sp_cost_icon.node.off(cc.Node.EventType.TOUCH_END, this.checkCost1, this)
        this._sp_cost_icon0.node.off(cc.Node.EventType.TOUCH_END, this.checkCost0, this)
        if (this._ColorBtn_buy) {
            this._ColorBtn_buy.removeListener(BtnEventType.OnTouchTap, this.btnTabBuy, this)
        }
        if (this._btn_rank_person)
            this._btn_rank_person.removeListener(BtnEventType.OnTouchEnd, this._rankBtnTab, this)

        if (this._btn_rank_rew) {
            this._btn_rank_rew.removeListener(BtnEventType.OnTouchEnd, this._rewBtnTap, this)
        }
        this._funBuy = undefined
        this._rankFun = undefined
    }

    onBtnTap(data: ActivityDataItem) {

    }



    /**显示当前轮次 */
    updateRounds(finishRound: number, allRound: number, tittleX?: number, tittleY?: number) {
        this._gp_exp.getComponent(GameSprite).enabled = true;
        this._gp_exp.opacity = 255
        this._lb_extTip.string = i18n`已完成轮次 : ${finishRound}/${allRound}`
        // this._gp_exp.setPosition(185.785, -61.412)
        this._lb_cost_num.node.opacity = 0
        this._lb_cost_num0.node.opacity = 0
        this._sp_cost_icon.node.opacity = 0
        this._sp_cost_icon0.node.opacity = 0

        this._gp_exp.active = true
        this._lb_cost_num.node.active = false
        this._lb_cost_num0.node.active = false
        this._sp_cost_icon.node.active = false
        this._sp_cost_icon0.node.active = false

        // this._gp_exp.x = tittleX ? tittleX : 185.785
        // this._gp_exp.y = tittleY ? tittleY : -61.412
    }

    /**只有一种道具的，显示为当前拥有： */
    updateItemOneShow(itemInfo: IEntityDataLoader, tittleX?: number, tittleY?: number) {
        this._gp_exp.getComponent(GameSprite).enabled = false;
        this._gp_exp.opacity = 255
        this._gp_exp.active = true
        // this._gp_exp.setPosition(185.785, -61.412)
        this._lb_cost_num.node.opacity = 255
        this._sp_cost_icon.node.opacity = 255
        this._lb_cost_num.node.active = true
        this._sp_cost_icon.node.active = true
        //要文字
        this._lb_cost_num0.node.opacity = 0
        this._sp_cost_icon0.node.opacity = 0
        // this._lb_extTip.string = i18n`当前拥有:`

        this._lb_cost_num.string = String(itemInfo.hasNum)
        this._lb_cost_num.fontSize = 34
        this._sp_cost_icon.source = (itemInfo.icon)

        this._costLoader = itemInfo

        this._gp_exp.x = tittleX ? tittleX : 185.785
        this._gp_exp.y = tittleY ? tittleY : -61.412
    }

    /**2种道具的： */
    updateItemsShow(itemInfo1: IEntityDataLoader, itemInfo2: IEntityDataLoader, tittleX?: number, tittleY?: number) {
        this._gp_exp.getComponent(GameSprite).enabled = false;
        this._gp_exp.opacity = 255
        this._lb_cost_num.node.opacity = 255
        this._lb_cost_num0.node.opacity = 255
        this._sp_cost_icon.node.opacity = 255
        this._sp_cost_icon0.node.opacity = 255

        this._gp_exp.active = true
        this._lb_cost_num.node.active = true
        this._lb_cost_num0.node.active = true
        this._sp_cost_icon.node.active = true
        this._sp_cost_icon0.node.active = true

        //字体大小不一样的
        this._lb_cost_num.string = String(itemInfo1.hasNum)
        this._lb_cost_num.fontSize = 28
        this._sp_cost_icon.source = (itemInfo1.icon)

        this._costLoader = itemInfo1


        this._lb_cost_num0.string = String(itemInfo2.hasNum)
        this._lb_cost_num0.fontSize = 28
        this._sp_cost_icon0.source = (itemInfo2.icon)

        this._costLoader0 = itemInfo2

        this._gp_exp.x = tittleX ? tittleX : 185.785
        this._gp_exp.y = tittleY ? tittleY : -61.412

    }

    private _rewBtnTap() {
        if (this._rewFun) {
            this._rewFun()
        }
    }

    private _rankBtnTab() {
        if (this._rankFun) {
            this._rankFun()
        }
    }

    /**购买回调 */
    btnTabBuy() {
        if (this._funBuy) {
            this._funBuy()
        }
    }

    /**左 */
    checkCost0() {
        if (this._sp_cost_icon0.node.opacity == 255 && this._costLoader0) {
            this._costLoader0.showDetails(EntityActionType.Detial)
        }

    }

    /**右边 */
    checkCost1() {
        if (this._sp_cost_icon.node.opacity == 255 && this._costLoader) {
            this._costLoader.showDetails(EntityActionType.Detial)
        }


    }
}