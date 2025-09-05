import { ListView } from "../../../../component/ui/list/ListView";
import { ConstLO } from "../../../../config/ConstLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView337EndView } from "../chess/ActView337EndView";
import { FlyTips } from "../flyMoon/FlyTips";
import { ActView371RewardItemCompData } from "../teamAct/371/ActView371RewardItemComp";
import { ActView371RewardView } from "../teamAct/371/ActView371RewardView";
import { SnakeMain } from "./SnakeMain";
import { SnakeResConfig } from "./SnakeResConfig";
// import { SnakeMain } from "./SnakeMain";



@RefClass
export class ActView354 extends ActivityBaseView {
    private _btn_reward: CommonButtonComponent;

    private _numTimes: GameLabel;

    private _tips_list: ListView;

    private _snakeGameView: SnakeMain;

    private _preDamge: number = 0

    public init(root: cc.Node): void {
        super.init(root)

        this._numTimes = this.ResBase.getComponent("numTimes", GameLabel);
        this._tips_list = this.ResBase.getComponent("tips_list", ListView);
        this._tips_list.setItemComponent(FlyTips)
        this._snakeGameView = this.ResBase.getComponent("snakeGameView", SnakeMain);
        this._btn_reward = this.ResBase.getComponent("btn_reward", CommonButtonComponent);

    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/354/ActView354'
    }



    updateView(params?: any) {
        super.updateView(params);
        this.updateTimes()
        let config = this.info.config
        this._tips_list.dataProvider = config[2][1];
        let ccc = SnakeResConfig[this.code] ?? SnakeResConfig[354]
        this._snakeGameView.initGameInfo(this._endFun.bind(this), config, ccc)
    }


    private _endFun(num: number) {
        this._preDamge = num
        let a: DoCommonOperation_Activity_C2S = {
            code: this.code,
            jsonArgs: JSON.stringify({ grade: num })
        }
        ActivityModule.Ins.doCommonOperation(a)

    }


    addEvents() {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate1017, this)

        this._btn_reward.addListener(BtnEventType.OnTouchEnd, this._openRewardview, this)

    }

    public commonOperationHandle_17(source: any, args: any[]) {

        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        let a = {
            reward: s2c.clientReward,
            num: this._preDamge
        }
        UIMgr.Ins.open(ActView337EndView, UILayerType.View, a)
    }


    removeEvents() {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate1017, this)
        this._btn_reward.removeListener(BtnEventType.OnTouchEnd, this._openRewardview, this)

    }

    public onDataUpdate1017(source: any, args: any[]) {
        let code = args && args[0]
        if (code == this.code) {
            this.updateTimes()
        }
    }

    /**更新剩余次数 */
    updateTimes() {
        let a = this.data
        this._numTimes.string = i18n`剩余次数${a.times}次`;
        this._numTimes.node.active = false
        this._snakeGameView.gametimes = a?.times ?? 0
        let b = a?.hGrade ?? 0
        this._snakeGameView.labSize.string = b + i18n('分')
        this._snakeGameView.lab_name.string = i18n('最高分数')
    }



    private _openRewardview() {

        let dataList: ActView371RewardItemCompData[] = []
        let a = this.data
        let myScore = a?.hGrade ?? 0

        this.info.config[1].forEach((value) => {
            let b: IEntityData[] = []
            value[2].forEach((rew) => {
                b.push({ type: rew[0], code: rew[1], num: rew[2] })
            })
            let str = '未达成'
            if (myScore >= value[0]) {
                str = '已领取'
            }

            let a: ActView371RewardItemCompData = {
                rank: `${value[0]}分`,
                dataList: b,
                afterStr: str
            }
            dataList.push(a)
        })


        UIMgr.Ins.open(ActView371RewardView, UILayerType.View, dataList)
    }


}