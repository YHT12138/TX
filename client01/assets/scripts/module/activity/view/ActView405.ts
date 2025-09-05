/*
 * @Author: yg
 * @Date: 2023/07/27
 * @Description: 开服排名配套悬赏活动搬运
 */

import { ListView } from "../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { ActView405RewardItem, IActView405RewardItemData } from "./ActView405RewardItem";

export interface ActView405Config {
    code: number,
    targetNum: number,
    rewards: number[][]
}

export interface ActView405Data {
    code: number,
    key: number,
    targeted: boolean,
    taskSubType: number
}

@RefClass
export class ActView405 extends ActivityBaseView {
    private _someTips: cc.Label;

    private _btn_help: CommonButtonComponent;
    private _lb_time: GameLabel;
    private _spine: GameSpine;

    private _ColorCostBtn: CommonButtonComponent;
    private _bg_1: GameSprite;

    private _name_use1: GameLabel;
    private _name_use2: GameLabel;
    private _bonus_points_pro_bar: commonProgressBar;
    private _lb_cost_num: GameLabel;

    private _allProgressNum: GameLabel;
    private _lbTips: GameLabel;
    private _gp_rewards: ListView;
    private _frame: GameSprite;
    private _item_receive: cc.Node;

    private _canGetReward: boolean = false
    private _taskCode: number = 0

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView405";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._ColorCostBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._name_use1 = this.ResBase.getComponent("name_use1", GameLabel);
        this._name_use2 = this.ResBase.getComponent("name_use2", GameLabel);
        this._bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", commonProgressBar);
        this._allProgressNum = this.ResBase.getComponent("allProgressNum", GameLabel);
        this._lbTips = this.ResBase.getComponent("lbTips", GameLabel);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(ActView405RewardItem)
        this._frame = this.ResBase.getComponent("frame", GameSprite);
        this._spine = this.ResBase.getComponent("spine", GameSpine);
        this._bg_1 = this.ResBase.getComponent("bg_1", GameSprite);
        this._someTips = this.ResBase.getComponent("someTips", cc.Label);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", GameLabel);
        this._item_receive = this.ResBase.getNode("item_receive");
    }

    protected addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._ColorCostBtn.addListener(BtnEventType.OnTouchTap, this.btnFun_get, this)
        
    }

    protected removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._ColorCostBtn.removeListener(BtnEventType.OnTouchTap, this.btnFun_get, this)
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._item_receive.active = false
        this.decorateTimer(this._lb_time)
        let data = this.data;
        let info = this.info
        let list: IActView405RewardItemData[] = []
        let config = this.getConfigByType(0)
        let datacfg = config.getValueByIndex(0)
        datacfg.rewards.forEach(data => {
            list.push({
                type: data[0],
                code: data[1],
                num: data[2]
            })
        })
        let content = JSON.parse(info.content)
        this._lbTips.string = i18n(content[1][0][9])
        this._name_use1.string =  i18n(content[1][0][8])
        this._bg_1.source = i18n('activity/ui/405/'+content[1][0][6])
        this._gp_rewards.dataProvider = list
        this.updateProgress()
    }

    public onDataUpdate(source: any, args: any[]) {
        this.updateProgress()
        this.updateView()
    }

    updateProgress() {
        this._ColorCostBtn.node.getChildByName('red_point').active = false
        this._item_receive.active = false
        this._canGetReward = false
        if (this.data && this.data.consumerRewardType) {
            //更新进度和按钮
            let data_1 = this.data
            let targeted: ActView405Data[] = data_1.tasks
            let targetLength = Object.keys(targeted).length;
            let left = 0;
            let right = 0
            let ActView405Config = this.getConfigByType(this.data.consumerRewardType)
            if (targetLength == 0) {
                //一个都没有完成
                let first = ActView405Config.getValueByIndex(0);
                right = first.targetNum
                this._taskCode = first.code
            }
            else {
                let min = 99999999
                for (let i = 0; i < targeted.length; i++) {
                    let aa = targeted[i];
                    if (!aa.targeted) {
                        let config_aa = ActView405Config.getValue(aa.code);
                        if (config_aa.targetNum < min) {
                            min = config_aa.targetNum
                            this._taskCode = aa.code;
                            left = aa.key;
                            right = config_aa.targetNum
                        }
                    }
                }
            }
            let curCount = data_1.roundNum ?? 0
            let maxCount = this.info.config[2][0] ?? i18n('配置有问题')
            this._lb_cost_num.string = i18n`完成轮次:${curCount}/${maxCount}`
            if (curCount >= maxCount) {
                this._item_receive.active = true
                this._ColorCostBtn.node.active = false
                left = targeted[0].key;
                let config_aa = ActView405Config.getValue(targeted[0].code);
                right = config_aa.targetNum
            }
            else {
                this._ColorCostBtn.node.active = true
                if (left != 0 && left >= right) {
                    this._canGetReward = true
                    this._ColorCostBtn.label.string = i18n('领取奖励')
                    this._ColorCostBtn.node.getChildByName('red_point').active = true
                } else {
                    this._ColorCostBtn.label.string = i18n('立即前往')
                }
            }
            this._allProgressNum.string = `${left}/${right}`
            this._bonus_points_pro_bar.maxValue = right
            this._bonus_points_pro_bar.curValue = left
            this._name_use2.string = data_1.totalGrade ?? 0

        }
        else {
            this._name_use2.string = '0'
            let config = this.getConfigByType(0)
            let aa = config.getValueByIndex(0)
            this._allProgressNum.string = `0/${aa.targetNum}`
            this._bonus_points_pro_bar.maxValue = 0
            this._bonus_points_pro_bar.curValue = 0
        }

    }

    getConfigByType(consumerRewardType: number): Dictionary<number, ActView405Config> {
        let info = this.info
        let config = info.config[0][0][1]
        let list = new Dictionary<number, ActView405Config>()
        config.forEach((value) => {
            let code = value[0];
            let targetNum = value[1][0];
            let rewards = value[2];
            let data: ActView405Config = {
                code: code,
                targetNum: targetNum,
                rewards: rewards
            }
            list.add(code, data)
        })
        return list
    }

    /**领取奖励 */
    btnFun_get() {
        if (this._canGetReward) {
            ActivityModule.Ins.getCommonReward({
                code: this.code,
                jsonArgs: JSON.stringify({ code: 0 })
            })
        } else {
            let content = JSON.parse(this.info.content)
            let moduleId = content[1][0][5]
            JumpMgr.Ins.jumpTo(moduleId)
        }
    }
}