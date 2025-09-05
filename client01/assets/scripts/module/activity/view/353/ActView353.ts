

import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView"
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView353Card, ActView353CardData } from "./ActView353Card";
import { CommonModule } from "../../../common/CommonModule";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { GameLabel } from "../../../../extension/game/GameLabel";

enum Act353OperationType {
    /**单抽 */
    single = 1,
    /**一键抽卡 */
    flipAllCard = 2,
    /**刷新卡牌 */
    refreshView = 3
}


enum Act353ProxyType {
    /** 刷新*/
    actionType1 = 1,
    /** 抽卡*/
    actionType3 = 3,
}


interface Act353ConfigData {
    /**奖池code */
    code: number,
    /**跟随this.curtype 1是左边，高级，2是右边低级 */
    type: number
    /**最高级别的标志 */
    isHeightest: boolean
    /**奖励 */
    rewards: number[][],

    score: number
}

interface Actconfig353ViewData {
    tittleIcon: string,
    tittleName: string,
    tittleY: number

    bigBgIcon: string,
    bigBgIcon2: string,


    leftName: string,
    leftIcon: string,

    rightName: string,
    rightIcon: string

    haveSonw: boolean

    desc1: string




}

const Actconfig353View: { [key: number]: Actconfig353ViewData } = {
    [1353]: {
        tittleIcon: 'activity/ui/353/auto/drqd_img_biaotidi',
        tittleName: '冬日庆典',
        tittleY: 543,
        bigBgIcon: 'activity/ui/353/drqd_img_drqdbj',

        leftName: '冬日梅香',
        leftIcon: 'activity/ui/353/auto/drqd_btn_anniu1',

        rightName: '初冬竹牌',
        rightIcon: 'activity/ui/353/auto/drqd_btn_anniu2',

        bigBgIcon2: 'activity/ui/353/drqd_bg_huapai',

        haveSonw: true,
        desc1: '寒冬'
    },
    [353]: {
        tittleIcon: 'activity/ui/353/auto/cf_img_biaotidi',
        tittleName: '春暖花开',

        bigBgIcon: 'activity/ui/353/cf_img_cnhkbj',

        leftName: '锦绣花牌',
        leftIcon: 'activity/ui/353/auto/cf_btn_jinxiuhuapai',

        rightName: '新春竹牌',
        rightIcon: 'activity/ui/353/auto/cf_btn_xinchunzhupai',

        desc1: '春分',

        haveSonw: false,

        bigBgIcon2: 'activity/ui/353/cf_bg_xinchun',
        tittleY: 543,
    }


}


@RefClass
export class ActView353 extends ActivityBaseView {
    private _btn_help: GameButton;
    private _card: cc.Node;
    private _cardLayer: cc.Node;
    private _btn_refresh: GameButton;
    private _flipCardBtn: GameButton;
    private _cardBg_use: GameSprite;
    private _view_1btn: GameButton;
    private _view_2btn: GameButton;
    private _choose_1: cc.Node;
    private _Label_top_tips: GameRichText;
    private _upStarRed: cc.Node;
    private _upStarRed1: cc.Node;

    private _bg_1: GameSprite;
    private _drqd_img_anniuxue: GameSprite;
    private _leftName1: GameLabel;
    private _rightName1: GameLabel;
    private _tittleLb1: GameLabel;
    private _tittleSprite: GameSprite;



    ////////////////////////////////////////////////////////////////////////////////////////
    private _nodeDataDic: Dictionary<number, ActView353Card> = new Dictionary<number, ActView353Card>()

    private _config_type_code: { [type: number]: Dictionary<number, Act353ConfigData> } = {}
    private _cardWidth: number = 216;
    private _cardHeigth: number = 230
    /**1是左边，高级，2是右边低级 */
    private _curType: number = 1

    private _endData: RewardList = undefined
    private _filpsEndData: RewardList[] = []
    private _flipType: Act353OperationType = Act353OperationType.single
    private _singleKey: number = 1
    /**为真时候不允许操作界面 */
    private _isStopView: boolean = true


    private _isMetHeight: boolean = false
    public init(root: cc.Node): void {
        super.init(root)
        this._btn_help = this.ResBase.getComponent("btn_help", GameButton);
        this._card = this.ResBase.getNode("card");
        this._cardLayer = this.ResBase.getNode("cardLayer");
        this._btn_refresh = this.ResBase.getComponent("btn_refresh", GameButton);
        this._flipCardBtn = this.ResBase.getComponent("flipCardBtn", GameButton);
        this._cardBg_use = this.ResBase.getComponent("cardBg_use", GameSprite);
        this._view_1btn = this.ResBase.getComponent("view_1btn", GameButton);
        this._view_2btn = this.ResBase.getComponent("view_2btn", GameButton);
        this._Label_top_tips = this.ResBase.getComponent("Label_top_tips", GameRichText);
        this._upStarRed = this.ResBase.getNode("upStarRed");
        this._upStarRed1 = this.ResBase.getNode("upStarRed1");
        this._leftName1 = this.ResBase.getComponent("leftName1", GameLabel);
        this._rightName1 = this.ResBase.getComponent("rightName1", GameLabel);
        this._tittleLb1 = this.ResBase.getComponent("tittleLb1", GameLabel);
        this._tittleSprite = this.ResBase.getComponent("tittleSprite", GameSprite);

        this._choose_1 = this.ResBase.getNode("choose_1");
        this._bg_1 = this.ResBase.getComponent("bg_1", GameSprite);
        this._drqd_img_anniuxue = this.ResBase.getComponent("drqd_img_anniuxue", GameSprite);

        this._initNode()
    }

    private _setView() {
        let config = Actconfig353View[this.code] ?? Actconfig353View[353];
        this._bg_1.source = config.bigBgIcon;
        this._view_1btn.getComponent(GameSprite).source = config.leftIcon;
        this._view_2btn.getComponent(GameSprite).source = config.rightIcon;
        this._drqd_img_anniuxue.node.active = config.haveSonw;
        this._leftName1.string = config.leftName;
        this._rightName1.string = config.rightName;
        this._tittleLb1.string = config.tittleName;
        this._tittleSprite.source = config.tittleIcon;
        this._cardBg_use.source = config.bigBgIcon2;
    }

    //只创建节点不赋值数据
    private _initNode() {
        this._destoryAllCard()
        for (let i = 1; i < 10; i++) {
            let node = cc.instantiate(this._card);
            node.parent = this._cardLayer;
            let comp = node.getComponent(ActView353Card)
            this._nodeDataDic.setValue(i, comp)
            let pos = this._getPosByIndex(i);
            node.x = pos.x;
            node.y = pos.y;
        }
    }

    private _getPosByIndex(num: number): { x: number, y: number } {
        let col = 3
        let clickRow = Math.floor((num - 1) / col) + 1
        let clickCol = ((num - 1) % col) + 1
        let x = (clickCol - 2) * this._cardWidth
        let y = ((2 - clickRow) * this._cardHeigth) - 72 - 50
        return { x: x, y: y }
    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/353/ActView353'
    }


    private updateRed() {
        //低级
        let cost = this.info.config[0][1]
        let pos = cc.v3(160, 29.5, 0)
        if (EntityDataLoader.Ins.checkEnough(cost)) {
            this._upStarRed1.opacity = 255
        }
        else {
            this._upStarRed1.opacity = 0
        }


        let cost1 = this.info.config[1][1]
        if (EntityDataLoader.Ins.checkEnough(cost1)) {
            this._upStarRed.opacity = 255
        }
        else {
            this._upStarRed.opacity = 0

        }

    }

    private resetData() {
        this._config_type_code = {}
        this._curType = 1
        this._isStopView = false
        this._filpsEndData.length = 0
        this._endData = undefined
        this._isMetHeight = false
        this._nodeDataDic.foreach((key, val) => {
            let pos = this._getPosByIndex(key);
            let node = val.node
            node.x = pos.x;
            node.y = pos.y;
        })

    }

    public updateView(params?: any): void {
        super.updateView(params)
        this.resetData()
        this._dealConfig()
        this._updateAllCardByType()
        this.updateRed();
        this._setView();
    }


    private _dealConfig() {
        let config = this.info.config;
        //index0是低级对应我们type的2,index1是高级，对应我们type的1
        config.forEach((val, index) => {
            let type = 2
            if (index == 1) {
                type = 1
            }
            let dic = new Dictionary<number, Act353ConfigData>();
            val[0][0].forEach((needConfig) => {
                let aCode = needConfig[0];
                let aReward = needConfig[1]
                let isHeight = needConfig[4] ?? false
                let cData: Act353ConfigData = {
                    code: aCode,
                    type: type,
                    rewards: aReward,
                    isHeightest: isHeight,
                    score: needConfig[2]
                }
                dic.setValue(aCode, cData)
            })
            this._config_type_code[type] = dic
        })
    }


    private _getConfig(code: number): Act353ConfigData {
        let a = this._config_type_code[this._curType];
        return a.getValue(code)
    }


    private _getItemName(): string {

        let index = this._curType == 1 ? 1 : 0
        let cost = this.info.config[index][1]
        let itemLoader = EntityDataLoader.Ins.getDataLoader({ type: cost[0][0], code: cost[0][1] });
        return itemLoader.name;
    }

    private _getName2(): string {
        let config = Actconfig353View[this.code] ?? Actconfig353View[353];
        return config.desc1;
    }

    //更新全部的卡片
    private _updateAllCardByType() {
        let name = this._getItemName();

        if (this._curType == 1) {

            this._choose_1.x = this._view_1btn.node.x - 7
            this._choose_1.y = this._view_1btn.node.y + 3;
            let name1 = this._getName2();
            let a = `<color=#eb90f9><outline color=#000000  width=3>每翻一次消耗1个${name}，获得物品奖励和积分，且可额外获得一个${name1}福袋</color></outline>`
            // let b = i18n('<color=#fffea0><outline color=#000000  width=3>【盛夏福袋】</color></outline>')


            this._Label_top_tips.string = a
        }
        else {


            this._choose_1.x = this._view_2btn.node.x - 4
            this._choose_1.y = this._view_2btn.node.y + 3
            // this._choose_1.position = this._view_2btn.node.position
            let a = `<color=#eb90f9><outline color=#000000  width=3>每翻一次消耗1个${name}，获得物品奖励和积分。</color></outline>`
            this._Label_top_tips.string = a

        }
        this._nodeDataDic.foreach((key, val) => {
            let useKey = key;
            if (this._curType == 1) {
                useKey += 100
            }
            let data = this.getProxyDataByKey(useKey)
            val.data = data
        })
    }

    /**单翻牌 */
    private clickFun(data: ActView353CardData) {
        if (this._checkIsActIng()) return
        if (data.isBlack) {
            this.proxy_filpCard(data.key)
        }
        else {
            PopMgr.Ins.show('已经翻开')
        }
    }

    protected addEvents(): void {
        super.addEvents()
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_352, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate_352, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        this._btn_refresh.addListener(BtnEventType.OnTouchEnd, this._refreshView, this)
        this._flipCardBtn.addListener(BtnEventType.OnTouchEnd, this._flipAllCard, this)
        this._view_1btn.addListener(BtnEventType.OnTouchEnd, this.choose1View, this)
        this._view_2btn.addListener(BtnEventType.OnTouchEnd, this.choose2View, this)

    }

    protected removeEvents(): void {
        super.removeEvents()
        this._showFilpsRewView()
        this.openRewardView()
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_352, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate_352, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this)
        this._btn_refresh.removeListener(BtnEventType.OnTouchEnd, this._refreshView, this)
        this._flipCardBtn.removeListener(BtnEventType.OnTouchEnd, this._flipAllCard, this)
        this._view_1btn.removeListener(BtnEventType.OnTouchEnd, this.choose1View, this)
        this._view_2btn.removeListener(BtnEventType.OnTouchEnd, this.choose2View, this)
        this.resetData()
    }

    private commonOperationHandle_352(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        //处理掉不显示而已
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
        //奖励存起，处理表现
        this._endData = undefined
        if (this._flipType == Act353OperationType.single) {
            if (s2c.clientReward) {
                let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
                this._endData = rewardList.rewardList
            }
        }
        else if (this._flipType == Act353OperationType.flipAllCard) {
            //存起
            if (s2c.clientReward) {
                let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
                this._filpsEndData.push(rewardList.rewardList)
            }
        }
        else if (this._flipType == Act353OperationType.refreshView) {

        }
    }

    private onDataUpdate_352(source: any, args: any[]) {
        let code = args[0]
        if (code == this.code) {
            this.updateRed()
            if (this._flipType == Act353OperationType.single) {
                //只更新那一只的数据
                let key = this._singleKey
                let val = this._getComByKey(key);
                //拿到最新的数据给设置进去
                let proxyData = this.getProxyDataByKey(key)
                proxyData.isBlack = true
                val.data = proxyData
                val.flipCard(this.openRewardView.bind(this))
            }
            else if (this._flipType == Act353OperationType.flipAllCard) {
                //只更新那一只的数据
                let key = this._singleKey
                let val = this._getComByKey(key)
                let proxyData = this.getProxyDataByKey(key)
                proxyData.isBlack = true
                val.data = proxyData
                this._isMetHeight = proxyData.isHeight
                val.flipCard(this._autoFlipCardOne.bind(this), 0.12)
            }
            else if (this._flipType == Act353OperationType.refreshView) {
                this._nodeDataDic.foreach((key, value) => {
                    let useKey = key;
                    if (this._curType == 1) {
                        useKey += 100
                    }
                    let comp = value;
                    let proxyData = this.getProxyDataByKey(useKey)
                    comp.movefun(proxyData)
                })
            }
            this._isStopView = false
        }
    }


    private _getComByKey(key: number) {
        if (key > 100) {
            return this._nodeDataDic.getValue(key - 100);
        }
        else {
            return this._nodeDataDic.getValue(key);

        }
    }

    private openRewardView() {
        if (this._endData) {
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })
            this._endData = undefined
        }
    }

    /**拿到最新的服务端数据 */
    private getProxyDataByKey(key: number): ActView353CardData {
        let data = this.data.recordList
        let useKey = key
        let useData: ActView353CardData = {
            key: useKey,
            isBlack: true,
            cb: this.clickFun.bind(this),
            type: this._curType,
            itemData: undefined,
            score: 0,
            isHeight: false
        }
        for (let i = 0; i < data.length; i++) {
            let oneData = data[i];
            let dataKey = oneData[0]
            if (dataKey == useKey) {
                let rewardCode = oneData[1];
                let rewConfig = this._getConfig(rewardCode);
                useData.isBlack = false
                let rewShow: IEntityData = {
                    type: rewConfig.rewards[0][0],
                    code: rewConfig.rewards[0][1],
                    num: rewConfig.rewards[0][2],
                }
                useData.itemData = rewShow
                useData.isHeight = rewConfig.isHeightest
                useData.score = rewConfig.score
                break
            }
        }
        return useData
    }



    private choose1View() {
        if (this._curType == 1) return
        if (this._checkIsActIng()) return
        this._curType = 1
        this._updateAllCardByType()
    }

    private choose2View() {
        if (this._curType == 2) return
        if (this._checkIsActIng()) return
        this._curType = 2
        this._updateAllCardByType()
    }


    /**检测是否可以进行操作,返回真代表不能操作 */
    private _checkIsActIng() {
        if (this._isStopView) return true
        for (let i = 0; i < this._nodeDataDic.length; i++) {
            let comp = this._nodeDataDic.getValueByIndex(i);
            if (comp.isTweenIng) return true
        }
        return false
    }

    /////////////////////////////////////////////////////////请求服务端接口///////////////////////////////////////////////

    /**刷新牌 */
    private _refreshView() {
        if (this._checkIsActIng()) return
        //判断有没有拿到最高级的奖励，有才可以刷新界面
        let data = this.data.recordList
        let find = false
        for (let i = 0; i < data.length; i++) {
            let oneData = data[i];
            let rewardCode = oneData[0];
            let rewardCodeType = rewardCode > 100 ? 1 : 2
            if (this._curType == rewardCodeType) {
                let rewConfig = this._getConfig(oneData[1]);
                if (rewConfig.isHeightest) {
                    find = true

                    break
                }
            }
        }
        if (!find) {
            PopMgr.Ins.show('未获得最高级奖励，不可重置')
            return
        }


        //actionType为1是刷新  id 1低级、2高级 num 翻牌序号，高级 > 100
        //刷新请求
        this._isStopView = true
        this._flipType = Act353OperationType.refreshView
        let type = this._curType == 1 ? 2 : 1
        ActivityModule.Ins.doCommonOperation({
            code: this.code,
            jsonArgs: JSON.stringify({ actionType: Act353ProxyType.actionType1, id: type })
        })
    }


    /**单抽 */
    private proxy_filpCard(num: number) {
        //配置里面0是低价的消耗
        let index = this._curType == 1 ? 1 : 0
        let cost = this.info.config[index][1]
        if (EntityDataLoader.Ins.checkEnough(cost, true)) {
            this._flipType = Act353OperationType.single
            this._singleKey = num
            this._isStopView = true
            //actionType为3是玩家抽签  id 1低级、2高级 num 翻牌序号，高级 > 100
            let type = this._curType == 1 ? 2 : 1

            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ actionType: Act353ProxyType.actionType3, id: type, num: num })
            })
        }
        '#FF97EA'
    }


    //一键翻牌，第一次翻牌直接调用
    private _flipAllCard() {
        if (this._checkIsActIng()) return
        let data = this.data.recordList
        let findNum = 0
        for (let i = 0; i < data.length; i++) {
            let oneData = data[i];
            let rewardCode = oneData[0];
            let rewardCodeType = rewardCode > 100 ? 1 : 2
            if (this._curType == rewardCodeType) {
                findNum++
            }
        }

        let stringUse = findNum == 9 ? '您已经全部翻开本轮所有牌，是否进行下一轮翻牌？' : '一键翻牌将直接翻开所有9张花牌，是否确认？'
        let needTp: ICommonTipsDialogData = {
            commonTips: stringUse,
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1 && findNum < 9) {
                    let index = this._curType == 1 ? 1 : 0
                    let cost = this.info.config[index][1]
                    if (EntityDataLoader.Ins.checkEnough(cost, true)) {
                        for (let i = 0; i < this._nodeDataDic.length; i++) {
                            let comp = this._nodeDataDic.getValueByIndex(i);
                            if (comp.data.isBlack) {
                                //翻牌请求
                                this._flipType = Act353OperationType.flipAllCard
                                this._singleKey = comp.data.key;
                                this._isStopView = true
                                let type = this._curType == 1 ? 2 : 1
                                ActivityModule.Ins.doCommonOperation({
                                    code: this.code,
                                    jsonArgs: JSON.stringify({ actionType: Act353ProxyType.actionType3, id: type, num: comp.data.key })
                                })
                                return
                            }
                        }
                        PopMgr.Ins.show('已经全部翻开')

                    }
                }
                else if (ret.type == 1 && findNum == 9) {
                    this._refreshView()
                }
            },
            source: 'actView353_use_string',
            cb: true
        }
        CommonModule.Ins.showCommonTip(needTp);
        return



        return
        let index = this._curType == 1 ? 1 : 0
        let cost = this.info.config[index][1]
        if (EntityDataLoader.Ins.checkEnough(cost, true)) {
            for (let i = 0; i < this._nodeDataDic.length; i++) {
                let comp = this._nodeDataDic.getValueByIndex(i);
                if (comp.data.isBlack) {
                    //翻牌请求
                    this._flipType = Act353OperationType.flipAllCard
                    this._singleKey = comp.data.key;
                    this._isStopView = true
                    let type = this._curType == 1 ? 2 : 1
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ actionType: Act353ProxyType.actionType3, id: type, num: comp.data.key })
                    })
                    return
                }
            }
            PopMgr.Ins.show('已经全部翻开')

        }
    }

    /////////////////////////////////////////////////////////请求服务端接口///////////////////////////////////////////////



    /////////////////////////////////////////////////////////一键翻牌调用///////////////////////////////////////////////
    //一键翻牌一只
    private _autoFlipCardOne() {
        //1.获得最高等级道具直接停止
        // if (this._isMetHeight) {
        //     this._stopAutoFlip('获得最高级道具，停止翻牌')
        //     return
        // }

        //判断一下道具够不够
        let index = this._curType == 1 ? 1 : 0
        let cost = this.info.config[index][1]
        if (EntityDataLoader.Ins.checkEnough(cost)) {
            for (let i = 0; i < this._nodeDataDic.length; i++) {
                let comp = this._nodeDataDic.getValueByIndex(i);
                if (comp.data.isBlack) {
                    //翻牌请求
                    this._singleKey = comp.data.key;
                    this._isStopView = true
                    let type = this._curType == 1 ? 2 : 1
                    ActivityModule.Ins.doCommonOperation({
                        code: this.code,
                        jsonArgs: JSON.stringify({ actionType: Act353ProxyType.actionType3, id: type, num: comp.data.key })
                    })
                    return
                }
            }
            this._stopAutoFlip('已经全部翻开，停止自动翻牌')
        }
        else {
            this._stopAutoFlip('道具不足，停止自动翻牌')
        }
    }


    private _stopAutoFlip(tips: string) {
        PopMgr.Ins.show(tips)
        this._showFilpsRewView()
        this._isStopView = false
    }

    /**一键翻牌获得奖励界面 */
    private _showFilpsRewView() {
        let data: RewardList = new RewardList()
        this._filpsEndData.forEach((val) => {
            data.addList(val)
        })
        if (data.length > 0) {
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: data });
        }
        this._filpsEndData.length = 0
    }
    /////////////////////////////////////////////////////////一键翻牌调用///////////////////////////////////////////////





    private _destoryAllCard() {
        if (!this._cardLayer) {
            return
        }
        let children = this._cardLayer.children
        for (let i = children.length - 1; i >= 0; i--) {
            let node = children[i];
            node.destroy()
        }
        this._nodeDataDic.clear()
    }


    public destroy(): void {
        this._destoryAllCard()
        super.destroy()
    }


}