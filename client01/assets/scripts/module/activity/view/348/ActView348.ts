
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { NewMagpieEventLO } from "../../../../config/NewMagpieEventLO";
import { NewMagpieLayerLO } from "../../../../config/NewMagpieLayerLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../../../extension/game/GameRichText";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, ENewMagpieBuffType_Activity_Enum, GetCommonRewardR_Activity_S2C, ENewMagpieEventType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { SClientReward_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";

import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView348EndView } from "./ActView348EndView";
import { ActView348ItemComp, ActView348ItemCompData } from "./ActView348ItemComp";
import { ActView348RewardView } from "./ActView348RewardView";
import { ActView348ShopView, ActView348ShopViewData } from "./ActView348ShopView";
import { Actview348TalkView, Actview348TalkViewData } from "./ActView348TalkView";
import { Actview348TipsView, Actview348TipsViewData } from "./ActView348TipsView";


export enum ActView348DoEvent {
    /**行走 */
    walk = 1,
    /**下一层 */
    next = 2,
    /**买商品 */
    shopBuy = 3,
    /**买体力 */
    buyLife = 4,
    /**选择 */
    choose = 6
}

export interface ActView348Info {
    buffs: number[][]
    /**第几章 */
    chapter: number,
    /**第几层 */
    layer: number
    /**当前层的数据,旗帜所在的层 */
    curLayer: number[][]
    gifts: string,
    /**旗帜的位置格子 */
    grid: number
    /**下一层，顶部有箭头的 */
    nextLayer: number[][]
    option: number
    preLayer1: number[][]
    preLayer2: number[][]
    preLayer3: number[][]
    preLayer4: number[][]
    shop: number[][]
}


export type Act348ResConfig = {
    /**主界面背景 */
    bg: string,
    /**标题图片 */
    topTittleBg: string
    /**事件背景 */
    topEventBg: string,
    /**左边事件小图标 */
    leftEventIcon: string,
    /**右边事件小图标 */
    rightEventIcon: string,


    ////////item///////
    /**底座 */
    itemBaseIcon: string,
    /**停留旗帜 */
    itemPosIcon: string,

    /**商店图标 */
    itemShopIcon: string,
    /**下一关 */
    nextIcon: string
    /**礼包 */
    giftBag: string


    spine1: string,
    spine1AniName: string,
    spine2: string,
    spine2AniName: string,

    shopTittle: string
}


const useConfig: { [key: number]: Act348ResConfig } = {
    [348]: {
        bg: 'activity/ui/348/lyhj_bg_xcbn',
        topTittleBg: 'activity/ui/348/auto/ychd_img_tsbtd',
        topEventBg: 'activity/ui/348/auto/ychd_img_tsdik',
        leftEventIcon: 'activity/ui/348/auto/common_icon_fbdj',
        rightEventIcon: 'activity/ui/348/auto/common_icon_zkdj',
        itemBaseIcon: 'activity/ui/348/auto/ychd_img_ditai',
        itemPosIcon: 'activity/ui/348/auto/ychd_img_qz',
        itemShopIcon: 'activity/ui/348/auto/ychd_img_shangdian',
        nextIcon: 'activity/ui/348/auto/ychd_img_csm',
        giftBag: 'activity/ui/348/auto/ychd_img_libao',
        spine1: 'activity/ui/348/spine/ui_migong_yanhua',
        spine1AniName: 'ui_migong_yanhua',
        spine2: undefined,
        spine2AniName: undefined,
        shopTittle: '迎 春 商 店'
    },
    [1348]: {
        bg: 'activity/ui/348/qixi_bg_bysf',
        topTittleBg: 'activity/ui/348/auto/qixi_img_tsbtd',
        topEventBg: 'activity/ui/348/auto/qixi_img_tsdik',
        leftEventIcon: 'activity/ui/348/auto/common_icon_fbdj',
        rightEventIcon: 'activity/ui/348/auto/common_icon_zkdj',
        itemBaseIcon: 'activity/ui/348/auto/qixi_img_ditai',
        itemPosIcon: 'activity/ui/348/auto/qixi_img_qz',
        itemShopIcon: 'activity/ui/348/auto/qixi_img_shangdian',
        nextIcon: 'activity/ui/348/auto/qixi_img_csm',
        giftBag: 'activity/ui/348/auto/qixi_img_libao',
        spine1: 'activity/ui/348/spine/1348/ui_qx',
        spine1AniName: 'ui_qx',
        spine2: 'activity/ui/348/spine/1348/ui_xingxing',
        spine2AniName: 'ui_xingxing',
        shopTittle: '寻 宝 商 店'

    },
    [2348]: {
        bg: 'activity/ui/348/gepd_bg_gepd',
        topTittleBg: 'activity/ui/348/auto/gepd_img_biaotidi',
        topEventBg: 'activity/ui/348/auto/ychd_img_tsdik',
        leftEventIcon: 'activity/ui/348/auto/common_icon_fbdj',
        rightEventIcon: 'activity/ui/348/auto/common_icon_zkdj',
        itemBaseIcon: 'activity/ui/348/auto/gepd_img_ditai',
        itemPosIcon: 'activity/ui/348/auto/gepd_img_qizi',
        itemShopIcon: 'activity/ui/348/auto/ychd_img_shangdian',
        nextIcon: 'activity/ui/348/auto/gepd_img_men',
        giftBag: 'activity/ui/348/auto/gepd_img_libao',
        spine1: undefined,
        spine1AniName: undefined,
        spine2: undefined,
        spine2AniName: undefined,
        shopTittle: '感 恩 商 店'

    }
}



@RefClass
export class ActView348 extends ActivityBaseView {
    private _tittleNode: GameSprite;
    private _doubleNode: GameSprite;
    private _discountNode: GameSprite;
    private _discountPos: GameSprite;
    private _bg_main: GameSprite;
    private _doubPos: GameSprite;


    private _blockParentNode: cc.Node;
    private _baseBlock: cc.Node;
    private _passNode: cc.Node;
    private _curLayer_1: cc.Label;
    private _baseBlockEnd: ActView348ItemComp;
    private _btn_help: CommonButtonComponent;
    private _btn_rank_guild: CommonButtonComponent;
    private _double_lb: GameRichText;
    private _discount_lb: GameRichText;
    private _cloud: cc.Node;
    private _changViewSpine: GameSpine;

    private _doubleSpine: GameSpine;
    private _clickSpine: GameSpine;
    private _conver_btn: CommonButtonComponent;

    private _spBg1: GameSpine;
    private _spBg2: GameSpine;

    private _cost_icon: GameSprite;


    private _costNum_1: cc.Label;
    private _flyIcon: GameSprite;


    //////////////////////////////////////////////////////////////////////////////////////////////////


    private _origMidPos: cc.Vec2 = new cc.Vec2(0, -364)
    private _dex: number = 137
    private _dey: number = 128
    private _nodeList: List<cc.Node> = new List<cc.Node>()

    private _cloudNodeList: List<cc.Node> = new List<cc.Node>()


    private _preNode: cc.Node = undefined
    private _maxY: number = 0


    private _curChapter: number = 0
    private _maxLayer_curChatper: number = 50
    private _curLayer: number = 0


    private _clickData_use: ActView348ItemCompData = undefined
    private _clickNode_use: cc.Node = undefined

    private _endBoxPos: cc.Vec2 = new cc.Vec2(0, 160)
    private _endData: RewardList = undefined
    private _chapter_rew_delay: SClientReward_GameDef_S2C = undefined
    private _double_time: number = 0

    private _timerOut: NodeJS.Timeout = undefined

    private _configCost_1: number[][] = undefined

    private _clickPos_use: cc.Vec2 = undefined

    private _resConfig: Act348ResConfig = undefined

    public init(root: cc.Node): void {
        super.init(root)
        this._blockParentNode = this.ResBase.getNode("blockParentNode");
        this._passNode = this.ResBase.getNode("passNode");

        this._baseBlock = this.ResBase.getNode("baseBlock");
        this._curLayer_1 = this.ResBase.getComponent("curLayer_1", cc.Label);
        this._baseBlockEnd = this.ResBase.getComponent("baseBlockEnd", ActView348ItemComp);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._btn_rank_guild = this.ResBase.getComponent("btn_rank_guild", CommonButtonComponent);
        this._double_lb = this.ResBase.getComponent("double_lb", GameRichText);
        this._discount_lb = this.ResBase.getComponent("discount_lb", GameRichText);
        this._cloud = this.ResBase.getNode("cloud");
        this._changViewSpine = this.ResBase.getComponent("changViewSpine", GameSpine);
        this._doubleSpine = this.ResBase.getComponent("doubleSpine", GameSpine);
        this._clickSpine = this.ResBase.getComponent("clickSpine", GameSpine);
        this._conver_btn = this.ResBase.getComponent("conver_btn", CommonButtonComponent);

        this._cost_icon = this.ResBase.getComponent("cost_icon", GameSprite);
        this._costNum_1 = this.ResBase.getComponent("costNum_1", cc.Label);
        this._flyIcon = this.ResBase.getComponent("flyIcon", GameSprite);
        this._tittleNode = this.ResBase.getComponent("tittleNode", GameSprite);
        this._doubleNode = this.ResBase.getComponent("doubleNode", GameSprite);
        this._discountNode = this.ResBase.getComponent("discountNode", GameSprite);
        this._discountPos = this.ResBase.getComponent("discountPos", GameSprite);
        this._doubPos = this.ResBase.getComponent("doubPos", GameSprite);
        this._bg_main = this.ResBase.getComponent("bg_main", GameSprite);
        this._spBg1 = this.ResBase.getComponent("spBg1", GameSpine);
        this._spBg2 = this.ResBase.getComponent("spBg2", GameSpine);

    }

    constructor() {
        super()
        this.skinName = 'activity/prefabs/views/348/Actview348'
    }

    public initRunData(args?: any): void {
        this._passNode.active = false
        this._baseBlockEnd.node.active = false
        this._changViewSpine.node.active = false
        this._doubleSpine.node.active = false
        this._clickSpine.node.active = false
        this._flyIcon.node.parent.active = false
        this.stopTimer()
    }

    private _updateConfigRes() {
        this._resConfig = useConfig[this.code] ?? useConfig[348]
        let config = this._resConfig
        this._bg_main.source = config.bg;
        // this._tittleNode.source = config.topTittleBg
        this._discountNode.source = config.topEventBg
        this._doubleNode.source = config.topEventBg;

        this._discountPos.source = config.rightEventIcon;
        this._doubPos.source = config.leftEventIcon;

        this._spBg1.source = config.spine1;
        this._spBg1.play(config.spine1AniName, true, true);
        if (config.spine2) {
            this._spBg2.node.active = true;
            this._spBg2.source = config.spine2;
            this._spBg2.play(config.spine2AniName, true, true)
        }
        else {
            this._spBg2.node.active = false

        }
    }

    public updateView(params?: any): void {
        super.updateView(params)

        let eleCfg = ActivityElementLO.get(this.code);
        if (eleCfg && eleCfg.element) {
            let code28 = JSON.parse(eleCfg.element);
            let a = (NoticeType.ALL_ACTIVITY[code28])
            NoticeMgr.Ins.addNoticeListener(a, this._conver_btn.node)
            this._conver_btn.node.active = true;
        }
        else {
            this._conver_btn.node.active = false;
        }

        this._updateConfigRes()
        this._clickPos_use = undefined
        this._chapter_rew_delay = undefined
        this._double_time = 0
        let infoData: ActView348Info = this.data
        this._curChapter = undefined
        this._maxLayer_curChatper = undefined
        this.updateCurLayerAndChatper(infoData.layer, infoData.chapter)
        this.clearAllNode()
        this.initMap()
        this.initData()
        this.updateBuffLbShow()
        this.openEventView()
    }

    /**更新标题以及一些数据, */
    updateCurLayerAndChatper(layer: number, chapter: number) {
        this._curLayer = layer
        if (!this._curChapter || (chapter != this._curChapter)) {
            this._curChapter = chapter
            //去更新这一层的最大值
            let maxlayer = 0
            NewMagpieLayerLO.store.foreach((key, value, index) => {
                if (value.chapterId == this._curChapter) {
                    if (value.layerId > maxlayer) {
                        maxlayer = value.layerId
                    }
                }
            })
            this._maxLayer_curChatper = maxlayer
        }
        this._curLayer_1.string = i18n`第${this._curChapter}章第${this._curLayer}层`

        let config = this.info.config;
        let costs = config[2]
        let reallyCost = undefined
        layer = chapter
        for (let i = 0; i < costs.length; i++) {
            let aaa = costs[i];
            let min = aaa[0];
            let max = aaa[1]
            if (min == layer
                || max == layer
                || (layer > min && layer < max)
                || layer == 1) {
                reallyCost = aaa[2][0]
                break
            }
        }
        if (reallyCost) {
            this._configCost_1 = [reallyCost]

            let type = reallyCost[0];
            let costCode = reallyCost[1]
            let num = reallyCost[2]
            let loader = EntityDataLoader.Ins.getDataLoader({ type: type, code: costCode })

            this._cost_icon.source = loader.icon;
            this._costNum_1.string = String(num)
        }
        this._cost_icon.node.scale = 0.65
    }


    stop_useTimer() {
        if (this._timerOut) {
            clearTimeout(this._timerOut)
            this._timerOut = undefined
        }
    }


    playPassSpine() {
        let c = i18n`恭喜获得第${this._curChapter}章奖励`;
        let a = {
            reward: this._chapter_rew_delay,
            num: c
        }

        UIMgr.Ins.open(ActView348EndView, UILayerType.View, a)
        this._passNode.active = false
        return
    }

    protected addEvents(): void {
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.openHelpView, this)
        this._btn_rank_guild.addListener(BtnEventType.OnTouchEnd, this.openRewardView, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_1, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.refreInfo, this)
        this._conver_btn.addListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);




    }

    protected removeEvents(): void {
        this.DealReward()

        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.openHelpView, this)
        this._btn_rank_guild.removeListener(BtnEventType.OnTouchEnd, this.openRewardView, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_1, this)
        this._conver_btn.removeListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.refreInfo, this)
        let eleCfg = ActivityElementLO.get(this.code);
        if (eleCfg && eleCfg.element) {
            let code28 = JSON.parse(eleCfg.element);

            let a = (NoticeType.ALL_ACTIVITY[code28])
            NoticeMgr.Ins.removeNoticeListener(a)
        }


        this._chapter_rew_delay = undefined

        this.clearAllNode()
        this._curChapter = undefined
        this._maxLayer_curChatper = undefined
        this._double_time = 0

        this._changViewSpine.node.active = false;
        this._passNode.active = false
        this._changViewSpine.setCompleteListener(null)
        this.stop_useTimer()
        let node = this._flyIcon.node.parent
        node.stopAllActions()

    }

    /**
 * 打开兑换界面
 */
    private _onConverBtnTouchEndHandler() {
        let eleCfg = ActivityElementLO.get(this.code);
        if (!eleCfg) {
            PopMgr.Ins.show("找不到对应活动");
            return
        }
        let converCode = JSON.parse(eleCfg.element);
        if (converCode && ActivityModule.Ins.getData(converCode)) {
            ActivityModule.Ins.openViewByCode(converCode);
        } else {
            PopMgr.Ins.show("找不到对应活动");
        }
    }

    public commonOperationHandle_1(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }
        let code = args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]
        //先不处理奖励
        EntityDataParser.Ins.handleClientRewardAndCost(undefined, (<any>s2c).clientCost, false);
        this._chapter_rew_delay = undefined
        this._endData = undefined
        if (s2c.clientReward) {
            this._chapter_rew_delay = s2c.clientReward
            let rewardList = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward);
            this._endData = rewardList.rewardList
        }
    }

    /**数据回来了 */
    refreInfo(args, args1) {
        let code = args1[0]
        if (code == this.code) {
            let data_348: ActView348Info = this.data
            if (this._curChapter != data_348.chapter) {
                this.DealReward()
                this.stop_useTimer()
                this._changViewSpine.node.active = true;
                this._passNode.active = true;
                this._changViewSpine.play('ui_migong_yunceng', false, true);
                this._changViewSpine.setCompleteListener(() => {
                    this._changViewSpine.node.active = false;
                    this._passNode.active = false
                    this._changViewSpine.setCompleteListener(null)
                })
                this._timerOut = setTimeout(() => {
                    this.updateView()
                    this.stop_useTimer()
                }, 500);
                return
            }
            this.updateCurLayerAndChatper(data_348.layer, data_348.chapter)
            this.updateEndBox()
            if (this._curLayer == this._maxLayer_curChatper) {
                this.playPassSpine()
                this.DealReward()
                this.updateBuffLbShow()
                return
            }
            //情况有点多
            //1.点击当前层的商店，不需要移动，只要更新buff并且用最普通的界面获得奖励
            if (UIMgr.Ins.isOpen(ActView348ShopView)) {
                if (this._endData) {
                    UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })
                }
                this.DealReward()
                this.updateBuffLbShow()
                this._passNode.active = false
                return
            }
            //2.点击下一层的，造成界面移动
            if (this._clickData_use && this._clickNode_use) {
                let eventConfig = NewMagpieEventLO.get(this._clickData_use.eventId[1])
                if (eventConfig.type == ENewMagpieEventType_Activity_Enum.RandEvent) {
                    let info_1 = this.info
                    let buffEffect = info_1.config[4];
                    let typeNew = buffEffect[eventConfig.buff[0] - 1][5]

                    if (typeNew && typeNew == ENewMagpieBuffType_Activity_Enum.HPRecover) {
                        //界面关闭处理
                        // fun = this.DealReward.bind(this)
                    }
                    else {
                        this.DealReward()
                    }

                    let tipsData: Actview348TipsViewData = {
                        type: 1,
                        question: eventConfig.desc,
                        itemInfo: undefined,
                        buff: typeNew,
                        // fun: fun,
                        flyFun: this.flyFun.bind(this),
                        actCode: this.code
                    }

                    UIMgr.Ins.open(Actview348TipsView, UILayerType.View, tipsData)
                    //如果是就关闭界面再处理
                }
                else {
                    if (this._endData) {
                        UIMgr.Ins.open(CommonRewardView, UILayerType.View, { entityList: this._endData })
                    }
                    this.DealReward()
                    this.updateBuffLbShow()
                }

                let clicknode: cc.Node = this._clickNode_use
                let x = clicknode.position.x
                let y = clicknode.position.y
                let prex = this._preNode.x
                let prey = this._preNode.y
                let moveY = -(y - prey)
                if (this._curLayer > this._maxLayer_curChatper - 4) moveY = 0
                let act_1 = cc.moveBy(0.5, cc.v2(-(x - prex), moveY))
                let act_2 = cc.callFunc(() => {
                    let moveDir = 0;
                    if (x > prex) {
                        moveDir = 1
                    }
                    else if (x < prex) {
                        moveDir = -1
                    }
                    this._preNode = clicknode
                    this.changMapNode(moveDir)
                    this.changMapData()
                    this._clickData_use = undefined
                    this._clickNode_use = undefined
                    this._passNode.active = false
                })
                let act_end = cc.sequence(act_1, act_2)
                this._blockParentNode.runAction(act_end)
                return
            }
            this.DealReward()
            this.updateBuffLbShow()
            //3.事件造成的数据刷新
            if (data_348.option != 0 && Object.keys(data_348.curLayer).length > 0) {
                let mid = data_348.grid
                let gridData = data_348.curLayer[mid - 1]
                if (gridData) {
                    let eventConfig = NewMagpieEventLO.get(gridData[1])
                    if (eventConfig.type == ENewMagpieEventType_Activity_Enum.Chose) {
                        // 用特殊界面
                        let choose = data_348.option
                        let lb = undefined
                        let rew = undefined
                        if (choose == 1) {
                            lb = eventConfig.rewardDesc[0]
                            rew = eventConfig.optionRewards[0]
                        }
                        else if (choose == 2) {
                            lb = eventConfig.rewardDesc[1]
                            rew = eventConfig.optionRewards[1]
                        }
                        let tipData: Actview348TipsViewData = {
                            question: lb,
                            itemInfo: rew,
                            type: 2,
                            actCode: this.code
                        }
                        UIMgr.Ins.open(Actview348TipsView, UILayerType.View, tipData)
                    }
                }
                this._passNode.active = false
                return
            }
        }
    }


    DealReward() {
        if (this._chapter_rew_delay) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._chapter_rew_delay, undefined, false);
            this._chapter_rew_delay = undefined
        }
    }


    flyFun(type: number, icon: string) {
        this._passNode.active = true

        let node = this._flyIcon.node.parent
        node.setPosition(this._clickPos_use)
        node.active = true

        this._flyIcon.source = icon
        let endPos: cc.Vec2 = undefined
        if (type == ENewMagpieBuffType_Activity_Enum.DoubleReward) {
            let pos = cc.v2(-105, 0);
            let pos1 = this._double_lb.node.parent.convertToWorldSpaceAR(pos)
            endPos = this.root.convertToNodeSpaceAR(pos1)

        }
        else if (type == ENewMagpieBuffType_Activity_Enum.HPRecover) {
            let height = this.root.height;
            let x = -(this.root.width / 2) + 50;
            let y = (height / 2) - 50;
            endPos = cc.v2(x, y)
        }
        else if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
            let pos = cc.v2(-105, 0);
            let pos1 = this._discount_lb.node.parent.convertToWorldSpaceAR(pos)
            endPos = this.root.convertToNodeSpaceAR(pos1)
        }
        if (endPos) {
            let act = cc.moveTo(0.7, endPos)
            let act_1 = cc.callFunc(() => {
                this._passNode.active = false;
                node.active = false
                this.updateBuffLbShow()
                if (type == ENewMagpieBuffType_Activity_Enum.HPRecover) {
                    this.DealReward()
                }
            })
            let act_end = cc.sequence(act, act_1);
            node.runAction(act_end)
        }
        else {
            this._passNode.active = false;
            node.active = false
            this.updateBuffLbShow()
            if (type == ENewMagpieBuffType_Activity_Enum.HPRecover) {
                this.DealReward()
            }
        }
    }



    endFunc() {
        if (this._curLayer == this._maxLayer_curChatper - 1) {
            this._passNode.active = true
            //领取奖励
            let data: ActView348Info = this.data
            let num = data.nextLayer[0][0]
            let s2c: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ id: ActView348DoEvent.walk, num: num })
            }
            ActivityModule.Ins.doCommonOperation(s2c)
        }
        else if (this._curLayer == this._maxLayer_curChatper) {
            this._passNode.active = true
            //下一层
            let s2c: DoCommonOperation_Activity_C2S = {
                code: this.code,
                jsonArgs: JSON.stringify({ id: ActView348DoEvent.next })
            }
            ActivityModule.Ins.doCommonOperation(s2c)
        }
        else {
            PopMgr.Ins.show(i18n('只能往前探索'))
        }
    }

    clickFun(clickData: ActView348ItemCompData, clickNode: cc.Node) {
        this._clickData_use = undefined
        this._clickNode_use = undefined
        if (this._curLayer == this._maxLayer_curChatper - 1) {
            PopMgr.Ins.show(i18n('只能往前探索'))
            return
        }

        if (clickData.showTips) {
            //检查道具
            if (!EntityDataLoader.Ins.checkEnough(this._configCost_1)) {
                PopMgr.Ins.show(i18n('道具不足'))
                return
            }

            //这里才去记录，其他都不需要
            this._passNode.active = true
            this._clickData_use = clickData
            this._clickNode_use = clickNode
            let pos_1 = clickNode.convertToWorldSpaceAR(cc.v2(0, 50));
            let pos_2 = this.root.convertToNodeSpaceAR(pos_1)
            this._clickPos_use = pos_2
            this._clickSpine.node.setPosition(pos_2)
            let eventConfig = NewMagpieEventLO.get(clickData.eventId[1])
            let type = eventConfig.type;
            let name = 'ui_migong_dianji'
            if (type == ENewMagpieEventType_Activity_Enum.RandomBoxWithLimit) {
                name = 'ui_migong_shijianyanhua'
            }
            this._clickSpine.source = `activity/ui/348/spine/${name}`
            this._clickSpine.node.active = true;
            this._clickSpine.play(name, false, true)


            this._clickSpine.setCompleteListener(() => {
                //cli
                let comp = clickNode.getComponent(ActView348ItemComp);
                let cli_data_1 = comp.data;
                cli_data_1.showPos = true;
                comp.data = cli_data_1

                //pre
                let pre_com = this._preNode.getComponent(ActView348ItemComp);
                let pre_data = pre_com.data;
                pre_data.showPos = false;
                pre_com.data = pre_data

                this._clickSpine.node.active = false
                if (this._double_time > 0) {
                    if (type == ENewMagpieEventType_Activity_Enum.Box ||
                        type == ENewMagpieEventType_Activity_Enum.BigBox) {
                        this._clickSpine.setCompleteListener(null)
                        this._doubleSpine.node.setPosition(0, pos_2.y + 200)
                        this._doubleSpine.node.active = true
                        this._doubleSpine.play('ui_migong_shuangbeijiangli', false, true)
                        this._doubleSpine.timeScale = 2
                        this._doubleSpine.setCompleteListener(() => {
                            this._doubleSpine.node.active = false
                            let s2c: DoCommonOperation_Activity_C2S = {
                                code: this.code,
                                jsonArgs: JSON.stringify({ id: ActView348DoEvent.walk, num: clickData.eventId[0] })
                            }
                            ActivityModule.Ins.doCommonOperation(s2c)
                            this._doubleSpine.setCompleteListener(null)
                        })
                        return
                    }
                }
                let s2c: DoCommonOperation_Activity_C2S = {
                    code: this.code,
                    jsonArgs: JSON.stringify({ id: ActView348DoEvent.walk, num: clickData.eventId[0] })
                }
                ActivityModule.Ins.doCommonOperation(s2c)
                this._clickSpine.setCompleteListener(null)
            })
        }
        else if (clickData.showPos) {
            //如果是商店就打开商店，不是就跳过
            if (clickData.eventId) {
                let eventConfig = NewMagpieEventLO.get(clickData.eventId[1])
                if (eventConfig.type == ENewMagpieEventType_Activity_Enum.Shop) {
                    this.openShopView()
                    return
                }
            }
            PopMgr.Ins.show(i18n('只能往前探索'))
        }
        else {
            PopMgr.Ins.show(i18n('只能往前探索'))
        }
    }



    /////////////////////////////////////////////////////////////////////////移动后生成数据-----处理数据//////////////////////////////////////////////////////////////

    //先改变场景。后更新信息
    changMapNode(moveDir: number) {

        let prey = this._preNode.y
        let prex = this._preNode.x
        let isNeedClear = true
        if (this._curLayer > this._maxLayer_curChatper - 4) {
            isNeedClear = false
        }

        //清除节点,并且移动节点位置
        {
            let children = this._blockParentNode.children
            for (let j = children.length - 1; j >= 0; j--) {
                let value = children[j]
                let y = value.y
                let x = value.x
                if (isNeedClear && y < prey) {
                    this.recoverNode(value)
                    continue
                }
                let comp = value.getComponent(ActView348ItemComp)
                if (comp) {
                    if (Math.abs((x - prex) / this._dex) > 3) {
                        if (x > prex) {
                            value.x = prex - this._dex * 3
                        }
                        else {
                            value.x = prex + this._dex * 3
                        }
                    }
                }
                else {
                    //云朵
                    if (y <= (prey + this._dey)) {
                        this.recoverNode(value)
                    }
                    else {
                        //移动云朵位置
                        value.x = x + (this._dex) * moveDir
                    }
                }
            }
        }
        let isNeedCreator = true
        if (this._curLayer > this._maxLayer_curChatper - 6) {
            isNeedCreator = false
        }

        if (isNeedCreator && !this.isCanSeeEndBox()) {
            let topy = this._maxY + this._dey
            this._maxY = topy

            for (let j = 0; j < 7; j++) {
                //顶部创建一行
                let x = prex
                if (j >= 1 && j <= 3) {
                    x = x - this._dex * j
                }
                else if (j > 3) {
                    x = x + this._dex * (j - 3)
                }
                let node = this.getNode_348()
                node.parent = this._blockParentNode
                node.x = x
                node.y = topy
                node.zIndex = -node.y
            }

            let cloud = this.getCloudNode();
            cloud.parent = this._blockParentNode
            cloud.x = prex
            cloud.y = topy
            cloud.zIndex = -cloud.y
        }

        //显示宝箱
        if (!this._baseBlockEnd.node.active) {
            if (this.isCanSeeEndBox()) {
                this.moveEndBox()
            }
            else {
                //隐藏最后一个宝箱
                this._baseBlockEnd.node.active = false
            }
        }
    }
    //改数据
    changMapData() {
        //只要改当前行和下一行的数据
        let infoData: ActView348Info = this.data;
        let nextLayer = infoData.nextLayer;
        let midPosGrid = infoData.grid
        this._blockParentNode.children.forEach((node) => {
            let comp = node.getComponent(ActView348ItemComp)
            if (!comp) {
                return
            }
            if (node.y == this._preNode.y) {
                // //当前行
                let data = comp.data;
                data.showTips = false
                data.showPos = false
                if (node.x == this._preNode.x) {
                    data.showPos = true
                    comp.pos.opacity = 255
                }
                else {
                    comp.pos.opacity = 0
                }
                // comp.data = data
                comp.hideTips();
                comp.checkNeedGray()
            }
            else if (node.y == this._preNode.y + this._dey) {
                //下一行,需要赋值数据
                let showTips = false
                let compEvnData = undefined
                if (node.x == this._preNode.x) {
                    showTips = true
                    compEvnData = nextLayer[midPosGrid - 1]
                }
                else if (node.x > this._preNode.x) {
                    //右边
                    let a = (node.x - this._preNode.x) / this._dex;
                    if (a == 1) showTips = true
                    let index = (a + midPosGrid - 1) > (nextLayer.length - 1) ? 0 : (a + midPosGrid - 1)
                    compEvnData = nextLayer[index]
                }
                else {
                    //左边
                    let a = (this._preNode.x - node.x) / this._dex;
                    if (a == 1) showTips = true
                    let index = (midPosGrid - 1 - a) < 0 ? (nextLayer.length - 1) : (midPosGrid - 1 - a)
                    compEvnData = nextLayer[index]
                }
                let compData: ActView348ItemCompData = {
                    showPos: false,
                    showTips: showTips,
                    eventId: compEvnData,
                    clickCb: this.clickFun.bind(this),
                    actCode: this.code


                }
                comp.data = compData
            }
            else if (node.y == this._preNode.y - this._dey) {
                //最后几层要更新
                let data = comp.data;
                if (data) {
                    data.showTips = false
                    data.showPos = false
                    comp.hideTips();
                    comp.pos.opacity = 0
                    comp.checkNeedGray()
                }
            }
        })

        this.openEventView()
        this.openShopView()
        this.updateEndBox()
    }





    ////////////////////////////////////////////////////////////////////一堆判断//////////////////////////////////////////////////////


    /**是否能看见最后一个宝箱 */
    isCanSeeEndBox() {
        return this._curLayer >= this._maxLayer_curChatper - 4
    }

    /**生成宝箱动画 */
    moveEndBox() {
        //出现最后一个宝箱
        this._baseBlockEnd.node.active = true
        this._baseBlockEnd.node.setPosition(this._endBoxPos.x + 100, this._endBoxPos.y + 100)
        let act_0 = cc.moveTo(0.5, this._endBoxPos)
        this._baseBlockEnd.node.runAction(act_0)
        this.updateEndBox()
    }

    /**更新最后一个宝箱， */
    updateEndBox() {
        //到达最后一层，显示提示
        if (this.isCanSeeEndBox()) {
            let data: ActView348ItemCompData = {
                showPos: false,
                showTips: false,
                eventId: undefined,
                clickCb: this.endFunc.bind(this),
                isEndBox: true,
                actCode: this.code
            }
            if (this._curLayer == this._maxLayer_curChatper - 1) {
                data.showTips = true
            }
            this._baseBlockEnd.setResConfig(this._resConfig)
            this._baseBlockEnd.data = data
        }
    }

    //////////////////////////////////////////////////////////对象池//////////////////////////////////////////////////////////////////////////////////////////////////////
    getNode_348(): cc.Node {
        let node = this._nodeList.pop() ?? cc.instantiate(this._baseBlock)
        let comp = node.getComponent(ActView348ItemComp)
        comp.resetData()
        comp.setResConfig(this._resConfig)
        return node
    }

    recoverNode(node: cc.Node) {
        let comp = node.getComponent(ActView348ItemComp)
        if (comp) {
            comp.resetData()
            node.removeFromParent()
            this._nodeList.push(node);
        }
        else {
            node.removeFromParent()
            this._cloudNodeList.push(node)
        }
    }

    getCloudNode(): cc.Node {
        let node = this._cloudNodeList.pop() ?? cc.instantiate(this._cloud)
        return node
    }

    clearAllNode() {
        let a = this._blockParentNode.children
        for (let i = a.length - 1; i >= 0; i--) {
            let node = a[i]
            this.recoverNode(node)
        }
    }

    ///////////////////////////////////////////////////不修改的代码////////////////////////////////////////////////////////

    openHelpView() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }


    openRewardView() {
        UIMgr.Ins.open(ActView348RewardView, UILayerType.View, this.code)
    }

    /**更新buff */
    updateBuffLbShow() {
        let data: ActView348Info = this.data;
        let buffs = Object.keys(data.buffs).length
        this._double_time = 0
        let discount_times = 0
        if (buffs != 0) {
            data.buffs.forEach((value) => {
                let type = value[0];
                if (type == ENewMagpieBuffType_Activity_Enum.DoubleReward) {
                    this._double_time = value[1]
                }
                else if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                    discount_times = value[1]
                }
            })
        }
        //配置
        let config = this.info.config[4]
        let discount = 1
        for (let i = 0; i < config.length; i++) {
            let type = config[i][0];
            if (type == ENewMagpieBuffType_Activity_Enum.ShopDiscount) {
                discount = (1000 - config[i][4]) / 100
                break
            }
        }

        let doub_1 = i18n('<color=#2a2a36>接下来</color></outline>')
        let doub_2 = i18n`<color=#1c8c8e> ${this._double_time}次 </color></outline>`
        let doub_3 = i18n('<color=#2a2a36>寻宝奖励必定翻倍</color></outline>')
        this._double_lb.string = doub_1 + doub_2 + doub_3

        let buy_1 = i18n('<color=#2a2a36>能以</color></outline>')
        let buy_2 = i18n`<color=#c52122> ${discount}折 </color></outline>`
        let buy_3 = i18n('<color=#2a2a36>优惠在寻宝商店中购买</color></outline>')
        let buy_4 = i18n`<color=#1c8c8e> ${discount_times}次 </color></outline>`
        let buy_5 = i18n('<color=#2a2a36>商品</color></outline>')
        this._discount_lb.string = buy_1 + buy_2 + buy_3 + buy_4 + buy_5
    }

    openEventView() {
        let infoData: ActView348Info = this.data
        if (infoData.option == 0 && Object.keys(infoData.curLayer).length > 0) {
            let mid = infoData.grid
            let gridData = infoData.curLayer[mid - 1]
            if (gridData) {
                let eventConfig = NewMagpieEventLO.get(gridData[1])
                if (eventConfig.type == ENewMagpieEventType_Activity_Enum.Chose) {
                    let data: Actview348TalkViewData = {
                        question: eventConfig.question,
                        lb1: eventConfig.option[0],
                        lb2: eventConfig.option[1],
                        clickCB: (ret: { type: number }) => {
                            let s2c: DoCommonOperation_Activity_C2S = {
                                code: this.code,
                                jsonArgs: JSON.stringify({ id: ActView348DoEvent.choose, num: ret.type })
                            }
                            ActivityModule.Ins.doCommonOperation(s2c)
                        }
                    }
                    UIMgr.Ins.open(Actview348TalkView, UILayerType.View, data)
                }
            }
        }
    }

    openShopView() {
        let infoData: ActView348Info = this.data;
        if (Object.keys(infoData.shop).length > 0) {
            let iData: ActView348ShopViewData = {
                code: this.code,
                tittleStr: this._resConfig.shopTittle
            }

            UIMgr.Ins.open(ActView348ShopView, UILayerType.View, iData)
        }
    }

    /////////////////////////////////////////////第一次进入游戏给生成的节点赋值数据////////////////////////////////////////////////////////////////




    /**第一次进来初始化地图 */
    initMap() {
        this._blockParentNode.y = 110
        this._blockParentNode.x = 0
        this._maxY = undefined
        //只设置位置和active，不涉及数据
        let row = 6
        let col = 7
        let _oriX = this._origMidPos.x
        let _oriY = this._origMidPos.y
        if (this.isCanSeeEndBox()) {
            row = 4
            col = 7
            this._baseBlockEnd.node.active = true
            this._baseBlockEnd.node.setPosition(this._endBoxPos)
        }
        else {
            this._baseBlockEnd.node.active = false
            //需要记录最大maxy
            this._maxY = _oriY + (row - 1) * this._dey
        }
        for (let i = 0; i < row; i++) {
            for (let j = 0; j < col; j++) {
                let y = _oriY + i * this._dey
                let x = _oriX
                //第一层的话，只生产一个
                if (i == 0 && this._curLayer == 0 && j > 0) {
                    continue
                }
                if (j >= 1 && j <= 3) {
                    //左边
                    x = _oriX - this._dex * j
                }
                else if (j > 3) {
                    ///右边
                    x = _oriX + this._dex * (j - 3)
                }
                let node = this.getNode_348()
                node.parent = this._blockParentNode
                node.x = x
                node.y = y
                node.zIndex = -node.y
            }
        }
    }

    /**第一次进来给数据 */
    initData() {
        this._preNode = undefined
        //设置数据
        let can = this.isCanSeeEndBox()
        if (can) {
            this.enterCanSeeEndBox_data()
        }
        else {
            this.enterUnSeeEndBox_data()
        }

        //云朵生成
        if (this._preNode) {
            let maxCloudy = this._origMidPos.y + 5 * this._dey
            if (can) {
                maxCloudy = this._origMidPos.y + 3 * this._dey
            }
            for (let i = 0; i < 4; i++) {
                let y = this._preNode.y + this._dey * (i + 2)
                if (y <= maxCloudy) {
                    let node = this.getCloudNode();
                    node.parent = this._blockParentNode
                    node.x = this._preNode.x;
                    node.y = y
                    node.zIndex = -node.y
                }
            }
        }
    }



    /**看不见最后奖励的数据赋值*/
    enterUnSeeEndBox_data() {
        let infoData: ActView348Info = this.data
        let oriX = this._origMidPos.x
        let oriY = this._origMidPos.y
        let midPosGrid = infoData.grid
        this._blockParentNode.children.forEach((node) => {
            //无需判断，最下面的中间直接就是标志位
            let nodex = node.x
            let nodey = node.y
            let compEvnData = undefined
            let some = (nodey - oriY) / this._dey
            let layerData = undefined
            let showPos = 0
            let showTips = 0
            if (some == 0) {
                layerData = infoData.curLayer
                showPos++
            }
            else if (some == 1) {
                layerData = infoData.nextLayer
                showTips++
            }
            if (layerData && layerData.length > 0) {
                if (nodex == oriX) {
                    showPos++
                    showTips++
                    compEvnData = layerData[midPosGrid - 1]
                }
                else if (nodex > oriX) {
                    //右边
                    let a = (nodex - oriX) / this._dex;
                    if (a == 1) showTips++
                    let index = (a + midPosGrid - 1) > (layerData.length - 1) ? 0 : (a + midPosGrid - 1)
                    compEvnData = layerData[index]
                }
                else {
                    //左边
                    let a = (oriX - nodex) / this._dex;
                    if (a == 1) showTips++
                    let index = (midPosGrid - 1 - a) < 0 ? (layerData.length - 1) : (midPosGrid - 1 - a)
                    compEvnData = layerData[index]
                }
            }
            else if (layerData && Object.keys(layerData).length == 0) {
                showPos++
            }


            let compData: ActView348ItemCompData = {
                showPos: showPos == 2,
                showTips: showTips == 2,
                eventId: compEvnData,
                clickCb: this.clickFun.bind(this),
                actCode: this.code

            }
            if (showPos == 2) {
                this._preNode = node
            }
            let comp = node.getComponent(ActView348ItemComp);
            comp.data = compData
        })
    }
    /** 看见最后宝箱的数据赋值*/
    enterCanSeeEndBox_data() {
        //顶部数据赋值
        let infoData: ActView348Info = this.data
        this.updateEndBox()
        //其他数据赋值
        //因为是第一次进来，所以直接可以判断数据在哪里
        let oriX = this._origMidPos.x
        let oriY = this._origMidPos.y
        let midPosGrid = infoData.grid
        if (infoData.curLayer.length == 1) {
            //通关
            this._blockParentNode.children.forEach((node) => {
                let nodex = node.x
                let nodey = node.y
                let some = (nodey - oriY) / this._dey
                let preLayerData: [] = infoData[`preLayer${some + 1}`]
                let compEvnData = undefined
                let showPos = false

                if (nodex == oriX) {
                    compEvnData = preLayerData[midPosGrid - 1]
                    if (nodey == oriY + 3 * this._dey) {
                        showPos = true
                    }
                }
                else if (nodex > oriX) {
                    //右边
                    let a = (nodex - oriX) / this._dex;
                    let index = (a + midPosGrid - 1) > (preLayerData.length - 1) ? 0 : (a + midPosGrid - 1)
                    compEvnData = preLayerData[index]
                }
                else {
                    //左边
                    let a = (oriX - nodex) / this._dex;
                    let index = (midPosGrid - 1 - a) < 0 ? (preLayerData.length - 1) : (midPosGrid - 1 - a)
                    compEvnData = preLayerData[index]
                }



                let compData: ActView348ItemCompData = {
                    showPos: showPos,
                    showTips: false,
                    eventId: compEvnData,
                    clickCb: this.clickFun.bind(this),
                    actCode: this.code
                }
                let comp = node.getComponent(ActView348ItemComp);
                comp.data = compData
            })
        }
        else {
            //还没有通关，
            let layer = infoData.layer
            let dddy = layer - 46
            let cur_use_y = oriY + dddy * this._dey
            //oriY--46
            this._blockParentNode.children.forEach((node) => {
                let nodex = node.x
                let nodey = node.y
                let compEvnData = undefined
                let layerData = undefined
                let showPos = 0
                let showTips = 0
                if (nodey == cur_use_y) {
                    //cur
                    layerData = infoData.curLayer;
                    showPos++
                }
                else if (nodey == cur_use_y + this._dey) {
                    //next
                    layerData = infoData.nextLayer
                    showTips++
                }
                else {
                    //pre
                    if (nodey < cur_use_y) {
                        let preNum = (cur_use_y - nodey) / this._dey
                        layerData = infoData[`preLayer${preNum}`];
                    }
                }
                if (layerData) {
                    if (nodex == oriX) {
                        compEvnData = layerData[midPosGrid - 1]
                        showPos++
                        showTips++
                    }
                    else if (nodex > oriX) {
                        //右边
                        let a = (nodex - oriX) / this._dex;
                        if (a == 1) showTips++
                        let index = (a + midPosGrid - 1) > (layerData.length - 1) ? 0 : (a + midPosGrid - 1)
                        compEvnData = layerData[index]
                    }
                    else {
                        //左边
                        let a = (oriX - nodex) / this._dex;
                        if (a == 1) showTips++
                        let index = (midPosGrid - 1 - a) < 0 ? (layerData.length - 1) : (midPosGrid - 1 - a)
                        compEvnData = layerData[index]
                    }
                }


                let compData: ActView348ItemCompData = {
                    showPos: showPos == 2,
                    showTips: showTips == 2,
                    eventId: compEvnData,
                    clickCb: this.clickFun.bind(this),
                    actCode: this.code
                }
                if (showPos == 2) {
                    this._preNode = node
                }
                let comp = node.getComponent(ActView348ItemComp);
                comp.data = compData

            })
        }



    }




}




