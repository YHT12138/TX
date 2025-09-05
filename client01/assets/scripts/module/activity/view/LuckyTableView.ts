import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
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
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { LuckyTableItemComp, LuckyTableItemCompData } from "./LuckyTableItemComp";
import { LuckyTableItemPos, LuckyTableItemPos_runWay, luckyTable_arrow } from "./LuckyTableItemPos";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ICommonRewardData } from "../../common/entites/view/ICommonRewardData";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { GameSpine } from "../../../extension/game/GameSpine";

//跑道1234对应-- 左边，上，右边，下
//跑道终点1234对应 --左上角，右上角，右下角，左下角

// 单抽时车速
const carSpeed_One = 350;
// 十连抽时车速
const carSpeed_Ten = 800;

@RefClass
export class LuckyTableView extends ActivityBasePanel {
    private _luckyTableItem_creator: cc.Node;
    private _reward_parent: cc.Node;
    private _car: cc.Node;
    private _carSpine: GameSpine;
    private _costClickNode: GameButton;
    private _arrowParent: cc.Node;
    private _arrow_creator: GameSprite;

    private _costHasNum: cc.Label;
    private _lb_time_Lucky: cc.Label;
    private _btn_help: CommonButtonComponent;

    private _toggle_skip: cc.Toggle;

    /**车跑圈 */
    private _tween1: cc.Tween = undefined

    private _btnRun1: ColorCostBtnComponent;
    private _btnRun10: ColorCostBtnComponent;

    // 跑道四个角的坐标，用于 car 节点位置更新
    private readonly _pos_1: cc.Vec3 = new cc.Vec3(-150, 244)
    private readonly _pos_2: cc.Vec3 = new cc.Vec3(150, 244)
    private readonly _pos_3: cc.Vec3 = new cc.Vec3(150, -75)
    private readonly _pos_4: cc.Vec3 = new cc.Vec3(-169, -75)

    // 车原始坐标
    private _car_original_pos: cc.Vec3 = undefined

    // 车所在跑道序号，默认为1，范围为 [1,4]
    private _curCarInRunNum: number = 1;

    //车的前进点
    private _car_pos_1: cc.Vec3 = undefined
    private _car_pos_2: cc.Vec3 = undefined
    private _car_pos_3: cc.Vec3 = undefined
    private _car_pos_4: cc.Vec3 = undefined

    //车速
    private _car_speed: number = 200

    //动作进行时，挡住全部的点击
    private _blockNode: cc.Node;

    /**基础圈数 */
    private _needRound: number = 1;
    private _hasRound: number = 0

    //经过的点数
    private _needPassPoint: number = 0
    private _hasPassPoint: number = 0
    private _needPassPosition = []

    //跑圈所需要的总时间
    private _needTime: number = 0

    /**特效播放列表（奖励列表）123456*/
    private _showSpineList: List<number> = new List<number>();
    private _tempPool = []

    //节点池子
    private _NodePool = new List<cc.Node>();
    //comp字典
    private _CompDic = new Dictionary<number, LuckyTableItemComp>();

    //箭头
    private _arrowNodes = new List<cc.Node>()
    private _arrowDic = new Dictionary<number, GameSprite>();
    /**箭头当前位置 (123456)*/
    private _curArrow: number = undefined

    private _timer_lucky: NodeJS.Timer = undefined
    //存放奖励，动画结束显示
    private _entityList = new List();

    private _actCost = undefined
    private _actConfig = undefined

    private _isFirst: boolean = false

    protected init(root: cc.Node): void {
        super.init(root)
        this._luckyTableItem_creator = this.ResBase.getNode("luckyTableItem");
        this._reward_parent = this.ResBase.getNode("reward_parent");
        this._car = this.ResBase.getNode("car");
        this._carSpine = this.ResBase.getComponent("car_spine", GameSpine);

        this._btnRun1 = this.ResBase.getComponent("btnRun1", ColorCostBtnComponent);
        this._btnRun10 = this.ResBase.getComponent("btnRun10", ColorCostBtnComponent);


        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._blockNode = this.ResBase.getNode("blockNode");

        this._costClickNode = this.ResBase.getComponent("costClickNode", GameButton);

        this._arrowParent = this.ResBase.getNode("arrowParent");
        this._arrow_creator = this.ResBase.getComponent("arrow_creator", GameSprite);
        this._costHasNum = this.ResBase.getComponent("costHasNum", cc.Label);
        this._lb_time_Lucky = this.ResBase.getComponent("lb_time", cc.Label);

        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        //默认不勾选
        this._toggle_skip.isChecked = false
        let loaclData = (UserCacheMgr.Ins.getData("ActView15_ToggleText") as List<boolean>) || new List();
        if (loaclData.length == 0) {
            //将数据存入
            loaclData.clear();
            loaclData.push(this._toggle_skip.isChecked);
            UserCacheMgr.Ins.saveData('ActView15_ToggleText', loaclData)
        }
        else {
            let localToggleState = loaclData[0];
            this._toggle_skip.isChecked = localToggleState
        }

        this._isFirst = true

        // 初始化动画
        this.carStop();
    }

    public constructor () {
        super();
        this.skinName = 'activity/prefabs/views/luckyTableView'

        this.useDefaultAnimation = false
    }

    public updateView(args: any): void {
        super.updateView(args)
        if (this._isFirst) {
            let info = ActivityModule.Ins.getInfo(this.code);
            let content = JSON.parse(info.content)
            this._actConfig = content[1];
            this._actCost = content[0][0]
            this.creatorAllRewards()
            this._isFirst = false
        }
        this.resetData()
        this.decorateTimer_lucky()
        this.updateCost()
        this.updateBtn()
    }

    decorateTimer_lucky() {
        if (this._timer_lucky) {
            clearInterval(this._timer_lucky)
            this._timer_lucky = undefined
        }
        let code = this.code
        let endDt = ActivityModule.Ins.getActivityEndDt(code)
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

        this._toggle_skip.node.on('toggle', this.toggleCallBack, this)

        // ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateCost, this);
    }

    removeEvents() {
        super.removeEvents()
        this._btnRun1.removeListener(BtnEventType.OnTouchTap, this.btn1Tab, this)
        this._btnRun10.removeListener(BtnEventType.OnTouchTap, this.btn10Tap, this)

        this._costClickNode.removeListener(BtnEventType.OnTouchTap, this.showGetWay, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_view, this);

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.restoreAllChoose, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._toggle_skip.node.off('toggle', this.toggleCallBack, this)

        // ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateCost, this);
        this.stopTimer_lucky()
        this.resetData()
    }

    toggleCallBack() {
        // let toggleState = this._toggle_skip.isChecked
        let loaclData = (UserCacheMgr.Ins.getData("ActView15_ToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();
        loaclData.push(this._toggle_skip.isChecked);
        UserCacheMgr.Ins.saveData('ActView15_ToggleText', loaclData)
    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    public commonOperationHandle_view(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        //处理奖励和消耗，但是不显示
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any> s2c).clientCost, false);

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

        //奖励列表对应的顺序存起来
        let times = JSON.parse(args[0][0].jsonArgs)?.times
        let isNeedAni = this._toggle_skip.isChecked
        if (times && !isNeedAni) {
            if (times == 1) {
                this.btnTab1CallBcck()
            }
            else {
                this.btnTab10CallBack()
            }
        }
        else {
            this.openCommonRewardView()
        }
        this.updateCost()

        if (this.getCostLoader().hasNum < 10) {
            this.updateBtn()
        }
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
        this._costHasNum.string = JSON.stringify(loader.hasNum)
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

    /**奖励界面关闭后-隐藏选中-并且关闭点击屏蔽 */
    restoreAllChoose() {
        this._showSpineList.forEach((value) => {
            let comp = this._CompDic.getValue(value - 1);
            comp?.hideCurChoose()
        })
        this.unblockClick()
    }

    //抽一次
    btn1Tab() {
        let loader = this.getCostLoader()

        if (loader.hasNum >= 1) {
            let actData: DoCommonOperation_Activity_C2S = {
                code: this.code,

                jsonArgs: JSON.stringify({ times: 1 })
            }
            ActivityModule.Ins.doCommonOperation(actData)
        }
        else {
            PopMgr.Ins.show(i18n('道具不足'))
        }
    }
    //抽10次
    btn10Tap() {
        let loader = this.getCostLoader()
        if (loader.hasNum >= 10) {
            let actData: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ times: 10 })
            }
            ActivityModule.Ins.doCommonOperation(actData)
        }
        else {
            PopMgr.Ins.show(i18n('道具不足'))
        }
    }

    /**跑一次回调 */
    btnTab1CallBcck() {
        this._blockNode.active = true
        this.resetRoundNum()

        this._car_speed = carSpeed_One;
        this._needRound = 1
        this._car_original_pos = this._car.position

        this._needTime += this._needRound * this.getOneCircleTime()

        //顺序存放

        this._tempPool.forEach((value) => {
            this._showSpineList.push(value)
        })

        this.getTotalPos()

        //时间结束--播放特效
        this.playEffect()
        this.arrowRunOne()
        this.runOneFunc()
    }

    /**跑10次回调 */
    btnTab10CallBack() {
        this._blockNode.active = true

        this.resetRoundNum()

        this._car_speed = carSpeed_Ten;
        this._needRound = 2
        this._car_original_pos = this._car.position

        this._needTime += this._needRound * this.getOneCircleTime()

        //顺序存放
        this._tempPool.forEach((value) => {
            this._showSpineList.push(value)
        })

        this.getTotalPos()

        this.playEffect()
        this.arrowRunOne()

        this.runOneFunc()
    }


    //时间间隔播放特效
    playEffect() {
        let handle = undefined
        let a = 0
        let max = this._showSpineList.length
        let time = this._needTime
        if (max > 1) {
            time = this._needTime / max
        }

        handle = setInterval(() => {
            if (a < max) {
                let index = this._showSpineList[a]
                let comp = this._CompDic.getValue(index - 1);
                comp?.chooseFunc()
                a++
            }
            else {
                clearInterval(handle)
                handle = undefined
            }

        }, time * 1000)
    }

    /**箭头跑圈函数 */
    arrowRunOne() {

        let showList = [];
        //基础圈数
        let start = this._curArrow
        for (let i = 0; i < this._needRound; i++) {
            for (let j = 0; j < 12; j++) {
                showList.push(start);
                start = start + 1 > 12 ? 1 : start + 1
            }
        }
        //基础圈到终点需要经过的点
        let itemInNum: number = this._showSpineList.get(this._showSpineList.length - 1)
        if (itemInNum != this._curArrow) {
            let a = this._curArrow
            let passArrow = itemInNum - this._curArrow > 0 ? itemInNum - this._curArrow : itemInNum - this._curArrow + 12;
            for (let i = 0; i < passArrow; i++) {
                a = a + 1 > 12 ? 1 : a + 1
                showList.push(start);
            }
        }

        let a = 0;
        let max = showList.length
        let time = this._needTime / max
        let handle = undefined

        // 第一个亮起
        let comp = this._arrowDic.getValue(this._curArrow - 1);
        comp.source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou1'

        handle = setInterval(() => {
            if (a < max) {
                //隐藏前一个
                let comp = this._arrowDic.getValue(this._curArrow - 1);
                comp.source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou2'

                this._curArrow = this._curArrow + 1 > 12 ? 1 : this._curArrow + 1
                let comp1 = this._arrowDic.getValue(this._curArrow - 1);
                comp1.source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou1'

                a++
            }
            else {
                clearInterval(handle);
                handle = undefined
            }
        }, time * 1000)

    }

    /**获取跑一圈需要的时间（所以速度要提前设置才是正确的） */
    getOneCircleTime() {
        let x1 = this._pos_1.x
        let y1 = this._pos_1.y

        let x2 = this._pos_3.x
        let y2 = this._pos_3.y


        let distance = 2 * Math.abs(x2 - x1) + 2 * Math.abs(y1 - y2)
        let speed = this._car_speed
        let time = distance / speed

        return time
    }
    /**每次跑圈前重置必需数据 */
    resetRoundNum() {
        this._hasRound = 0;
        this._needPassPoint = 0
        this._hasPassPoint = 0
        this._needPassPosition = []
        this._needTime = 0
        this._showSpineList.clear()
    }
    /**跑圈函数 */
    runOneFunc() {
        let runWayNum = this.getCarInRunNum()
        let nextNum = runWayNum
        //第一个点
        this.reseTargetPos()
        this._car_pos_1 = this[`_pos_${nextNum}`];
        // 当前所在跑道编号，计算路径（节点坐标列表）
        for (let i = 2; i < 5; i++) {
            nextNum = nextNum + 1 > 4 ? 1 : nextNum + 1;
            this[`_car_pos_${i}`] = this[`_pos_${nextNum}`];
        }
        this.stop1();
        let time1 = this.getTimeByPos(this._car_original_pos, this._car_pos_1)
        let time2 = this.getTimeByPos(this._car_pos_1, this._car_pos_2)
        let time3 = this.getTimeByPos(this._car_pos_2, this._car_pos_3)
        let time4 = this.getTimeByPos(this._car_pos_3, this._car_pos_4)
        let time5 = this.getTimeByPos(this._car_pos_4, this._car_original_pos)

        this.carRun();
        this._tween1 = cc.tween(this._car)
            .to(time1, { position: this._car_pos_1 })
            .call(() => {
                this.carTurn();
            })
            .to(time2, { position: this._car_pos_2 })
            .call(() => {
                this.carTurn();
            })
            .to(time3, { position: this._car_pos_3 })
            .call(() => {
                this.carTurn();
            })
            .to(time4, { position: this._car_pos_4 })
            .call(() => {
                this.carTurn();
            })
            .to(time5, { position: this._car_original_pos })
            .call(() => {
                this.carStop();

                this._hasRound++
                if (this._hasRound < this._needRound) {
                    this.runOneFunc()
                }
                else {
                    this.runCarToTarget()
                }
            })
            .start()
    }

    // 车转弯
    private carTurn() {
        // this._car.rotation += 90;

        // 人物 spine 特定位置水平翻转
        if (this._curCarInRunNum == 2) {
            this._car.scaleX = -1;
        }
        if (this._curCarInRunNum == 4) {
            this._car.scaleX = 1;
        }

        this._curCarInRunNum++;
        if (this._curCarInRunNum > 4) {
            this._curCarInRunNum -= 4;
        }
    }

    /**计算到最终点需要经过的点，并且计算整个小车运动需要的时间 */
    getTotalPos() {
        let itemInNum: number = this._showSpineList.get(this._showSpineList.length - 1)

        let carCurPos = this._car.position
        // 获取终点坐标
        let itemLastPos1111 = LuckyTableItemPos_runWay[itemInNum];
        let itemLastPos = new cc.Vec3(itemLastPos1111.x, itemLastPos1111.y)

        let runWayNum_car = this.getCarInRunNum();
        let runWayNum_item = this.getItemLastRunWay(itemInNum)

        let needPassNum = 4
        //找出2点之间需要经过的点

        if (runWayNum_car == runWayNum_item) {
            //相等的话，要么不经过，要么全经过
            if (runWayNum_car == 1) {
                if (itemLastPos.y >= carCurPos.y) {
                    needPassNum = 0
                }
            }
            else if (runWayNum_car == 2) {
                if (itemLastPos.x >= carCurPos.x) {
                    needPassNum = 0
                }
            }
            else if (runWayNum_car == 3) {
                if (itemLastPos.y <= carCurPos.y) {
                    needPassNum = 0
                }
            }
            else {
                if (itemLastPos.x <= carCurPos.x) {
                    needPassNum = 0
                }
            }
        }
        else {
            //不相等就相减
            needPassNum = runWayNum_item - runWayNum_car > 0 ? runWayNum_item - runWayNum_car : runWayNum_item - runWayNum_car + 4
        }

        //拐点加上终点
        this._needPassPoint = needPassNum + 1
        this._needPassPosition = []


        if (this._needPassPoint != 1) {
            let nextNum = runWayNum_car
            let tempPos1 = this[`_pos_${nextNum}`]
            this._needPassPosition.push(tempPos1);
            for (let i = 0; i < needPassNum - 1; i++) {
                nextNum = nextNum + 1 > 4 ? 1 : nextNum + 1;
                let tempPos = this[`_pos_${nextNum}`];
                this._needPassPosition.push(tempPos);
            }
        }

        this._needPassPosition.push(itemLastPos)



        //遍历比较

        let curPos_temp: cc.Vec3 = this._car_original_pos
        let nextPos_temp: cc.Vec3 = undefined

        this._needPassPosition.forEach((value) => {
            nextPos_temp = value
            let time = this.getTimeByPos(curPos_temp, nextPos_temp)
            this._needTime += time
            curPos_temp = nextPos_temp
        })
        //全屏关闭点击放在后面一点发
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)


        // //2手准备(防止出现bug直接卡死)
        // let a = setTimeout(() => {
        //     this._blockNode.active = false;
        //     ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
        //     clearTimeout(a);
        //     a = undefined
        // }, this._needTime * 1000)


    }
    /**跑向终点运动 */
    runCarToTarget() {
        this.stop1();
        this.reseTargetPos();
        let targetPos = this._needPassPosition[this._hasPassPoint];
        if (!targetPos) {
            return
        }

        let needRota = false
        for (let i = 1; i < 5; i++) {
            if (this[`_pos_${i}`] == targetPos) {
                needRota = true
                break
            }
        }
        let time = this.getTimeByPos(targetPos, this._car.position)

        this.carRun();
        this._tween1 = cc.tween(this._car)
            .to(time, { position: targetPos })
            .call(() => {
                this.carStop();

                if (needRota) {
                    // this._car.rotation += 90;
                    this.carTurn();
                }
                this._hasPassPoint++;
                if (this._hasPassPoint < this._needPassPoint) {
                    this.runCarToTarget()
                }
                else {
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

                    let viewData: ICommonRewardData = {
                        entityList: tempList,
                        mulConfig: {
                            toggleTag: 'ActView15_ToggleText',
                            getCost1: this.newCost1.bind(this),
                            getCost2: this.newCost10.bind(this),
                            getTip1: () => {
                                return i18n("再来一次");
                            },
                            getTip2: () => {
                                return i18n("再来十次");
                            },
                            getResourceBarData() {
                                return undefined;
                            },
                            confirmHandle: (num: number) => {
                                if (num > 1) {
                                    this.btn10Tap()
                                } else {
                                    this.btn1Tab()
                                }
                                UIMgr.Ins.close(CommonRewardView);
                            },
                            toggleChangedCallBakc: this.onTick.bind(this),

                        },

                    };

                    let a = setTimeout(() => {
                        UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
                        clearTimeout(a);
                        a = undefined
                    }, 45)


                }
            })
            .start()
    }

    newCost1(): IEntityDataLoader {
        //道具
        let info = ActivityModule.Ins.getInfo(this.code);
        let content = JSON.parse(info.content)

        let cost = content[0][0]

        let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: cost[0], code: cost[1], num: 1 });
        return itemInfo;
    }

    newCost10(): IEntityDataLoader {
        let info = ActivityModule.Ins.getInfo(this.code);
        let content = JSON.parse(info.content)

        let cost = content[0][0]

        let itemInfo = EntityDataLoader.Ins.getDataLoader({ type: cost[0], code: cost[1], num: 10 });

        return itemInfo;
    }

    openCommonRewardView() {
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

        let viewData: ICommonRewardData = {
            entityList: tempList,
            mulConfig: {
                toggleTag: 'ActView15_ToggleText',
                getCost1: this.newCost1.bind(this),
                getCost2: this.newCost10.bind(this),
                getTip1: () => {
                    return i18n("再来一次");
                },
                getTip2: () => {
                    return i18n("再来十次");
                },
                getResourceBarData() {
                    return undefined;
                },
                confirmHandle: (num: number) => {
                    if (num > 1) {
                        this.btn10Tap()
                    } else {
                        this.btn1Tab()
                    }
                    UIMgr.Ins.close(CommonRewardView);
                },
                toggleChangedCallBakc: this.onTick.bind(this),

            },
        };
        UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

    }

    private onTick(isChecked: boolean) {
        let loaclData = (UserCacheMgr.Ins.getData("ActView15_ToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();
        this._toggle_skip.isChecked = isChecked
        loaclData.push(isChecked);
        UserCacheMgr.Ins.saveData('ActView15_ToggleText', loaclData)

    }

    /**拿最后一个奖励的序号，获取它所在的跑道 */
    getItemLastRunWay(num: number) {
        if (num >= 1 && num <= 3) {
            return 2
        }
        else if (num >= 4 && num <= 6) {
            return 3
        }
        else if (num >= 7 && num <= 9) {
            return 4
        }
        else {
            return 1
        }
    }
    /**计算2点位置所需要的时间 */
    getTimeByPos(pos: cc.Vec3, pos1: cc.Vec3): number {
        let x1 = pos.x;
        let y1 = pos.y
        let x2 = pos1.x
        let y2 = pos1.y
        let spanX = x1 - x2
        let spanY = y1 - y2
        let distance = Math.sqrt(spanX * spanX + spanY * spanY)
        let speed = this._car_speed
        let time = distance / speed
        return time
    }

    /**拿到车所在跑道 */
    getCarInRunNum() {
        return this._curCarInRunNum;
        let rotation = this._car.rotation
        let a = Math.abs(rotation % 360)

        if (rotation > 11000) {
            this._car.rotation -= (360 * 30)
        }
        let pos = ((a / 90) + 1)
        return pos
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
        let allNum = 12;
        for (let i = 0; i < allNum; i++) {
            {
                let node = cc.instantiate(this._luckyTableItem_creator);
                let comp = node.getComponent(LuckyTableItemComp);
                if (!comp) {
                    console.warn("节点不包含RuneBaseItemComp组件");
                    continue;
                }
                this._NodePool.push(node);
                this._CompDic.setValue(i, comp);
                //将位置设置
                node.parent = this._reward_parent;
                let vec2 = LuckyTableItemPos[i + 1]
                node.x = vec2.x;
                node.y = vec2.y;

                let itemInfo = this._actConfig[i][2][0]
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

            //箭头
            {
                let arrow = cc.instantiate(this._arrow_creator.node);
                let arrSp = arrow.getComponent(GameSprite)
                if (!arrSp) {
                    console.warn("节点不包含GameSprite组件");
                    continue;
                }
                this._arrowNodes.push(arrow)
                this._arrowDic.setValue(i, arrSp);
                arrow.parent = this._arrowParent
                let vec2_arrow = luckyTable_arrow[i + 1]

                arrow.x = vec2_arrow.x;
                arrow.y = vec2_arrow.y;
                arrow.rotation = vec2_arrow.rotation;
                arrSp.source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou2'
            }
        }

    }
    /**销毁重置全部数据 */
    public destroy(): void {
        this.resetData();
        this.clearAllAllRewardNode()
        this._isFirst = true
        super.destroy();

    }
    /**重置数据(不清空创建的节点) */
    resetData() {

        this._hasRound = 0
        this._needTime = 0

        this.hideAllArrow()

        //车放在第11
        if (this._blockNode) {
            this._blockNode.active = false
        }
        let vec2_car = LuckyTableItemPos_runWay[11]

        if (this._car) {
            this._car.rotation = 0;
            this._car.x = vec2_car.x
            this._car.y = vec2_car.y
        }
        this._curArrow = 11

        //箭头放在11
        if (this._arrowDic.getValue(10)) {
            this._arrowDic.getValue(10).source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou1'
        }

        this.stop1()
        this.reseTargetPos()
        this.resetRoundNum()
        this.restoreAllChoose()
    }

    hideAllArrow() {
        this._arrowDic.foreach((key, value) => {
            value.source = 'activity/ui/luckyTable/auto/fcdc_img_jiantou2'
        })
    }


    /**重置目标坐标 */
    reseTargetPos() {
        for (let i = 1; i < 5; i++) {

            this[`_car_pos_${i}`] = undefined

        }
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
        {
            //jiantou
            if (this._arrowParent) {
                this._arrowParent.children.forEach((value, index) => {
                    value.removeFromParent();
                    this._arrowNodes.push(value);
                })
            }

            this._arrowNodes.forEach((value) => {
                value.destroy();
            })

            this._arrowDic.clear();
            this._arrowNodes.clear()
        }
    }

    // 小车启动
    private carRun() {
        this._carSpine.play("paobu", true);
    }

    // 小车停止
    private carStop() {
        this._carSpine.play("daiji", true);
    }
}