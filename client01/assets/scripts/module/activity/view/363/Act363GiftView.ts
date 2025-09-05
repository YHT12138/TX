/*
 * @Author: yg
 * @Date: 2023/04/19
 * @Description: 
 */

import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { ActivityModule } from "../../ActivityModule";
import { Act363ConfigType, Act363DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act363GiftViewItem, IAct363GiftViewItemData } from "./Act363GiftViewItem";

export interface IAct363GiftViewData {
    actCode: number;
}

@RefClass
export class Act363GiftView extends BasePanel {
    private _btn_close: CommonButtonComponent;
    private _list: ScrollerListComponent<IAct363GiftViewItemData>;

    private _param: IAct363GiftViewData;

    private _firstUpdate: boolean = true;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/363/Act363GiftView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(Act363GiftViewItem);
    }

    protected addEvents(): void {
        super.addEvents();
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    public updateView(arg?: IAct363GiftViewData): void {
        super.updateView(arg);

        this._param = arg;

        this._list.hasPlayAnimation = false;
        this._firstUpdate = true;
        this._updateList();
    }

    private _updateList(): void {
        let info: Act363ConfigType = ActivityModule.Ins.getInfo(this._param.actCode)?.config;
        let listData: IAct363GiftViewItemData[] = [];
        if (info) {
            let data: Act363DataType = ActivityModule.Ins.getData(this._param.actCode);
            let curNum = data?.score ?? 0;
            info.t_gift_list.forEach((value) => {
                let buyTimes = this._getBuyTimes(value.id);
                let state = REWARD_STATUS.UNAVAILABLE;
                if (curNum >= value.condition) {
                    if (buyTimes >= value.limit) {
                        state = REWARD_STATUS.RECEIVED;
                    } else {
                        state = REWARD_STATUS.AVAILABLE;
                    }
                }
                listData.push({
                    id: value.id,
                    goodId: value.product_id,
                    state: state,
                    titleTxt: value.name || `礼包名字`,
                    limitTxt: `限购：${buyTimes}/${value.limit}`,
                    unlcokTxt: `成长值${value.condition}解锁`,
                    rewards: value.rewards,
                    onClick: this._onBuyBtnClick.bind(this)
                })
            })
        }
        listData.sort((a, b) => {
            if (a.state != b.state) {
                return a.state - b.state;
            } else {
                return a.id - b.id;
            }
        })
        if (this._firstUpdate) {
            this._list.dataProvider = listData;
        } else {
            this._list.replaceAll(listData);
        }
    }

    private _getBuyTimes(id: number): number {
        let data: Act363DataType = ActivityModule.Ins.getData(this._param.actCode);
        if (data) {
            let state = Array.isArray(data.bought) ? data.bought : [];
            for (let i = 0; i < state.length; ++i) {
                let tempId = state[i][0];
                if (tempId == id) {
                    return state[i][1];
                }
            }
        }
        return 0;
    }

    private _onBuyBtnClick(id: number): void {
        let info = ActivityModule.Ins.getInfo(this._param.actCode);
        let config: Act363ConfigType = info?.config;
        if (!config) return;

        let data: Act363DataType = ActivityModule.Ins.getData(this._param.actCode);
        let curNum = data?.score ?? 0;
        for (let i = 0; i < config.t_gift_list.length; ++i) {
            let value = config.t_gift_list[i];
            if (value.id == id) {
                if (curNum >= value.condition) {
                    let buyTimes = this._getBuyTimes(value.id);
                    if (buyTimes >= value.limit) {
                        PopMgr.Ins.show('已购买');
                    } else {
                        let goodId = value.product_id;
                        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId);
                        if (!goodInfo) {
                            PopMgr.Ins.show(i18n("找不到商品信息"));
                            return;
                        }

                        let ext = {
                            activityType: this._param.actCode,
                            code: id,
                            productName: info?.productName,
                            reward: value.rewards,
                        }
                        RechargeMgr.Ins.purchase(goodInfo, 2, id.toString(), JSON.stringify(ext), ext);
                    }
                } else {
                    PopMgr.Ins.show('未达成');
                }
                break;
            }
        }
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this._param.actCode) return;

        this._updateList();
    }
}