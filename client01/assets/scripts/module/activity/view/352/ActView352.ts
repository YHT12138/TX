
import { ListView } from "../../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView352ItemComp, ActView352ItemCompData } from "./ActView352ItemComp";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { CommonRewardPreviewView } from "../../../common/entites/view/CommonRewardPreviewView";
import { RewardList } from "../../../common/entites/base/RewardList";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";

export interface ActView352Config {
    code: number,
    targetNum: number,
    rewards: number[][]
}

export interface ActView352Data {
    code: number,
    key: number,
    targeted: boolean,
    taskSubType: number
}

@RefClass
export class ActView352 extends ActivityBaseView {
    private _topTips: GameLabel;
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

    private _curIndex: number = 0
    private _taskCode: number = undefined

    public init(root: cc.Node): void {
        super.init(root)
        this._topTips = this.ResBase.getComponent("topTips", GameLabel);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", GameLabel);
        this._ColorCostBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._name_use1 = this.ResBase.getComponent("name_use1", GameLabel);
        this._name_use2 = this.ResBase.getComponent("name_use2", GameLabel);
        this._bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", commonProgressBar);
        this._allProgressNum = this.ResBase.getComponent("allProgressNum", GameLabel);
        this._lbTips = this.ResBase.getComponent("lbTips", GameLabel);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(ActView352ItemComp)
        this._frame = this.ResBase.getComponent("frame", GameSprite);
        this._spine = this.ResBase.getComponent("spine", GameSpine);
        this._bg_1 = this.ResBase.getComponent("bg_1", GameSprite);
        this._someTips = this.ResBase.getComponent("someTips", cc.Label);
        this._lb_cost_num = this.ResBase.getComponent("lb_cost_num", GameLabel);
        this._item_receive = this.ResBase.getNode("item_receive");
    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/352/ActView352'
    }

    public updateView(params?: any): void {
        super.updateView(params)
        this._spine.node.scale = 1.3
        this._item_receive.active = false
        this.decorateTimer(this._lb_time)
        this._spine.node.active = false
        this._someTips.node.parent.opacity = 0
        let data = this.data;
        let info = this.info
        if (data && data.consumerRewardType) {
            this._topTips.node.opacity = 0
            this._curIndex = data.consumerRewardType - 1
            this._ColorCostBtn.node.active = false
        }
        else {
            //未选择
            this._topTips.node.opacity = 255
            this._ColorCostBtn.string = i18n('设置悬赏')
            this._ColorCostBtn.node.active = true
            this._curIndex = 0
        }
        let config = info.config[0]
        let list = []
        for (let i = 0; i < config.length; i++) {
            let iMainData = config[i]
            let type_use = iMainData[0];
            let cost = iMainData[2][0]
            let iData: IEntityData = {
                type: cost[0],
                code: cost[1]
            }
            let loader_1 = EntityDataLoader.Ins.getDataLoader(iData)
            let lock = false
            let isShowChooseFrame = false
            if (data && data.consumerRewardType) {
                //不等于的全部锁住
                lock = (data.consumerRewardType != type_use)
                isShowChooseFrame = !lock
            }
            else {
                isShowChooseFrame = i == this._curIndex
            }
            let useData: ActView352ItemCompData = {
                loader_1: loader_1,
                isShowLock: lock,
                isShowChooseFrame: isShowChooseFrame,
                clickCb: this.itemClickCb.bind(this),
                index: i
            }
            list.push(useData)
        }
        this._gp_rewards.dataProvider = list
        this.updateViewByIndex()
    }

    protected addEvents(): void {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_help.addListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._ColorCostBtn.addListener(BtnEventType.OnTouchTap, this.chooseTarget, this)
        this._frame.node.on(cc.Node.EventType.TOUCH_END, this.btnFun_get, this)
    }

    protected removeEvents(): void {
        super.removeEvents()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this)
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this.onBtnHelpTap, this)
        this._ColorCostBtn.removeListener(BtnEventType.OnTouchTap, this.chooseTarget, this)
        this._frame.node.off(cc.Node.EventType.TOUCH_END, this.btnFun_get, this)
    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            if (this.data && this.data.consumerRewardType) {
                this._curIndex = this.data.consumerRewardType - 1;
                this.updateProgress()
            }
            this.updateView()
        }
    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.View, vo)
    }

    /**设置悬赏 */
    chooseTarget() {
        let tips = ''
        if (this._curIndex == 0) {
            tips = i18n('<color=#EB2C0C>选拔</color>');
        }
        else if (this._curIndex == 1) {
            tips = i18n('<color=#EB2C0C>魂火</color>')
        }
        else if (this._curIndex == 2) {
            tips = i18n('<color=#EB2C0C>勾玉</color>')
        } else {
            // Error 数值超出理论范围
            console.error(`_curIndex = ${this._curIndex} 数值超出理论范围`);
        }

        let a = i18n('<color=#301E1B>是否设置</color>')
        let c = i18n('<color=#301E1B>为本轮悬赏</color>')

        let needTp: ICommonTipsDialogData = {
            commonTips: a + tips + c,
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ id: this._curIndex + 1 })
                    })
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, needTp)
    }

    itemClickCb(data: ActView352ItemCompData) {
        if (data.index == this._curIndex) return
        if (this.data && this.data.consumerRewardType) return
        let pre: ActView352ItemCompData = this._gp_rewards.dataProvider[this._curIndex];
        pre.isShowChooseFrame = false
        this._gp_rewards.updateOneItem(this._curIndex, pre)
        this._curIndex = data.index
        data.isShowChooseFrame = true
        this._gp_rewards.updateOneItem(this._curIndex, data)
        this.updateViewByIndex()
    }

    updateViewByIndex() {
        switch (this._curIndex) {
            case 0:
                this._name_use1.string = i18n('累计选拔');
                this._lbTips.string = i18n('选拔次数进度');
                this._bg_1.source = 'activity/ui/352/sjbz_bg_zmxs';
                break;
            case 1:
                this._name_use1.string = i18n('累计积分');
                this._lbTips.string = i18n('魂火积分进度');
                this._bg_1.source = 'activity/ui/352/sjbz_bg_sjxs';
                break;
            case 2:
                this._name_use1.string = i18n('勾玉消耗');
                this._lbTips.string = i18n('勾玉消耗进度');
                this._bg_1.source = 'activity/ui/352/sjbz_bg_dqxs';
                break;
            default:
                // Error 数值超出理论范围
                console.error(`_curIndex = ${this._curIndex} 数值超出理论范围`);
                break;
        }
        this.updateProgress();
    }

    updateProgress() {
        // this._ColorCostBtn.node.y = 527
        this._someTips.node.parent.opacity = 255
        NoticeMgr.Ins.removeNoticeImg(this._frame.node)
        this._item_receive.active = false
        if (this.data && this.data.consumerRewardType) {
            //更新进度和按钮
            let data_1 = this.data
            let targeted: ActView352Data[] = data_1.tasks
            let targetLength = Object.keys(targeted).length;
            let left = 0;
            let right = 0
            let actview352Config = this.getConfigByType(this.data.consumerRewardType)
            if (targetLength == 0) {
                //一个都没有完成
                let first = actview352Config.getValueByIndex(0);
                right = first.targetNum
                this._taskCode = first.code
            }
            else {
                let min = 99999999
                for (let i = 0; i < targeted.length; i++) {
                    let aa = targeted[i];
                    if (!aa.targeted) {
                        let config_aa = actview352Config.getValue(aa.code);
                        if (!config_aa) {
                            continue
                        }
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
            let maxCount = this.info.config[2][this._curIndex] ?? '配置有问题'
            this._lb_cost_num.string = i18n`已完成轮次:${curCount}/${maxCount}`
            if (curCount >= maxCount) {
                this._item_receive.active = true
                left = targeted[0].key;
                let config_aa = actview352Config.getValue(targeted[0].code);
                if (config_aa) {
                    right = config_aa.targetNum
                }

            }
            else {
                if (left != 0 && left >= right) {
                    this._spine.source = 'resources/spine/newui/ui_wupinkuang/ui_wupinkuang'
                    this._spine.node.active = true;
                    this._spine.play('ui_wupinkuang', true)
                    this._someTips.node.parent.opacity = 0
                    NoticeMgr.Ins.addNoticeImg(this._frame.node)
                }
            }
            this._allProgressNum.string = `${left}/${right}`
            this._bonus_points_pro_bar.maxValue = right
            this._bonus_points_pro_bar.curValue = left
            this._name_use2.string = data_1.totalGrade ?? 0

        }
        else {
            this._name_use2.string = '0'
            let config = this.getConfigByType(this._curIndex + 1)
            let aa = config.getValueByIndex(0)
            this._allProgressNum.string = `0/${aa.targetNum}`
            this._bonus_points_pro_bar.maxValue = 0
            this._bonus_points_pro_bar.curValue = 0
            this._spine.node.active = false

            let maxCount = this.info.config[2][this._curIndex] ?? '配置有问题'
            this._lb_cost_num.string = i18n`已完成轮次:0/${maxCount}`
        }

    }

    getConfigByType(consumerRewardType: number): Dictionary<number, ActView352Config> {
        let info = this.info
        let config = info.config[0][consumerRewardType - 1][1]
        let list = new Dictionary<number, ActView352Config>()
        config.forEach((value) => {
            let code = value[0];
            let targetNum = value[1][0];
            let rewards = value[2];
            let data: ActView352Config = {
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
        // if (!this.data || !this.data.consumerRewardType) {
        //     return
        // }
        if (this._spine.node.active) {
            ActivityModule.Ins.getCommonReward({
                code: this.code,
                jsonArgs: JSON.stringify({ code: 0 })
            })
        }
        else {
            if (this._item_receive.active) {
                PopMgr.Ins.show(i18n('悬赏进度已达最大值，奖励已经全部领取'))
                return
            }
            // PopMgr.Ins.show(i18n`未满足条件`)
            // return
            let config = this.getConfigByType(this._curIndex + 1)
            let aa = config.getValueByIndex(0)
            let rewardList = new RewardList()
            aa.rewards.forEach((vo) => {
                let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: vo[0], code: vo[1], num: vo[2] })
                if (loaderInfo) {
                    rewardList.addEntity(loaderInfo)
                }
            })
            UIMgr.Ins.open(CommonRewardPreviewView, UILayerType.View, { entityList: rewardList })
        }
    }





}