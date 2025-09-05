
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { ActivityModule } from "../../activity/ActivityModule";
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { GameClub4399GuildComp, GameClub4399GuildCompData } from "./GameClub4399GuildComp";


@RefClass
export class GameClub4399GuideView extends BaseView {

    private _gp_rewards: ListView;
    private _btn_program: CommonButtonComponent;
    private _btn_desktop: CommonButtonComponent;

    private _code = EActivityType_Activity_Enum.GameCommunityTask

    private _taskCode: number = 0

    private _isAddDesk: boolean = false
    private _isAddProgram: boolean = false

    private _timerOut: NodeJS.Timer = undefined

    public constructor() {
        super()
        this.skinName = 'communityWelfare/prefabs/GameClub4399GuideView'
    }
    public init(root: cc.Node) {
        super.init(root, false)

        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(GameClub4399GuildComp)
        this._btn_program = this.ResBase.getComponent("btn_program", CommonButtonComponent);
        this._btn_desktop = this.ResBase.getComponent("btn_desktop", CommonButtonComponent);


    }

    private _stopTimer() {
        if (this._timerOut) {
            clearInterval(this._timerOut)
            this._timerOut = undefined
        }
    }

    public initRunData(args?: any): void {
        this._stopTimer()
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)
        this._isAddDesk = false;
        this._isAddProgram = false
        if (!info || !data) return
        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []


        let rew: GameClub4399GuildCompData[] = []


        let aConfig: any[] = info.config[1]
        for (let i = 0; i < aConfig.length; i++) {
            let one = aConfig[i]
            let id = one[0];
            let rewards = one[2]
            let taskType = one[3]
            if (taskType == TaskSubType_Task_Enum.ActivityGameCommunityAddProcedure) {
                this._taskCode = id

                rewards.forEach((val) => {
                    let a: IEntityData = {
                        type: val[0],
                        code: val[1],
                        num: val[2]
                    }
                    let b: GameClub4399GuildCompData = {
                        itemInfo: a,
                        isShowGetNode: false,
                        isShowSpine: false,
                        btnFun: this._getReward.bind(this)
                    }
                    rew.push(b)
                })

                break
            }
        }


        for (let i = 0; i < tasks.length; i++) {
            let one = tasks[i]
            if (one.taskSubType == TaskSubType_Task_Enum.ActivityGameCommunityAddProcedure && this._taskCode == one.code) {

                this._btn_desktop.string = '添加桌面'
                this._btn_program.string = '添加小程序'
                let isShowGet = one.targeted
                if (one.targeted) {
                    //已经领取
                    this._btn_desktop.string = '已添加桌面'
                    this._btn_program.string = '已添加小程序'
                    this._isAddDesk = true;
                    this._isAddProgram = true
                }
                else {
                    if (one.key > 0) {
                        this._btn_program.string = '已添加小程序'
                        this._isAddProgram = true
                    }
                    let isDesk: any = UserCacheMgr.Ins.getTodayData('isAddToDesk4399');
                    if (isDesk && isDesk.data) {
                        this._btn_desktop.string = '已添加桌面'
                        this._isAddDesk = true;
                    }
                }

                if (this._isAddDesk) {
                    this._btn_desktop.color = BTN_COLOR.GRAY
                }
                else {
                    this._btn_desktop.color = BTN_COLOR.YELLOW
                }

                if (this._isAddProgram) {
                    this._btn_program.color = BTN_COLOR.GRAY
                }
                else {
                    this._btn_program.color = BTN_COLOR.YELLOW
                }

                let isShowSpine = false;
                if (!isShowGet && this._isAddDesk && this._isAddProgram) {
                    isShowSpine = true
                }
                rew.forEach((a) => {
                    a.isShowGetNode = isShowGet;
                    a.isShowSpine = isShowSpine
                })
                this._gp_rewards.dataProvider = rew
                break
            }
        }
    }



    addEvents() {

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)


        this._btn_desktop.addListener(BtnEventType.OnTouchEnd, this.confirmDesk, this)

        this._btn_program.addListener(BtnEventType.OnTouchEnd, this.confirmProgram, this)


    }
    removeEvents() {
        this._stopTimer()

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        this._btn_desktop.removeListener(BtnEventType.OnTouchEnd, this.confirmDesk, this)
        this._btn_program.removeListener(BtnEventType.OnTouchEnd, this.confirmProgram, this)

    }

    private _getReward() {


        ActivityModule.Ins.getCommonReward({
            code: this._code,
            jsonArgs: JSON.stringify({
                code: this._taskCode
            })
        })

    }

    private confirmProgram() {
        if (this._isAddProgram) {
            PopMgr.Ins.show('已添加')
            return
        }

        SDKMgr.Ins.sdk.cmd({ type: 'checkIsAddedToMyMiniProgram' })
    }


    private confirmDesk() {
        if (this._isAddDesk) {
            PopMgr.Ins.show('已添加')
            return
        }
        if (this._timerOut) return
        this._timerOut = setTimeout(() => {
            this._btn_desktop.string = '已添加桌面'
            PopMgr.Ins.show('添加成功')
            this._btn_desktop.color = BTN_COLOR.GRAY
            UserCacheMgr.Ins.saveTodayData('isAddToDesk4399', { data: 1 })
            this._stopTimer()
        }, 2000);

    }

    private commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this._code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }

    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args && args[0]
        if (code == this._code) {
            this.initRunData()
        }
    }

    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }

}
