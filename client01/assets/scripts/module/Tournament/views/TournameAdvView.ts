
import { ConstLO } from "../../../config/ConstLO";
import { HangUpCompetitionLO } from "../../../config/HangUpCompetitionLO";
import { ACTIVITY_ENTRANCE, ADV_FUNTION_NAME, PerformType } from "../../../core/constant/ClientEnum";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { SDKMgrEvents } from "../../../core/utils/SDKMgrEvents";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GrayEffect } from "../../../extension/components/GrayEffect";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameRichText } from "../../../extension/game/GameRichText";
import { GameSprite } from "../../../extension/game/GameSprite";
import { DeviceUtils } from "../../../extension/utils/DeviceUtils";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { HangUpCompetitionAdRewardType_HangUpCompetition_Enum } from "../../../proxy/proto/HangUpCompetitionProto";
import { HangUpCompetitionProxy } from "../../../proxy/proxy/HangUpCompetitionProxy";
import { ActEntranceView } from "../../activity/ActEntranceView";
import { ActivityModule } from "../../activity/ActivityModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { TournamentModule } from "../TournamentModule";



@RefClass
export class TournamentAdvView extends BasePanel {
    private _btn_adv_label: GameLabel;
    private _lb_ad2: GameLabel;
    private _btn_cancle: CommonButtonComponent;
    private _btn_ad: GameButton;
    private _lbWithImage: GameRichText;
    private _icon_use: GameSprite;
    private _icon_usebg: GameSprite;
    private lb_ads: GameLabel;

    private _endTime: number = 0;
    private _timer: NodeJS.Timer = undefined;
    private _buffId: number = undefined;

    public constructor() {
        super();
        this.skinName = 'Tournament/prefabs/views/tournameAdvView'
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._btn_ad = this.ResBase.getComponent("btn_ad", GameButton);
        this._btn_cancle = this.ResBase.getComponent("btn_cancle", CommonButtonComponent);
        this._lb_ad2 = this.ResBase.getComponent("lb_ad2", GameLabel);
        this._btn_adv_label = this.ResBase.getComponent("btn_adv_label", GameLabel);
        this._lbWithImage = this.ResBase.getComponent("lbWithImage", GameRichText);
        this._icon_use = this.ResBase.getComponent("icon_use", GameSprite);
        this._icon_usebg = this.ResBase.getComponent("icon_usebg", GameSprite);

        this.lb_ads = this.ResBase.getComponent("lb_ads", GameLabel);
    }

    public updateView(args?: any): void {
        this._stopTimer();
        this._buffId = undefined;
        let configMaxNum: number = 0;//JSON.parse(ConstLO.get('HangUpCompetitionAdsTimes')?.constValue || '');
        if (ConstLO.get('HangUpCompetitionAdsTimes') && ConstLO.get('HangUpCompetitionAdsTimes').constValue) {
            configMaxNum = JSON.parse(ConstLO.get('HangUpCompetitionAdsTimes').constValue);
        }

        let adCd: number = JSON.parse(ConstLO.get('HangUpCompetitionAdsCD').constValue);

        let configTypeNum: number[][] = JSON.parse(ConstLO.get('HangUpCompetitionAdsElevationType').constValue);



        let advData = TournamentModule.Ins.advInfo;
        let hasLookNum = advData?.watchAdTimes ?? 0;
        let preLookDt = advData?.watchAdDt ?? 0;
        let hasGetRew = advData?.typeTimes ?? new Dictionary<number, number>();






        //判断次数
        let haveUseNum = configMaxNum - hasLookNum;
        if (haveUseNum > 0) {
            this._btn_adv_label.string = `次数${haveUseNum}/${configMaxNum}`;
            this._endTime = 0;
            //判断cd状态
            if (preLookDt) {
                let curTime = TimerManager.Ins.getServerTime(false);
                this._endTime = preLookDt + adCd - curTime;
            }
            if (this._endTime > 0) {
                this._lb_ad2.string = `${TimerManager.Ins.getFormatBySecond3(this._endTime)}后可继续观看`;
                this._timer = setInterval(() => {
                    this._endTime--;
                    if (this._endTime <= 0) {
                        this._stopTimer();
                        this.updateView();
                        return
                    }
                    this._lb_ad2.string = `${TimerManager.Ins.getFormatBySecond3(this._endTime)}后可继续观看`;
                }, 1000);
                this._btn_ad.node.getComponent(GrayEffect).enabled = true;
            }
            else {
                this._lb_ad2.string = '';
                this._btn_ad.node.getComponent(GrayEffect).enabled = false;
            }
            this._btn_ad.node.parent.active = true;
            this.lb_ads.node.active = ActivityModule.Ins.isOpen(EActivityType_Activity_Enum.MonthCard);

            //随机奖励
            let canGetRew = [];
            configTypeNum.forEach((value) => {
                let type = value[0];
                let max = value[1];
                let hasUseNum = hasGetRew.getValue(type) ?? 0;
                if (hasUseNum < max) {
                    canGetRew.push(type);
                }
            })

            let index = 0// RandomUtils.getRandomInt(0, canGetRew.length - 1);
            let saveIndex: any = UserCacheMgr.Ins.getData('adv_tour_2');
            if (saveIndex && saveIndex.useIndex != undefined) {
                index = saveIndex.useIndex;
            }
            else {
                index = RandomUtils.getRandomInt(0, canGetRew.length - 1);
                UserCacheMgr.Ins.saveData('adv_tour_2', { useIndex: index });
            }

            this._buffId = canGetRew[index];
            let info1 = this.getbuffDesById(this._buffId);
            this._lbWithImage.string = info1.desc;
            this._icon_use.source = info1.icon;
        }
        else {
            this._btn_ad.node.parent.active = false;
            this.lb_ads.node.active = false;
        }
    }

    private getbuffDesById(buffid: number): { icon: string, desc: string } {

        let attrName = "";
        let icon = '';
        if (buffid == HangUpCompetitionAdRewardType_HangUpCompetition_Enum.Attr) {
            attrName = i18n`可获得队伍全属性15%的提升，持续2小时`;
            icon = `Tournament/new_ui/auto/common_skill_gw_01.png`;
            this._icon_usebg.node.active = false;
        }
        else if (buffid == HangUpCompetitionAdRewardType_HangUpCompetition_Enum.Reward) {
            icon = 'shuzhi/common_icon_dcb';
            let info = TournamentModule.Ins.challengeInfo;
            let level = info.sectionId;
            let conifg = HangUpCompetitionLO.get(level);
            let getNum = 0;
            let useNum = JSON.parse(ConstLO.get('HangUpCompetitionAdsEarningsMultiple').constValue);
            if (conifg) {
                getNum = conifg.passRewards.entites.get(0).num;
            }
            if (getNum) {
                attrName = i18n`立即获得<img src='shuzhi/common_icon_dcb' align=center width=50 height=50/>x${getNum * useNum}`;
            }
            else {
                attrName = i18n`立即获得当前关卡掉落加油棒的${useNum}倍收益`;
            }

            this._icon_usebg.node.active = true;
        }
        else if (buffid == HangUpCompetitionAdRewardType_HangUpCompetition_Enum.Profit) {
            attrName = i18n`可获得15%加油棒收益的提升，持续2小时`;
            icon = `Tournament/new_ui/auto/common_skill_gw_02.png`;
            this._icon_usebg.node.active = false;
        }
        return { icon: icon, desc: attrName }

    }


    private _stopTimer() {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = undefined;
        }
    }

    private onAdsClick(): void {
        // UIMgr.Ins.open(ActEntranceView, UILayerType.View, { entrance: ACTIVITY_ENTRANCE.COMMON7 });
        ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
    }

    protected addEvents(): void {
        this._btn_cancle.addListener(BtnEventType.OnTouchEnd, this._useOepn, this);
        this._btn_ad.addListener(BtnEventType.OnTouchEnd, this._click, this);
        this.lb_ads.node.on(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);
        SDKMgr.Ins.addListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)

    }
    private _advPlayFinish(target: any, args: any[]) {

        let params = args[0];
        let key = params["ad_position"];
        if (key == ADV_FUNTION_NAME.TourName) {
            if (this._buffId) {
                HangUpCompetitionProxy.Ins.WatchAdRequest({ rewardType: this._buffId });
            }
            this.close();
        }
    }

    protected removeEvents(): void {
        this._btn_cancle.removeListener(BtnEventType.OnTouchEnd, this._useOepn, this);
        this._btn_ad.removeListener(BtnEventType.OnTouchEnd, this._click, this);
        this.lb_ads.node.off(cc.Node.EventType.TOUCH_END, this.onAdsClick, this);
        this._stopTimer();
        SDKMgr.Ins.removeListener(SDKMgrEvents.AdWatchDone, this._advPlayFinish, this)

    }

    private _useOepn() {
        //存时间并且更新定时器；
        UserCacheMgr.Ins.removaData('adv_tour_2');
        TournamentModule.Ins.saveAdvTimer();
        this.close();
    }

    private _click() {
        if (this._endTime > 0) {
            PopMgr.Ins.show(i18n('冷却中'));
        }
        else {
            if (SDKMgr.Ins.getPerformConfig(PerformType.AdvFunction, 0) == 1) {
                //可以看广告的倒霉蛋
                if (ActivityModule.Ins.haveMonthCard) {
                    this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.TourName }]);
                    return;
                }
                SDKMgr.Ins.sdk.playAds({ ad_position: ADV_FUNTION_NAME.TourName });
            } else {
                //不能看广告的 直接领
                this._advPlayFinish(null, [{ ad_position: ADV_FUNTION_NAME.TourName }]);
                return;
            }
        }
    }


}
