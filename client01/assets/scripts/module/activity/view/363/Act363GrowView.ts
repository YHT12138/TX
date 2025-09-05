/*
 * @Author: yg
 * @Date: 2023/04/19
 * @Description: 
 */

import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityModule } from "../../ActivityModule";
import { Act363ConfigType, Act363DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act363GrowViewItem, IAct363GrowViewItemData } from "./Act363GrowViewItem";

export interface IAct363GrowViewData {
    actCode: number;
    prefix: string
}

@RefClass
export class Act363GrowView extends BasePanel {
    private _btn_close: CommonButtonComponent;
    private _list: ScrollerListComponent<IAct363GrowViewItemData>;

    private _param: IAct363GrowViewData;

    private _firstUpdate: boolean = true;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/363/Act363GrowView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(Act363GrowViewItem);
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

    public updateView(arg?: IAct363GrowViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._list.hasPlayAnimation = false;
        this._firstUpdate = true;
        this._updateList();
    }

    private _updateList(): void {
        let info: Act363ConfigType = ActivityModule.Ins.getInfo(this._param.actCode)?.config;
        let listData: IAct363GrowViewItemData[] = [];
        if (info) {
            let data: Act363DataType = ActivityModule.Ins.getData(this._param.actCode);
            let curNum = data?.score ?? 0;
            info.t_prog_reward.forEach((value) => {
                let state = REWARD_STATUS.UNAVAILABLE;
                if (curNum >= value.num) {
                    if (MathUtils.checkBit(data?.proRwd ?? 0, value.id - 1)) {
                        state = REWARD_STATUS.RECEIVED;
                    } else {
                        state = REWARD_STATUS.AVAILABLE;
                    }
                }
                let titleTxt = `${this._param.prefix}${value.num}`

                listData.push({
                    id: value.id,
                    state: state,
                    titleTxt: titleTxt,
                    limitTxt: `${curNum}/${value.num}`,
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

    private _onBuyBtnClick(id: number): void {
        let info: Act363ConfigType = ActivityModule.Ins.getInfo(this._param.actCode)?.config;
        if (!info) return;

        let data: Act363DataType = ActivityModule.Ins.getData(this._param.actCode);
        let curNum = data?.score ?? 0;
        for (let i = 0; i < info.t_prog_reward.length; ++i) {
            let value = info.t_prog_reward[i];
            if (value.id == id) {
                if (curNum >= value.num) {
                    if (MathUtils.checkBit(data?.proRwd ?? 0, value.id - 1)) {
                        PopMgr.Ins.show('已领取');
                    } else {
                        ActivityModule.Ins.getCommonReward({
                            code: this._param.actCode,
                            jsonArgs: JSON.stringify({
                                progress: id,
                            })
                        })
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