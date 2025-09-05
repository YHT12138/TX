import { ListView } from "../../../component/ui/list/ListView";
import { RankingRewardLO } from "../../../config/RankingRewardLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { TournamentModule } from "../TournamentModule";
import { TournamentStageTimeType, TournamentStageType } from "../TournamentModuleEventType";


@RefClass
export class TournamentPopView extends BasePanel {

    private _toggle_skip: cc.Toggle;
    private _enterBtn: CommonButtonComponent;

    private _match_Stage: GameLabel;
    private _match_countDown: GameLabel;
    private _gp_rewards1: ListView;

    public constructor(){
        super();
        this.skinName = 'Tournament/prefabs/views/TournamentPopView';
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        this._enterBtn = this.ResBase.getComponent("enterBtn", CommonButtonComponent);
        this._match_Stage = this.ResBase.getComponent("match_Stage", GameLabel);
        this._match_countDown = this.ResBase.getComponent("match_countDown", GameLabel);
        this._gp_rewards1 = this.ResBase.getComponent("gp_rewards1", ListView);
    }

    protected addEvents(): void {

        this._enterBtn.addListener(BtnEventType.OnTouchEnd, this.joinClick, this)
        this._toggle_skip.node.on('toggle', this.toggleCallBack, this)
    }

    protected removeEvents(): void {
        this._enterBtn.removeListener(BtnEventType.OnTouchEnd, this.joinClick, this)
        this._toggle_skip.node.off('toggle', this.toggleCallBack, this)
    }

    public updateView(args: any): void {
        
       
        let curStage = TournamentModule.Ins.GetTournamentStage();
        if(curStage == TournamentStageType.matchStage){
            //比赛阶段
            this._match_Stage.string = i18n`进行中`;
        }else{
            this._match_Stage.string = i18n`报名中`;
        }

        //比赛开始时间
		let matchBeginTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchBeginTime);
		//比赛结束时间
		let matchEndTime = TournamentModule.Ins.getStageTime(TournamentStageTimeType.matchEndTime);

        let beginTime = i18n`${matchBeginTime.getMonth() + 1}月${matchBeginTime.getDate()}日`;
        let endTime = i18n`${matchEndTime.getMonth() + 1}月${matchEndTime.getDate()}日`;

        this._match_countDown.string = beginTime + "~" + endTime;

        this._enterBtn.string = i18n`前往参与`;
        let pop = UserCacheMgr.Ins.getTodayData("TournamentPop");
        //@ts-ignore
        if(pop && pop.isChecked){
            this._toggle_skip.isChecked = true
        }
        else {
            this._toggle_skip.isChecked = false
        }

        let curDate = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        console.log("当前时间" + curDate.toString());
        console.log("开始时间" + matchBeginTime.toString());
        console.log("结束时间" + matchEndTime.toString());

        let type = RankingType_Ranking_Enum.RankingTypeHangUpCompetition;
        let store = RankingRewardLO.store.getValues();

        let minIndex = Number.MAX_VALUE
        let minRew = undefined

        let maxIndex = -1
        let maxRew = undefined

        store.forEach((value) => {
            if (value.type == type) {
                let num = value.rankLower;

                if (num < minIndex) {
                    minIndex = num
                    minRew = value.rewards
                }
                else if (num > maxIndex) {
                    maxIndex = num;
                    maxRew = value.rewards
                }

            }
        })

        if (minRew) {
            let c = []
            JSON.parse(minRew).forEach((value) => {
                let a: IEntityData = {
                    type: value[0],
                    code: value[1],
                    // num: value[2],
                }
                c.push(a);
            })

            this._gp_rewards1.dataProvider = c;
        }

    }

    public joinClick(){
        this.close();
        //跳转
        JumpMgr.Ins.jumpTo(MODULE_Common_Enum.HangUpCompetition);
    }

    public toggleCallBack(){
        if(this._toggle_skip.isChecked){
            UserCacheMgr.Ins.saveTodayData("TournamentPop", { isChecked: true});
        }else{
            UserCacheMgr.Ins.saveTodayData("TournamentPop", { isChecked: false});
        }
    }
}
