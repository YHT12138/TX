import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../../core/userCache/UserCacheMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { UIEventType } from "../../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView348RewItemCompData } from "../348/ActView348RewItemComp";
import { ActView385Item, ActView385ItemData } from "./ActView385Item";
import { ActView385LayerItem, ActView385LayerItemData } from "./ActView385LayerItem";
import { ActView385RankView } from "./ActView385RankView";

@RefClass
export class ActView385 extends ActivityBaseView {

    /**数组第一个是最高层，最后一个是第一层 */
    private _rewLayerList: ListView;
    private _chooseFrameNode: cc.Node;
    private _ColorCostBtn1: GameButton;
    private _ColorCostBtn10: GameButton;
    private _checkmark: cc.Node;
    private _curLayer_1: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _changViewSpine: GameSpine;
    private _btn_rew: CommonButtonComponent;
    private _choosePoint: cc.Widget;


    private _frametween: cc.Tween = undefined;
    private _timerUse: NodeJS.Timer = undefined;
    private _tempRewList: RewardList = undefined;
    //关卡和id，拿到对应位置的层和奖励,顺序从0开始
    private _level_Id_Config: {
        [key: number]:
        {
            [key: number]:
            {
                layer: number,
                rewData: number[][],
                index: number
            }
        }
    } = {};

    //关卡--层数组--{layer:number,rew:number[][]}
    private _level_layer_Config: {
        [key: number]:
        {
            layer: number,
            rewInfo: number[][][],
            step: number[],
            useId: number[]
        }[]
    } = {};

    /**1代表正常状态，2代表抽卡中，3代表需要前往下一关才能抽卡 */
    private _curState: number = 1;
    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/385/Actview385'
    }

    public init(root: cc.Node): void {
        super.init(root)
        this._rewLayerList = this.ResBase.getComponent("rewParent", ListView);
        this._rewLayerList.setItemComponent(ActView385LayerItem);
        this._chooseFrameNode = this.ResBase.getNode("chooseFrame");
        this._ColorCostBtn1 = this.ResBase.getComponent("ColorCostBtn1", GameButton);
        this._ColorCostBtn10 = this.ResBase.getComponent("ColorCostBtn10", GameButton);
        this._checkmark = this.ResBase.getNode("checkmark");
        this._curLayer_1 = this.ResBase.getComponent("curLayer_1", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._changViewSpine = this.ResBase.getComponent("changViewSpine", GameSpine);
        this._btn_rew = this.ResBase.getComponent("btn_rew", CommonButtonComponent);
        this._choosePoint = this.ResBase.getComponent("choosePoint", cc.Widget);

    }
    private _initUseConfig() {
        if (Object.keys(this._level_Id_Config).length > 0) {
            return;
        }
        this._level_Id_Config = {};
        this.info.config.t_reward.forEach((value: { id: number, layers: number, rewards: [] }) => {
            let level = value.id;
            if (!this._level_Id_Config[level]) this._level_Id_Config[level] = {};
            if (!this._level_layer_Config[level]) this._level_layer_Config[level] = [];
            let rews = value.rewards;
            let oneLayerRews: number[][][] = [];
            let oneLayerStep: number[] = [];
            let oneLayerId: number[] = [];
            for (let i = 0; i < rews.length; i++) {
                let oneRew = rews[i];
                let rewId: number = oneRew[0];
                let rewData: number[][] = oneRew[1];
                if (!this._level_Id_Config[level][rewId]) {
                    this._level_Id_Config[level][rewId] = {
                        layer: value.layers,
                        rewData: rewData,
                        index: i
                    }
                    oneLayerRews.push(rewData);
                    oneLayerStep.push(oneRew[3]);
                    oneLayerId.push(rewId);
                }
            }
            this._level_layer_Config[level].push({
                layer: value.layers,
                rewInfo: oneLayerRews,
                step: oneLayerStep,
                useId: oneLayerId
            })
        })
    }

    private _updatePassActBtn() {
        //默认不勾选
        this._checkmark.active = false;
        let loaclData = UserCacheMgr.Ins.getData("ActView385") as { isPass: boolean };
        if (loaclData) {
            this._checkmark.active = loaclData.isPass;
        }
    }

    private _passActFun() {
        this._checkmark.active = !this._checkmark.active;
        UserCacheMgr.Ins.saveData("ActView385", { isPass: this._checkmark.active });
    }

    public updateView(params?: any): void {
        this._clearInfo();
        super.updateView(params);
        this._initUseConfig();
        this._updatePassActBtn();
        this._updateTower();
        this._choosePoint.updateAlignment();
        this._updateLayerChoose(false);

    }



    protected addEvents(): void {
        UIMgr.Ins.addListener(UIEventType.Close, this._rewClose, this);
        this._ColorCostBtn1.addListener(BtnEventType.OnTouchEnd, this._fun1, this);
        this._ColorCostBtn10.addListener(BtnEventType.OnTouchEnd, this._fun10, this);
        this._checkmark.parent.on(cc.Node.EventType.TOUCH_END, this._passActFun, this);
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._btn_rew.addListener(BtnEventType.OnTouchEnd, this._rewView, this);


        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._checkProxyRew, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._checkProxyData, this)

    }
    protected removeEvents(): void {
        UIMgr.Ins.removeListener(UIEventType.Close, this._rewClose, this);
        this._ColorCostBtn1.removeListener(BtnEventType.OnTouchEnd, this._fun1, this);
        this._ColorCostBtn10.removeListener(BtnEventType.OnTouchEnd, this._fun10, this);
        this._checkmark.parent.off(cc.Node.EventType.TOUCH_END, this._passActFun, this);
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);
        this._btn_rew.removeListener(BtnEventType.OnTouchEnd, this._rewView, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._checkProxyRew, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._checkProxyData, this)

        this._dealRew();
        this._clearInfo();
    }

    private _clearInfo() {
        this._stopFrameTween();
        this._cleartimer();
        this._tempRewList = undefined;
        this._curState = 1;
        this._changViewSpine.node.active = false;
        this._changViewSpine.setCompleteListener(null);
    }
    private _cleartimer() {
        if (this._timerUse) {
            clearInterval(this._timerUse);
            this._timerUse = undefined;
        }
    }

    private _stopFrameTween() {
        if (this._frametween) {
            this._frametween.stop();
            this._frametween = undefined;
        }
    }

    private _getCurDataLevel(): number {

        return this.data.typeLevels;

    }

    private _updateTower() {
        let dataList: ActView385LayerItemData[] = [];
        let curLevel = this._getCurDataLevel();
        let levelConfig = this._level_layer_Config[curLevel];
        levelConfig.forEach((value) => {
            let oneData: ActView385LayerItemData = {
                layer: value.layer,
                layerInfo: [],
                numlayer: levelConfig.length - value.layer + 1
            }
            for (let i = 0; i < value.rewInfo.length; i++) {
                let rewOne: ActView385ItemData = {
                    isGet: this._towerIdHasGet(value.useId[i]),
                    step: value.step[i],
                    itemInfo: value.rewInfo[i],
                    useId: value.useId[i],
                    topClickFun: value.layer == levelConfig.length ? this._nextLevelFun.bind(this) : undefined
                }
                oneData.layerInfo.push(rewOne);
            }
            dataList.push(oneData);
        })

        dataList.sort((a, b) => {

            return -(a.layer - b.layer);
        })


        this._rewLayerList.dataProvider = dataList;
        if (this._isLastGet()) this._curState = 3;

    }


    private _nextLevelFun() {
        if (this._curState == 3) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({
                    id: 1
                })
            })
        }
    }

    private _towerIdHasGet(id: number): boolean {
        let arr: number[] = [];
        if (Object.keys(this.data.receiveList).length > 0) {
            arr = this.data.receiveList;
        }
        return arr.includes(id);
    }

    //更新层选中
    private _updateLayerChoose(tween: boolean = true) {
        this._stopFrameTween();
        let curLayer = this.data.layers;
        // let allLayerNum = this._rewLayerList.dataProvider.length;

        //计算对应层的y坐标

        // 
        // let allHight = oneLayerHeight * allLayerNum + (allLayerNum - 1) * layerSpanY;
        // let firstY = -(allHight / 2) + oneLayerHeight / 2;
        let baseY = this._choosePoint.node.y;
        let layerSpanY = this._rewLayerList.content.spacingY;
        let oneLayerHeight = this._rewLayerList.item.height;
        let endY = this._rewLayerList.node.scale * (curLayer - 1) * (layerSpanY + oneLayerHeight) + baseY;
        let endWidth = this._getWidth(curLayer);

        if (tween) {
            let time = (Math.abs(this._chooseFrameNode.y - endY)) / 1000;
            this._frametween = cc.tween(this._chooseFrameNode)
                .to(time, { y: endY, width: endWidth })
                .call(() => {
                    this._stopFrameTween();
                    this._curState = this._isLastGet() ? 3 : 1;
                })
                .start()
        }
        else {
            this._chooseFrameNode.width = endWidth;
            this._chooseFrameNode.y = endY;
            this._curState = this._isLastGet() ? 3 : 1;
        }

        this._curLayer_1.string = `第${this.data.levels}关`;
    }

    private _getWidth(layer: number): number {
        let spanx = 0;
        let end: ActView385LayerItemData = this._rewLayerList.dataProvider[this._rewLayerList.dataProvider.length - layer];
        let width = 68 + end.numlayer * 101;
        if (end.layerInfo.length > 1) {
            let itemWidth = 120;
            spanx = (width - end.layerInfo.length * itemWidth) / (end.layerInfo.length - 1);
        }
        let endWidth = (90 * end.layerInfo.length) + spanx * (end.layerInfo.length - 1) + 20;
        if (end.numlayer == 1) {
            endWidth += 20;
        }
        return endWidth
    }

    private _isLastGet(): boolean {
        let end: ActView385LayerItemData = this._rewLayerList.dataProvider[0];
        return end.layerInfo[0].isGet;
    }


    //最后一步
    private _rewClose(target: UIMgr, args: [string]): void {
        let className = args[0];
        if (className && className == 'CommonRewardView') {
            this._updateLayerChoose();

        }
    }




    private _fun1() {
        if (this._curState == 2) {
            return;
        }
        else if (this._curState == 3) {
            PopMgr.Ins.show('请先前往下一关');
            return;
        }
        let costCode = this.info.config.t_const.item_const;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: costCode });
        if (loader.hasNum >= 1) {
            this._curState = 2;
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({
                    times: 1,
                    id: 2
                })
            })
        }
        else {
            PopMgr.Ins.show(`${loader.name}不足`);
        }
    }

    private _fun10() {
        if (this._curState == 2) {
            return;
        }
        else if (this._curState == 3) {
            PopMgr.Ins.show('请先前往下一关');
            return;
        }
        let costCode = this.info.config.t_const.item_const;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: 3, code: costCode });
        if (loader.hasNum >= 10) {
            this._curState = 2;
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({
                    times: 10,
                    id: 2
                })
            })
        }
        else {
            PopMgr.Ins.show(`${loader.name}不足`);
        }
    }


    private _checkProxyRew(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        //直接把奖励处理掉，表现再说
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        this._tempRewList = undefined;
        if (s2c.clientReward) {
            let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
            this._tempRewList = rewardList.rewardList;
        }
    }

    private _checkProxyData(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            if (this._curState == 3) {
                this._levelChange();
                return;
            }

            let proxyArr: number[] = this.data.sendClientList;
            let curLevel = this._getCurDataLevel();

            let all: { layer: number, index: number, useId: number }[] = [];
            proxyArr.forEach((value) => {
                let info = this._level_Id_Config[curLevel][value];
                if (!info) {
                    return
                }
                all.push({
                    layer: info.layer,
                    index: info.index,
                    useId: value
                })
            })
            if (this._checkmark.active) {
                //跳过动画，不播放特效，直接打卡界面
                //刷新数据
                all.forEach((one) => {
                    this._rewBoxFun(one.layer, one.index, one.useId, false);
                })
                this._dealRew();
            }
            else {
                //抽卡→播特效→获得奖励→升降层。
                this._cleartimer();
                this._timerUse = setInterval(() => {
                    if (all.length <= 0) {
                        this._cleartimer();
                        this._dealRew();
                        return;
                    }
                    let one = all[0];
                    this._rewBoxFun(one.layer, one.index, one.useId, true);
                    all = all.splice(1);
                }, 200)
            }
        }
    }


    private _levelChange() {
        this._changViewSpine.node.active = true;
        this._changViewSpine.timeScale = 1.5;
        this._changViewSpine.play('ui_migong_yunceng', false, true);
        this._changViewSpine.setCompleteListener(() => {
            this._changViewSpine.node.active = false;
            this._changViewSpine.setCompleteListener(null)
        })
        this._timerUse = setTimeout(() => {
            this._cleartimer();
            this._updateTower();
            this._updateLayerChoose(false);
        }, 500);




    }

    //奖励表现,index从0开始，layer从1开始
    private _rewBoxFun(layer: number, index: number, useId: number, needPlaySpine: boolean) {
        //layer=1代表最低层
        let layerNode = this._rewLayerList.getItemNodeByIndex(this._rewLayerList.dataProvider.length - layer);
        if (layerNode) {
            let targetNode = layerNode.children[1].children[index];
            if (targetNode) {
                let comp = targetNode.getComponent(ActView385Item);
                let data = comp.data;
                data.isGet = this._towerIdHasGet(useId);
                if (needPlaySpine) {
                    comp.playGetSpine(data);
                }
                else {
                    comp.data = data;
                }
            }
        }
    }

    private _dealRew() {
        if (this._tempRewList) {
            let data: ICommonRewardData = {
                entityList: this._tempRewList,
                tip: '本次抽取一次'
            }
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, data);
            this._tempRewList = undefined;
        }
    }

    private _rewView() {
        let datalist: ActView348RewItemCompData[] = [];
        let curLevel = this.data.levels;
        let oneConst = this.info.config?.t_const?.showpreview;
        //10为一个区间
        let Interval = oneConst ? oneConst : 10;
        let i = Math.floor((curLevel - 1) / Interval) + 1;
        let right = Interval * i;
        let left = right - Interval + 1;

        for (let j = left; j <= right; j++) {
            let useId = this._getReallyLevel(j);

            let levelInfo = this._level_layer_Config[useId];
            let end = levelInfo[levelInfo.length - 1].rewInfo;

            let rewards = [];
            end[0].forEach((oneRew) => {
                let useRew: IEntityData = {
                    type: oneRew[0],
                    code: oneRew[1],
                    num: oneRew[2],
                }
                let use_rew = {
                    itemRew: useRew,
                    get: j <= curLevel - 1
                }
                rewards.push(use_rew)
            })


            let one: ActView348RewItemCompData = {
                rank: j,
                curId: curLevel - 1,
                rew: rewards,
                suffix: '关'
            }
            datalist.push(one);
        }

        UIMgr.Ins.open(ActView385RankView, UILayerType.View, datalist);
    }


    private _getReallyLevel(level: number): number {
        let maxLevel = Object.keys(this._level_layer_Config).length;
        let left = this.info.config.t_const.circulate[0];
        let right = this.info.config.t_const.circulate[1];

        if (level <= maxLevel) {
            return level;
        }
        else {
            let remain = level - maxLevel;
            let Interval = right - left + 1;
            let myCol = ((remain - 1) % Interval) + 1
            return myCol + left - 1;
        }
    }


}