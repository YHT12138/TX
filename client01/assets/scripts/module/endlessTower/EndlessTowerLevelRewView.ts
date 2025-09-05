import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { REWARD_STATUS } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { EndlessTowerProxy } from "../../proxy/proxy/EndlessTowerProxy";
import { IAct363GrowViewItemData, Act363GrowViewItem } from "../activity/view/363/Act363GrowViewItem";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EndlessTowerModule } from "./EndlessTowerModule";
import { EndlessTowerEventType } from "./comp/EndlessTowerEventType";





@RefClass
export class EndlessTowerLevelRewView extends BasePanel {
    private _list: ScrollerListComponent<IAct363GrowViewItemData>;
    private _btn_close: CommonButtonComponent;

    private _hasGet: number[] = [];

    public constructor() {
        super();
        this.skinName = 'endlessTower/prefab/endlessTowerLevelRewView';
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._list.setItemComponent(Act363GrowViewItem);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

    }

    public updateView(args: any): void {
        let config = EndlessTowerModule.Ins.getAllAchievement();
        let dataLists: IAct363GrowViewItemData[] = []
        let keys = Object.keys(config);
        let passId = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;


        this._hasGet = []
        if (EndlessTowerModule.Ins.challengeInfo?.achieveReward && EndlessTowerModule.Ins.challengeInfo.achieveReward.length > 0) {
            EndlessTowerModule.Ins.challengeInfo.achieveReward.forEach((value) => {
                this._hasGet.push(value);
            })
        }

        keys.forEach((value) => {
            let level = Number(value);
            let re = config[level];
            let c: IAct363GrowViewItemData = {
                id: level,
                state: REWARD_STATUS.UNAVAILABLE,
                titleTxt: i18n`通关${level}层`,
                limitTxt: '',
                rewards: re,
                onClick: this._clickFun.bind(this),
            }

            if (level <= passId) {
                if (this._hasGet.includes(level)) {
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

    private _clickFun(id: number) {
        let passId = EndlessTowerModule.Ins.challengeInfo?.level ?? 0;
        if (id > passId) {
            PopMgr.Ins.show(i18n('未通过该关卡'))
            return
        }
        else {
            if (this._hasGet.includes(id)) {
                PopMgr.Ins.show(i18n('已领取'))
                return
            }
            else {
                EndlessTowerProxy.Ins.EndlessTowerAchievementRequest({ id: id }, []);
            }
        }
    }

    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this.close, this);
        EndlessTowerModule.Ins.addListener(EndlessTowerEventType.updateAchievement, this.updateView, this);

    }

    protected removeEvents(): void {
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.close, this);
        EndlessTowerModule.Ins.removeListener(EndlessTowerEventType.updateAchievement, this.updateView, this);

    }


}