import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { HangUpCompetitionProxy } from "../../../proxy/proxy/HangUpCompetitionProxy";
import { Act363GrowViewItem, IAct363GrowViewItemData } from "../../activity/view/363/Act363GrowViewItem";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { TournamentModule } from "../TournamentModule";
import { TournamentModuleEventType } from "../TournamentModuleEventType";




@RefClass
export class TournameLevelRewardView extends BasePanel {
    private _list: ScrollerListComponent<IAct363GrowViewItemData>;
    private _btn_close: CommonButtonComponent;


    public constructor() {
        super();
        this.skinName = 'Tournament/prefabs/views/tournameLevelRewardView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(Act363GrowViewItem);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

    }

    public updateView(args: any): void {
        let passId = TournamentModule.Ins.challengeInfo?.record ?? 0;
        let hasGet = []
        if (TournamentModule.Ins.challengeInfo.targeted && TournamentModule.Ins.challengeInfo.targeted.length > 0) {
            TournamentModule.Ins.challengeInfo.targeted.forEach((value) => {
                hasGet.push(value);
            })
        }

        let useConfig = TournamentModule.Ins.level_rewardObj;
        let keys = Object.keys(useConfig);
        let dataLists: IAct363GrowViewItemData[] = []
        keys.forEach((value) => {
            let level = Number(value);
            let re = useConfig[level];
            let c: IAct363GrowViewItemData = {
                id: level,
                state: REWARD_STATUS.UNAVAILABLE,
                titleTxt: i18n`关卡数通过${level}`,
                limitTxt: '',
                rewards: re,
                onClick: this._clickFun.bind(this),
            }

            if (level <= passId) {
                if (hasGet.includes(level)) {
                    c.state = REWARD_STATUS.RECEIVED;
                }
                else {
                    c.state = REWARD_STATUS.AVAILABLE;
                }
            }
            dataLists.push(c);
        })
        dataLists.sort((a, b) => {
            if (a.state != b.state) {
                return a.state - b.state;
            } else {
                return a.id - b.id;
            }
        })


        this._list.replaceAll(dataLists);

    }


    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this.close, this);
        TournamentModule.Ins.addListener(TournamentModuleEventType.ChallengeInfoUpdate, this.updateView, this);

    }

    protected removeEvents(): void {
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        TournamentModule.Ins.removeListener(TournamentModuleEventType.ChallengeInfoUpdate, this.updateView, this);

    }


    private _clickFun(id: number) {
        let passId = TournamentModule.Ins.challengeInfo?.record ?? 0;
        let hasGet = []
        if (TournamentModule.Ins.challengeInfo.targeted && TournamentModule.Ins.challengeInfo.targeted.length > 0) {
            TournamentModule.Ins.challengeInfo.targeted.forEach((value) => {
                hasGet.push(value);
            })
        }
        if (id > passId) {
            PopMgr.Ins.show(i18n('未通过该关卡'))
            return
        }
        else {
            if (hasGet.includes(id)) {
                PopMgr.Ins.show(i18n('已领取'))
                return
            }
            else {
                HangUpCompetitionProxy.Ins.GetAchievementRewardsRequest({ id: id }, []);
            }
        }


    }

}