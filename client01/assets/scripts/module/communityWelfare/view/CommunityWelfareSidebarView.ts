import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { TaskSubType_Task_Enum } from "../../../proxy/proto/TaskProto";
import { ActivityModule } from "../../activity/ActivityModule";
import { ActivityModuleEventType } from "../../activity/types/ActivityModuleEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { IEntityData } from "../../common/entites/base/IEntityData";


@RefClass
export class CommunityWelfareSidebarView extends BaseView {

    private _ColorBtn: CommonButtonComponent;

    private _list_reawrds: ListView;
    private _code = EActivityType_Activity_Enum.GameCommunityTask

    private _taskAndState: { code: number, state: REWARD_STATUS } = {
        code: undefined,
        state: undefined
    }

    public constructor() {
        super()
        this.skinName = 'communityWelfare/prefabs/CommunityWelfareSidebarView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._list_reawrds = this.ResBase.getComponent("list_reawrds", ListView);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._list_reawrds.setItemComponent(BaseItem)

    }


    public initRunData(args?: any): void {
        let info = ActivityModule.Ins.getInfo(this._code)
        let data = ActivityModule.Ins.getData(this._code)

        if (!info || !data) return;
        this._taskAndState.code = undefined;
        this._taskAndState.state = undefined;


        let tasks: {
            taskSubType: number,
            targeted: boolean,
            code: number,
            dt: boolean,
            key: number,
        }[] = data.tasks || []

        let rew: IEntityData[] = []

        let config = info.config
        for (let index in config[1]) {
            let item = config[1][index]
            let subType = item[3]
            if (subType == TaskSubType_Task_Enum.ActivityOpenSidebar) {
                let code = item[0]
                let condition = item[1]
                let rewards: number[][] = item[2]
                let key = 0
                tasks.length && tasks.forEach(e => {
                    if (e.taskSubType == subType) {
                        key = e.key
                    }
                })
                let status = REWARD_STATUS.UNAVAILABLE
                if (key >= condition[0])
                    status = REWARD_STATUS.AVAILABLE
                if (tasks.length && tasks.findIndex(e => {
                    return e.taskSubType == subType && e.code == code && e.targeted
                }) >= 0) {
                    status = REWARD_STATUS.RECEIVED
                }
                rewards.forEach((ccc) => {
                    let ddd: IEntityData = {
                        type: ccc[0],
                        code: ccc[1],
                        num: ccc[2],
                    }
                    rew.push(ddd)
                })
                this._taskAndState.state = status;
                this._taskAndState.code = code;
                break
            }
        }
        this._list_reawrds.dataProvider = rew;
        if (this._taskAndState.state) {
            this._ColorBtn.node.active = true;
            if (this._taskAndState.state == REWARD_STATUS.UNAVAILABLE) {
                this._ColorBtn.string = '去侧边栏';
            }
            else if (this._taskAndState.state == REWARD_STATUS.RECEIVED) {
                this._ColorBtn.string = '已领取';
            }
            else if (this._taskAndState.state == REWARD_STATUS.AVAILABLE) {
                this._ColorBtn.string = '领取';
            }
        }
        else {
            this._ColorBtn.node.active = false;
        }
    }


    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._click, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
    }

    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }
    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._click, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataChange, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
    }
    private _onDataChange(source: ActivityModule, args: any[]) {
        let code = args && args[0]
        if (code == this._code) {
            this.initRunData()
        }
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

    private _click() {
        if (this._taskAndState.state == REWARD_STATUS.UNAVAILABLE) {
            SDKMgr.Ins.sdk.cmd({ type: 'navigateToScene' });
        }
        else if (this._taskAndState.state == REWARD_STATUS.RECEIVED) {
            PopMgr.Ins.show('已领取')
        }
        else if (this._taskAndState.state == REWARD_STATUS.AVAILABLE) {
            ActivityModule.Ins.getCommonReward({
                code: this._code,
                jsonArgs: JSON.stringify({
                    code: this._taskAndState.code
                })
            })
        }

    }

}
