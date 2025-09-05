import { ListView } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { ActivityModule } from "../ActivityModule";
import { Act35ConfigType, Act35DataType } from "../types/ActivityClientEnum";
import { Act35CompData, voteState } from "../view/ActView35";
import { ActView35TeamComp } from "./ActView35TeamComp";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView35GroupComp extends BaseComponent {
    @property(GameLabel)
    public lb_groupName: GameLabel = undefined;
    @property(ListView)
    public list_team: ListView = undefined;

    private _data: any;
    set data(data: any) {
        this._data = data;
        this._dirty = true;
        this.updateDataChange();
    }
    get data() {
        return this._data;
    }

    public index: number = 0;
    private _dirty: boolean = false;

    protected update(dt: number): void {
        if (this._dirty) {
            this._dirty = false;
            this.updateDataChange();
        }
    }

    onEnable() {
        this.list_team.setItemComponent(ActView35TeamComp);
    }

    updateDataChange() {
        let actData = ActivityModule.Ins.getData(this.data.code) as Act35DataType;
        let ActInfo = ActivityModule.Ins.getInfo(this.data.code);
        let config = ActInfo?.config as Act35ConfigType;
        let serverTime = TimerManager.Ins.getServerTime();
        let leftTime = (ActInfo.startDt + config[2] - serverTime);
        this.lb_groupName.string = i18n`分组赛${String.fromCharCode(64 + parseInt(this.data.groupId))}组`;

        let dataList = [];
        this.data.data.forEach(e => {
            let flag: voteState = voteState.CanVote;
            if (leftTime <= 0) {
                flag = voteState.TimeOut
            }
            if (actData.vote == e[0]) {
                flag = voteState.Voted
            }
            let TeamInfo: Act35CompData = {
                id: e[0],
                src: e[2],
                des: e[1],
                popularity: actData.voteInfos[e[0]] || 0,
                state: flag
            }
            dataList.push(TeamInfo);
        })
        this.list_team.dataProvider = dataList;
    }
}