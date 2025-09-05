import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { CommonModule } from "../../common/CommonModule";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { LuckyTableItemComp, LuckyTableItemCompData } from "./LuckyTableItemComp";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { GameSpine } from "../../../extension/game/GameSpine";
import { ICommonRewardData } from "../../common/entites/view/ICommonRewardData";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { MsgUtils } from "../../../core/utils/MsgUtils";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { GameLabel } from "../../../extension/game/GameLabel";

@RefClass
export class ActView22 extends ActivityBaseView {
    // 奖励节点的坐标
    private _posList: cc.Node[] = []

    private _luckyTableItem_creator: cc.Node;
    private _reward_parent: cc.Node;
    private _car: cc.Node;
    private _costClickNode: GameButton;
    private _costHasNum: cc.Label;
    private img_cost: GameSprite;
    private _lb_time_Lucky: cc.Label;
    private _btn_help: CommonButtonComponent;

    private btn_center: GameButton;

    /**车跑圈 */
    private _tween1: cc.Tween = undefined

    private _btnRun1: ColorCostBtnComponent;
    private _btnRun10: ColorCostBtnComponent;

    //动作进行时，挡住全部的点击
    private _blockNode: cc.Node;

    /**特效播放列表（奖励列表）123456*/
    private _tempPool = []

    //节点池子
    private _NodePool = new List<cc.Node>();
    //comp字典
    private _CompDic = new Dictionary<number, LuckyTableItemComp>();

    private _timer_lucky: NodeJS.Timer = undefined
    //存放奖励，动画结束显示
    private _entityList = new List();

    private _actCost = undefined
    private _actConfig = undefined

    private _skipPlay: boolean = false;
    private _toggle_skip: cc.Toggle;

    private _effect1: cc.Node[];
    private _effect2: cc.Node[];
    private _effect0: GameSpine;
    private _tips_1: GameLabel;

    //保底显示
    private satrCollectNode: GameSprite;
    private allProgressNum: cc.Label;
    private bonus_points_pro_bar: cc.ProgressBar;
    private progressNode: GameButton;

    public init(root: cc.Node): void {
        super.init(root)
        this.initPosList();
        this._luckyTableItem_creator = this.ResBase.getNode("luckyTableItem");
        this._reward_parent = this.ResBase.getNode("reward_parent");
        this._car = this.ResBase.getNode("car");
        this._btnRun1 = this.ResBase.getComponent("btnRun1", ColorCostBtnComponent);
        this._btnRun10 = this.ResBase.getComponent("btnRun10", ColorCostBtnComponent);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._btn_help.string = i18n("说明");
        this._blockNode = this.ResBase.getNode("blockNode");
        this._costClickNode = this.ResBase.getComponent("costClickNode", GameButton);
        this.img_cost = this.ResBase.getComponent("img_cost", GameSprite);
        this._costHasNum = this.ResBase.getComponent("costHasNum", cc.Label);
        this._lb_time_Lucky = this.ResBase.getComponent("lb_time", cc.Label);
        this.btn_center = this.ResBase.getComponent("btn_center", GameButton);

        this._effect1 = []
        this._effect1.push(this.ResBase.getNode("effect1"))
        this._effect2 = []
        this._effect2.push(this.ResBase.getNode("effect2"))
        this._effect0 = this.ResBase.getComponent("spine0", GameSpine);

        this.progressNode = this.ResBase.getComponent("progressNode", GameButton);
        this.satrCollectNode = this.ResBase.getComponent("satrCollectNode", GameSprite);
        this.allProgressNum = this.ResBase.getComponent("allProgressNum", cc.Label);
        this.bonus_points_pro_bar = this.ResBase.getComponent("bonus_points_pro_bar", cc.ProgressBar);
        this._tips_1 = this.ResBase.getComponent("tips_1", GameLabel);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);

        this.initEffectByPos();
    }

    private initPosList() {
        this._posList.push(this.ResBase.getNode("pos_1"));
        this._posList.push(this.ResBase.getNode("pos_2"));
        this._posList.push(this.ResBase.getNode("pos_3"));
        this._posList.push(this.ResBase.getNode("pos_4"));
        this._posList.push(this.ResBase.getNode("pos_5"));
        this._posList.push(this.ResBase.getNode("pos_6"));
        this._posList.push(this.ResBase.getNode("pos_7"));
        this._posList.push(this.ResBase.getNode("pos_8"));
        this._posList.push(this.ResBase.getNode("pos_9"));
        this._posList.push(this.ResBase.getNode("pos_10"));
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/Actview22'
    }

    public updateView(args: any): void {
        super.updateView(args);

        // let data = ActivityModule.Ins.getData(this.code);

        let info = ActivityModule.Ins.getInfo(this.code);
        let content = JSON.parse(info.content)
        this._actConfig = content[1];
        this._actCost = content[0][0]


        this.creatorAllRewards()

        this.resetData()

        this.decorateTimer_lucky()
        this.updateCost()
        this.updateBtn()
        this.updateProcress();
        this._tips_1.string = this.code == 22 ? i18n('活动期间挂机掉落将获得活动道具') : i18n('活动期间挂机掉落将获得活动道具')
    }



    decorateTimer_lucky() {
        if (this._timer_lucky) {
            clearInterval(this._timer_lucky)
            this._timer_lucky = undefined
        }
        let endDt = ActivityModule.Ins.getActivityEndDt(this.code)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        this._lb_time_Lucky.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        this._timer_lucky = setInterval(() => {
            leftTime--
            this._lb_time_Lucky.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        }, 1000)

    }

    stopTimer_lucky() {
        if (this._timer_lucky) {
            clearInterval(this._timer_lucky)
            this._timer_lucky = undefined
        }
    }

    addEvents() {
        super.addEvents()
        this._btnRun1.addListener(BtnEventType.OnTouchTap, this.btn1Tab, this)
        this._btnRun10.addListener(BtnEventType.OnTouchTap, this.btn10Tap, this)

        this._costClickNode.addListener(BtnEventType.OnTouchTap, this.showGetWay, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);


        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_view, this)

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.restoreAllChoose, this)

        this.btn_center.addListener(BtnEventType.OnTouchEnd, this.onBtnCenter, this);
        this.progressNode.addListener(BtnEventType.OnTouchEnd, this.onBtnCenter, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updatePro, this);
    }

    removeEvents() {
        super.removeEvents()
        this._btnRun1.removeListener(BtnEventType.OnTouchTap, this.btn1Tab, this)
        this._btnRun10.removeListener(BtnEventType.OnTouchTap, this.btn10Tap, this)

        this._costClickNode.removeListener(BtnEventType.OnTouchTap, this.showGetWay, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_view, this);

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.restoreAllChoose, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        this.btn_center.removeListener(BtnEventType.OnTouchEnd, this.onBtnCenter, this);
        this.progressNode.removeListener(BtnEventType.OnTouchEnd, this.onBtnCenter, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updatePro, this);
        this.stopTimer_lucky()
        this.resetData()
    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }


    onBtnCenter() {
        let itemInfo = this._actConfig[10][2][0]

        let loader = EntityDataLoader.Ins.getDataLoader({ type: itemInfo[0], code: itemInfo[1], num: itemInfo[2] });

        loader.showDetails(EntityActionType.Detial);
    }

    public commonOperationHandle_view(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        //处理奖励和消耗，但是不显示
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);

        this._tempPool = []
        let bingo = JSON.parse(args[1].info).bingo
        this._tempPool = bingo
        let costPool = this._actConfig

        this._entityList.clear();

        bingo.forEach((value, index) => {
            for (let i = 0; i < costPool.length; i++) {
                let info = costPool[i];
                if (info[0] == value) {
                    this._entityList.push(info[2])
                }
            }
        })

        if (this._skipPlay) {
            this.runCarToTarget()
        } else {
            //奖励列表对应的顺序存起来
            let times = JSON.parse(args[0][0].jsonArgs)?.times
            if (times) {
                if (times == 1) {
                    this.btnTab1CallBcck()
                }
                else {
                    this.btnTab10CallBack()
                }
            }
        }

        this.updateCost()

        if (this.getCostLoader().hasNum < 10) {
            this.updateBtn()
        }
        // this.updateProcress();
    }

    /**拿道具loader */
    getCostLoader() {
        let type = this._actCost[0]
        let code = this._actCost[1]

        let data: IEntityData = {
            type: type,
            code: code
        }
        let loader = EntityDataLoader.Ins.getDataLoader(data)
        return loader
    }


    showGetWay() {
        let loader = this.getCostLoader()
        loader.showDetails(EntityActionType.Detial)
    }

    updateCost() {
        let loader = this.getCostLoader()
        this._costHasNum.string = JSON.stringify(loader.hasNum);
        this.img_cost.source = loader.icon;
    }

    updateBtn() {
        let type = this._actCost[0]
        let code = this._actCost[1]
        let num = this._actCost[2]

        let data: IEntityData = {
            type: type,
            code: code,
            num: num
        }
        this._btnRun1.cost = data

        let data1: IEntityData = {
            type: type,
            code: code,
            num: num * 10
        }
        this._btnRun10.cost = data1


    }


    updatePro(source: any, args: any[]) {
        let code = args && args[0]
        if (code == this.code) {
            this.updateProcress()
        }
    }

    updateProcress() {

        if (this._actConfig) {

            let itemLine = this._actConfig[this._actConfig.length - 1];
            let k = this.data.hTimes || 0;
            let x = itemLine[3] || 2;
            k = k % x;
            this.allProgressNum.string = `${k}/${x}`;
            this.bonus_points_pro_bar.progress = k / x;


            let item = itemLine[2][0];
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(item[0], item[1]);
            this.satrCollectNode.source = loader.icon;
        }


    }

    /**奖励界面关闭后-隐藏选中-并且关闭点击屏蔽 */
    restoreAllChoose() {

        this.unblockClick()
    }



    //抽一次
    btn1Tab() {
        let loader = this.getCostLoader()

        if (loader.hasNum >= 1) {
            this.optcmd(1);
        }
        else {
            PopMgr.Ins.show(i18n('道具不足'))
        }

    }
    //抽10次
    btn10Tap() {
        let loader = this.getCostLoader()
        if (loader.hasNum >= 10) {
            this.optcmd(10);
        }
        else {
            PopMgr.Ins.show(i18n('道具不足'))
        }

    }


    private optcmd(num: number) {
        if (num > 0) {
            let actData: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ times: num })
            }
            ActivityModule.Ins.doCommonOperation(actData)
        } else {
            MsgUtils.Ins.addMidMsg(i18n("数量不足"));
        }
    }


    /**跑一次回调 */
    btnTab1CallBcck() {
        this._blockNode.active = true
        this.runOneFunc()
        //全屏关闭点击放在后面一点发
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
    }

    /**跑10次回调 */
    btnTab10CallBack() {
        this._blockNode.active = true
        this.runOneFunc()
        //全屏关闭点击放在后面一点发
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)

    }


    //特效播放间隔
    private _playInterval = 0.3;
    private _code2Index = {}

    private initEffectByPos() {
        for (let i = 0; i < this._posList.length; i++) {
            if (i > 0) {
                this._effect1[i] = cc.instantiate(this._effect1[0])
                this._effect1[i].parent = this._effect1[0].parent;
            }
            this._effect1[i].opacity = 0;
        }

        this._effect2[0].opacity = 0;
        this._effect0.node.opacity = 0;
    }


    /**跑圈函数 */
    runOneFunc() {
        let delay = 1.3;

        if (this._toggle_skip.isChecked) {
            this.runCarToTarget()
            return
        }
        
        //播放基础特效
        this._effect0.node.opacity = 255;
        if (this._effect0.isLoaded) {
            this._effect0.play(this._effect0.animation, false, true);
        } else {
            this._effect0.setLoadCompletedHandle(() => {
                this._effect0.setLoadCompletedHandle(null);
                this._effect0.play(this._effect0.animation, false, true);
            });
        }

        for (let i = 0; i < this._entityList.length; i++) {
            let r = this._entityList[i];
            let code = r[0][1];
            let index = this._code2Index[code];
            // index = index> 4 ? 10: index;
            let node;
            if (index < 10) {
                node = this._effect1[i];
            } else {
                node = this._effect2[0];
            }

            let tween;
            if (node) {
                node.position = this._posList[index].position;
                tween = cc.tween(node)
                    .delay(delay)
                    .call(() => {
                        node.opacity = 255;
                        for (let kk = 0; kk < node.children.length; kk++) {
                            let c = node.children[kk];
                            let spine = c.getComponent(GameSpine);
                            spine.play(spine.animation, false, true);
                        }
                    })
                    .delay(0.6)
                    .call(() => {
                        node.opacity = 0;
                    })
                    ;
            }

            if (tween) {
                if (i == this._entityList.length - 1) {
                    tween.call(() => {
                        this.runCarToTarget()
                    })
                }
                tween.start()
            }

            if (index < 10) {
                delay += this._playInterval
            } else {
                delay += 1.4;
            }

            // console.log("结果", r);
        }


    }

    /**跑向终点运动 */
    runCarToTarget() {

        this._effect0.node.opacity = 0;
        //打开奖励界面
        let tempList = new RewardList()
        this._entityList.forEach((value) => {
            let type = value[0][0]
            let code = value[0][1]
            let num = value[0][2]
            let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: type, code: code, num: num })
            if (loaderInfo) {
                tempList.addEntity(loaderInfo);
            }
        })
        let a = setTimeout(() => {

            let code = this._actCost[1];
            let viewData: ICommonRewardData = {
                entityList: tempList,
                mulConfig: {
                    toggleTag: "actView22",
                    toggleChangedCallBakc: this.onTick.bind(this),
                    getCost1: () => {
                        return undefined;
                    },
                    getCost2() {
                        return undefined;
                    },
                    getTip1: () => {
                        return i18n("寻宝1次");
                    },
                    getTip2: () => {
                        let itemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
                        if (itemLoader.hasNum > 0) {
                            return itemLoader.hasNum > 10 ? i18n`寻宝10次` : i18n`寻宝${itemLoader.hasNum}次`;
                        } else {
                            return;
                        }
                    },
                    confirmHandle: this.onClickAuto.bind(this)
                }
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
            clearTimeout(a);
            a = undefined
        }, 45)
    }
    private onTick(isChecked: boolean) {
        this._skipPlay = isChecked;
    }

    private onClickAuto(num: number) {

        let code = this._actCost[1];
        let itemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, code);
        let useNum = 0;
        if (num <= itemLoader.hasNum) {
            useNum = num;
        } else if (itemLoader.hasNum > 10) {
            useNum = 10;
        } else {
            useNum = itemLoader.hasNum == 0 ? 0 : itemLoader.hasNum;
        }

        if (useNum > 0) {
            this.optcmd(useNum);
        }

        let loaclData = (UserCacheMgr.Ins.getData("actView22") as List<boolean>) || new List();
        let localToggleState = loaclData[0];
        this._skipPlay = localToggleState

        UIMgr.Ins.close(CommonRewardView);
    }

    //解除屏蔽点击
    unblockClick() {
        if (this._blockNode) {
            this._blockNode.active = false;
        }
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
    }

    /**创建奖励 */
    creatorAllRewards() {
        for (let i = 0; i < this._posList.length; i++) {
            let comp = this._CompDic.getValue(i);
            if (!comp) {
                let node = cc.instantiate(this._luckyTableItem_creator);
                comp = node.getComponent(LuckyTableItemComp);
                this._NodePool.push(node);
                this._CompDic.setValue(i, comp);
                //将位置设置
                node.parent = this._posList[i];
                node.position = new cc.Vec3(0, 20, 0);
            }

            let itemInfo = this._actConfig[i][2][0]

            this._code2Index[itemInfo[1]] = i;
            let data: LuckyTableItemCompData = {
                info: {
                    type: itemInfo[0],
                    code: itemInfo[1],
                    num: itemInfo[2]
                },
                index: i + 1
            }
            comp.data = data
        }
        let itemInfo = this._actConfig[10][2][0]
        this._code2Index[itemInfo[1]] = 10;

    }
    /**销毁重置全部数据 */
    public destroy(): void {
        this.resetData();
        this.clearAllAllRewardNode()
        super.destroy();

    }
    /**重置数据(不清空创建的节点) */
    resetData() {


        //车放在第11
        if (this._blockNode) {
            this._blockNode.active = false
        }

        this.stop1()
        this.restoreAllChoose()
    }

    /**重置动作 */
    stop1() {
        if (this._tween1) {
            this._tween1.stop();
            this._tween1 = undefined
        }
    }
    /**清空创建的节点 */
    clearAllAllRewardNode() {

        {
            if (this._reward_parent) {
                this._reward_parent.children.forEach((value) => {
                    value.removeFromParent();
                    this._NodePool.push(value);
                });
            }

            this._NodePool.forEach((value) => {
                value.destroy();
            });
            this._NodePool.clear();
            this._CompDic.clear();
        }
    }

}