import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActView35GroupComp } from "../component/ActView35GroupComp";
import { Act35ConfigType, Act35DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

export const enum voteState {
    CanVote = 1, // 可投票
    Voted = 2, // 已投票
    TimeOut = 3 // 时间到
}
export type Act35CompData = {
    id: number,
    src: string,
    des: string,
    popularity: number,
    state: voteState
};
@RefClass
export class ActView35 extends ActivityBaseView {
    private _btn_help: CommonButtonComponent;
    private _lb_voteTeam: GameLabel;
    private _lb_time: GameLabel;
    private _ScrollView: cc.ScrollView;
    private _list_item: ScrollerListComponent<any>;

    private _timer: NodeJS.Timer;
    private _idEff2TeamInfo = {};
    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView35"
    }

    init(root: cc.Node) {
        super.init(root);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_voteTeam = this.ResBase.getComponent("lb_voteTeam", GameLabel);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._ScrollView = this.ResBase.getComponent("ScrollView", cc.ScrollView);
        this._list_item = this.ResBase.getComponent("list_item", ScrollerListComponent);

        this._list_item.setItemComponent(ActView35GroupComp);
    }

    addEvents() {
        super.addEvents();
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onHelpBtnHandler, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onViewOpen, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        NoticeMgr.Ins.updateNotice(NoticeType.ALL_ACTIVITY[this.code], this.code);
    }

    removeEvents() {
        super.removeEvents();
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnHandler, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onViewOpen, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        if (this._timer) clearInterval(this._timer);
    }

    updateView(arg?: any) {
        super.updateView(arg);

        let info = this.info;
        let config = info.config as Act35ConfigType;
        let data = this.data as Act35DataType;
        config[0].forEach(item => {
            this._idEff2TeamInfo[item[0]] = item
        })

        let dataList = this._updateList();
        this._list_item.replaceAll(dataList)
        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }
        this._updateTimer();
        this._lb_voteTeam.string = data.vote ? `${this._idEff2TeamInfo[data.vote][1]}` : i18n("未竞猜");
    }

    private _updateList() {
        let data = this.data as Act35DataType;
        let info = this.info;
        let config = info?.config as Act35ConfigType;
        let list = [];
        let tempObj = {};
        for (let i = 0; i < config[0].length; i++) {
            let temp = config[0][i];
            if (!tempObj[temp[3]]) {
                tempObj[temp[3]] = [temp];
            } else {
                tempObj[temp[3]].push(temp);
            }
        }
        Object.keys(tempObj).forEach(key => {
            list.push({
                groupId: key,
                data: tempObj[key],
                code: this.code
            })
        })
        return list;
    }

    private _updateTimer(): void {
        let data = this.data as Act35DataType;
        let info = this.info;
        let config = info?.config as Act35ConfigType;
        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = (info.startDt + config[2]) - serverTime;
        let actLeftTime = info.endDt - serverTime;

        if (leftTime > 0)
            this._lb_time.string = i18n`锁定倒计时:${TimerManager.Ins.getFormatBySecond3(leftTime)}`;
        else
            this._lb_time.string = i18n`活动倒计时:${TimerManager.Ins.getFormatBySecond3(actLeftTime)}`;

        if (this._timer) clearInterval(this._timer);
        this._timer = setInterval(() => {
            leftTime--;
            if (leftTime > 0) {
                this._lb_time.string = i18n`锁定倒计时:${TimerManager.Ins.getFormatBySecond3(leftTime)}`;
            } else {
                actLeftTime--;
                if (actLeftTime > 0) {
                    this._lb_time.string = i18n`活动倒计时:${TimerManager.Ins.getFormatBySecond3(actLeftTime)}`;
                } else {
                    clearInterval(this._timer);
                }
            }
        }, 1000);
    }

    /** 打开玩法说明 */
    private _onHelpBtnHandler(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onViewOpen(source: any, args: any[]): void {
        let code = args && args[0][0].code;
        if (!code || code != this.code) return;
        super.commonOperationHandle(source, args);

        PopMgr.Ins.show(i18n("投票成功"));
    }
}