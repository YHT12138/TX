import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act340CanData, Act340CanType, ActView340Item } from "./ActView340Item";
import { ActView340Chose } from "./ActView340Chose";
import { ActView340RewardPanel } from "./ActView340RewardPanel";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { NoticeType } from "../../../notice/NoticeType";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import { CommonModule } from "../../../common/CommonModule";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BagModule } from "../../../bag/BagModule";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { TimerManager } from "../../../../core/manager/TimerManager";


@RefClass
export class ActView340 extends ActivityBaseView {

    protected _btn_add: GameButton;
    protected _btn_choose: GameButton;
    protected _btn_help: GameButton;
    protected _btn_reward: GameButton;
    protected _btn_shop: GameButton;
    protected _btn_next: GameButton;
    protected _btn_one_tap: GameButton;
    protected _btn_block: GameButton;

    protected _lb_time: cc.Label;
    protected _lb_layer: cc.Label;
    protected _lb_layer_type: cc.Label;
    protected _lb_tip: cc.Label;

    protected _icon_big_reward: GameSprite;
    protected _icon_sp_reward: GameSprite;
    protected _icon_sp_tip: GameSprite;


    protected _spine_up: GameSpine;
    protected _spine_down: GameSpine;
    protected _spine_break: GameSpine;
    protected _spine_reward: GameSpine;
    protected _spine_door: GameSpine;

    protected _spine_tip: GameSpine;
    protected _spine_tip_d: GameSpine;


    protected _node_fly: cc.Node;
    protected _node_fly_tmp: cc.Node;
    protected _node_content: cc.Node;

    protected _node_ui: cc.Node;
    protected _node_scroll: cc.Node;
    protected _node_bg_main: cc.Node;
    protected _node_block_move: cc.Node;

    protected _list_can: ScrollerListComponent<Act340CanData>;
    protected _list_can_copy: ScrollerListComponent<Act340CanData>;

    protected _resourseBar: ResourceBarComponent;

    protected _ButtonToNextIcon: GameSprite;
    protected _NodeBreakTmp: cc.Node;

    private _ButtonNewCode: GameSprite;
    private _ButtonNewCodeTimerLb: GameLabel;




    protected _m_isToNext = false;    // 是否正在进入下一层
    protected _m_isInOneTap = false;  // 是否在一键探索
    protected _m_autoBtnTimer: number;  // 计时器
    protected _m_flynode_pool = new List<cc.Node>(); // 飞入气泡的对象池
    protected _m_breaknode_pool = new List<cc.Node>(); // 砸罐子动作的对象池
    protected _m_tap_speed = 0.15;     // 一键砸罐子的速度

    protected _m_content = undefined; // 配置相关
    protected _m_cost = undefined; // 消耗道具
    protected _m_common_reward: { [code: number]: [number, number, number] } = {};  // 普通奖励
    protected _m_big_reward: { [code: number]: [[number, number, number], number] } = {};  // 终极奖励
    protected _m_sp_reward: { [code: number]: [number, number, number] } = {};  // 特殊奖励
    protected _m_tmp_tip: { [layer: number]: number } = {}; // 记录这层的特殊奖励弹窗有没有弹出过

    protected _m_reward_code;  // 用于奖励弹窗关闭时的特判
    protected _m_one_tap;      // 用于奖励弹窗关闭时的特判

    protected _exchangeCode: number;

    protected _delayChange: number = 0;
    protected _breakEffectYOffset: number = -40;

    protected readonly FloorConfig: { [type: number]: string } = {
        [Act340CanType.LOW]: i18n`诡秘之地`,
        [Act340CanType.MID]: i18n`幽灵秘境`,
        [Act340CanType.HIGH]: i18n`狼人秘境`,
    }

    protected readonly CanConfig: { [type: number]: { normalImg: string, breakImg: string, openAnim: string, source1?: string, source2?: string, aniName2?: string } } = {
        [Act340CanType.LOW]: {
            normalImg: 'activity/ui/340/auto/wsj_icon_guan3',
            breakImg: 'activity/ui/340/auto/wsj_icon_sui3',
            openAnim: 'chui',
        },
        [Act340CanType.MID]: {
            normalImg: 'activity/ui/340/auto/wsj_icon_guan2',
            breakImg: 'activity/ui/340/auto/wsj_icon_sui2',
            openAnim: 'chui',
        },
        [Act340CanType.HIGH]: {
            normalImg: 'activity/ui/340/auto/wsj_icon_guan1',
            breakImg: 'activity/ui/340/auto/wsj_icon_sui1',
            openAnim: 'chui',
        },
    }

    protected readonly SpineTipDownAnim: string = 'ui_wangshengjie_teshujianlichuxiang2_1';

    protected readonly FixNextFloorRewardIcon: boolean = true;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/halloween/ActView340';
    }

    init(root: cc.Node): void {
        super.init(root);

        this._btn_add = this.ResBase.getComponent("ButtonAdd", GameButton);
        this._btn_choose = this.ResBase.getComponent("ButtonChoose", GameButton);
        this._btn_help = this.ResBase.getComponent("ButtonHelp", GameButton);
        this._btn_reward = this.ResBase.getComponent("ButtonReward", GameButton);
        this._btn_shop = this.ResBase.getComponent("ButtonShop", GameButton);
        this._btn_next = this.ResBase.getComponent("ButtonToNext", GameButton);
        this._btn_one_tap = this.ResBase.getComponent("ButtonOneTap", GameButton);
        this._btn_block = this.ResBase.getComponent("NodeBlock", GameButton);

        this._lb_time = this.ResBase.getComponent("LabelTime", cc.Label);
        this._lb_layer = this.ResBase.getComponent("LabelLayer", cc.Label);
        this._lb_layer_type = this.ResBase.getComponent("LabelLayerType", cc.Label);
        this._lb_tip = this.ResBase.getComponent("LabelTip", cc.Label);

        this._icon_big_reward = this.ResBase.getComponent("IconFinalReward", GameSprite);
        this._icon_sp_reward = this.ResBase.getComponent("IconSpReward", GameSprite);
        this._icon_sp_tip = this.ResBase.getComponent("IconSpTip", GameSprite);

        this._spine_up = this.ResBase.getComponent("SpineUp", GameSpine);
        this._spine_down = this.ResBase.getComponent("SpineDown", GameSpine);
        this._spine_break = this.ResBase.getComponent("SpineBreak", GameSpine);
        this._spine_reward = this.ResBase.getComponent("SpineReward", GameSpine);
        this._spine_door = this.ResBase.getComponent("SpineDoor1", GameSpine);
        this._spine_tip = this.ResBase.getComponent("SpineTip", GameSpine);
        this._spine_tip_d = this.ResBase.getComponent("SpineTipDown", GameSpine);

        this._node_fly = this.ResBase.getNode("NodeFly");
        this._node_fly_tmp = this.ResBase.getNode("NodeFlyTmp");
        this._node_content = this.ResBase.getNode("NodeContent");

        this._node_ui = this.ResBase.getNode("NodeUI");
        this._node_scroll = this.ResBase.getNode("NodeScroll");
        this._node_bg_main = this.ResBase.getNode("BgMain");
        this._node_block_move = this.ResBase.getNode("NodeBlockMove");

        this._list_can = this.ResBase.getComponent("ListCan", ScrollerListComponent);
        this._list_can_copy = this.ResBase.getComponent("ListCanCopy", ScrollerListComponent);

        this._resourseBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);

        this._ButtonToNextIcon = this.ResBase.getComponent("ButtonToNextIcon", GameSprite);
        this._NodeBreakTmp = this.ResBase.getNode("NodeBreakTmp");

        this._ButtonNewCode = this.ResBase.getComponent("ButtonNewCode", GameSprite);
        this._ButtonNewCodeTimerLb = this.ResBase.getComponent("newCodeTime", GameLabel);
    }

    public initRunData(params?: { activityCode: number }): void {
        this._exchangeCode = null;
        if (params && params.activityCode) {
            this.code = params.activityCode;
            let config = this.info.config;
            this._exchangeCode = config[8];
            this._m_cost = config[6];
        }
    }

    //活动里面套活动
    private _updateBindCodeBtn() {
        this._stopNewCodeTimer();
        let eleCfg = ActivityElementLO.get(this.code);
        let bindCode = undefined
        if (eleCfg && eleCfg.element) {
            bindCode = JSON.parse(eleCfg.element);
        }
        if (bindCode && ActivityModule.Ins.isOpen(bindCode)) {
            this._ButtonNewCode.node.active = true;
            this._ButtonNewCode.source = "ext_ui/activity/entranceIcon/hd_icon_qfhl";
            this._setNewCodeTimer(bindCode);
        }
        else {
            this._ButtonNewCode.node.active = false;
        }
    }

    private _newCodeTimer: NodeJS.Timer = undefined;

    private _stopNewCodeTimer() {
        if (this._newCodeTimer) {
            clearInterval(this._newCodeTimer);
            this._newCodeTimer = undefined;
        }
    }

    private _setNewCodeTimer(newCode: number) {
        this._stopNewCodeTimer();
        let endDt = this._getNewCodeEndTime(newCode)
        let serverTime = TimerManager.Ins.getServerTime()
        let leftTime = endDt - serverTime
        this._ButtonNewCodeTimerLb.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        this._newCodeTimer = setInterval(() => {
            leftTime--;
            if (leftTime <= 0) {
                this._stopNewCodeTimer();
                this._updateBindCodeBtn();
                return
            }
            this._ButtonNewCodeTimerLb.string = TimerManager.Ins.getFormatBySecond3(leftTime)
        }, 1000)
    }

    private _getNewCodeEndTime(newCode: number): number {
        let data = ActivityModule.Ins.getData(newCode);
        let giftsInfo: { code: number, dua: number, st: number, times: number }[] = data.giftL || [];
        let endDt = Number.MAX_VALUE;
        let serverTime = TimerManager.Ins.getServerTime();
        for (let index in giftsInfo) {
            let item = giftsInfo[index]
            let c = item.st + item.dua;
            if (item.times) continue;
            if (c < serverTime) {
                continue;
            }

            if (c < endDt) {
                endDt = c;
            }
        }
        return endDt;
    }

    private _openNewCodeView() {
        let eleCfg = ActivityElementLO.get(this.code);
        let bindCode = undefined
        if (eleCfg && eleCfg.element) {
            bindCode = JSON.parse(eleCfg.element);
        }
        ActivityModule.Ins.openViewByCode(bindCode);
    }

    addEvents() {
        super.addEvents();

        this._btn_add.addListener(BtnEventType.OnTouchTap, this._onBtnChooseTap, this);
        this._btn_choose.addListener(BtnEventType.OnTouchTap, this._onBtnChooseTap, this);
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this);
        this._btn_reward.addListener(BtnEventType.OnTouchTap, this._onBtnRewardTap, this);
        this._btn_shop.addListener(BtnEventType.OnTouchTap, this._onBtnShopTap, this);
        this._btn_next.addListener(BtnEventType.OnTouchTap, this._onBtnToNextTap, this);
        this._btn_one_tap.addListener(BtnEventType.OnTouchTap, this._onBtnOneTapTap, this);
        this._btn_block.addListener(BtnEventType.OnTouchTap, this._stopOneTap, this);

        this._icon_sp_reward.node.on(cc.Node.EventType.TOUCH_END, this._OnBtnSpTap, this);

        this._list_can.addItemTouchEvent(this._OnBtnBreakTap, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this)

        if (this._exchangeCode) {
            NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[this._exchangeCode], this._btn_shop.node, { scale: 0.6 });
        }

        if (this._m_cost) {
            let showCost: number[] = this._m_cost[0];
            let type = showCost[0];
            if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                BagModule.Ins.addItemListen(showCost[1], this._updateResourse, this);
            }
        }

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
        this._ButtonNewCode.node.on(cc.Node.EventType.TOUCH_END, this._openNewCodeView, this);
    }

    removeEvents() {
        super.removeEvents();

        this._btn_add.removeListener(BtnEventType.OnTouchTap, this._onBtnChooseTap, this);
        this._btn_choose.removeListener(BtnEventType.OnTouchTap, this._onBtnChooseTap, this);
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onBtnHelpTap, this);
        this._btn_reward.removeListener(BtnEventType.OnTouchTap, this._onBtnRewardTap, this);
        this._btn_shop.removeListener(BtnEventType.OnTouchTap, this._onBtnShopTap, this);
        this._btn_next.removeListener(BtnEventType.OnTouchTap, this._onBtnToNextTap, this);
        this._btn_one_tap.removeListener(BtnEventType.OnTouchTap, this._onBtnOneTapTap, this);
        this._btn_block.removeListener(BtnEventType.OnTouchTap, this._stopOneTap, this);


        this._icon_sp_reward.node.off(cc.Node.EventType.TOUCH_END, this._OnBtnSpTap, this);

        this._list_can.removeItemTouchEvent(this._OnBtnBreakTap, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this)

        if (this._exchangeCode) {
            NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[this._exchangeCode]);
        }

        if (this._m_cost) {
            let showCost: number[] = this._m_cost[0];
            let type = showCost[0];
            if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                BagModule.Ins.removeItemListen(showCost[1], this._updateResourse, this);
            }
        }

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
        this._ButtonNewCode.node.off(cc.Node.EventType.TOUCH_END, this._openNewCodeView, this);

        this._stopNewCodeTimer();

        this._stopOneTap();
        this._updateFly();

    }

    updateView(params?: any) {
        super.updateView(params);
        this._updateBindCodeBtn();
        this._m_content = JSON.parse(this.info.content);
        this._loadConfig();

        // 打开页面一次更新即可
        this._updateResourse();
        this._stopOneTap();
        this._updateFly();
        this._updateToNext();

        // 这些活动数据变更更新，打开页面也更新
        this._updateShow();
        this._updateSp();
        this._updateBig();
        this._updateOneTap();
        this._updateCan(0);
        this._updateLight();
        this._updateTips();

        TimeMgr.Ins.callLater(0.2, () => {
            this._updateNext(0);
        });

        this._btn_shop.node.active = !!this._exchangeCode;
    }

    /**
     * 活动数据更新时回调
     */
    protected _onDataUpdate(source, args) {
        let code = args && args[0];
        if (!code) return;

        let eleCfg = ActivityElementLO.get(this.code);
        let bindCode = undefined
        if (eleCfg && eleCfg.element) {
            bindCode = JSON.parse(eleCfg.element);
        }

        if (code == this.code) {
            let data = args[1];
            this._updateShow();
            this._updateSp();
            this._updateBig();
            this._updateOneTap();
            this._updateLight();

            // 播放选择终极奖励的特效
            if (args[1].bigReward.code == 0 && args[1].bigReward.code != this.data.bigReward.code) {
                this._playChooseEffect();
            }

            // 如果正在移动至下一层则暂时不更新这一层的罐子
            this._m_isToNext == true ? this._updateCanCopy() : this._updateCan();

            // 当出现最终奖励时更新
            TimeMgr.Ins.callLater(1, () => {
                this._updateNext(data.bigReward.targeted == this.data.bigReward.targeted);
            });
        }
        else if (bindCode && bindCode == code) {
            this._updateBindCodeBtn();
        }
    }
    /**
     * 活动操作回调
     */
    protected _opCallBack(target: ActivityModule, args: any[]) {
        let code = args && args[0][0].code;
        if (!code || code != this.code) return;

        let data = JSON.parse(args[1].info);

        if (args[0][0]?.op == 1) {      // 砸罐子回调
            let index = args[0][0].index;

            let rewardCode = data.zMap[index];
            if (this._m_big_reward[rewardCode]) {
                let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
                this._m_reward_code = rewardCode;
                this._m_one_tap = this._m_isInOneTap;
            }
            else if (this._m_sp_reward[rewardCode]) {
                let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
                this._m_reward_code = rewardCode;
                this._m_one_tap = this._m_isInOneTap;
                this._stopOneTap();
            }
            else {
                let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
            }

            let tapNextOne = 0;
            if (this._m_isInOneTap == true && this._btn_block.node.active == true) {
                tapNextOne = 1;
            }

            // 遗留问题 设置 dataProvider 无法立刻获得节点
            // 且无法立刻获得更新后的活动数据 所以延后执行
            TimeMgr.Ins.callLater(0.1, () => {
                this._playBreakEffect(index);

                if (tapNextOne == 1) {
                    this._oneTapFun(index);
                }
            });
        }
        else if (args[0][0]?.op == 3) { // 下一层回调
            this._toNextLayer();
        }
    }




    /**
     * 加载配置
     */
    protected _loadConfig() {
        this._m_cost = this._m_content[6];

        let lowCommonReward = this._m_content[3][0];
        let lowBigReward = this._m_content[3][1];
        let lowSpReward = this._m_content[3][2];

        let midCommonReward = this._m_content[4][0];
        let midBigReward = this._m_content[4][1];
        let midSpReward = this._m_content[4][2];

        let highCommonReward = this._m_content[5][0];
        let highBigReward = this._m_content[5][1];
        let highSpReward = this._m_content[5][2];

        this._m_common_reward = {};
        this._m_big_reward = {};
        this._m_sp_reward = {};

        lowCommonReward.forEach(element => {
            this._m_common_reward[element[0]] = element[2][0];
        });
        midCommonReward.forEach(element => {
            this._m_common_reward[element[0]] = element[2][0];
        });
        highCommonReward.forEach(element => {
            this._m_common_reward[element[0]] = element[2][0];
        });

        lowBigReward.forEach(element => {
            this._m_big_reward[element[0]] = [element[1][0], element[4]];
        });
        midBigReward.forEach(element => {
            this._m_big_reward[element[0]] = [element[1][0], element[4]];
        });
        highBigReward.forEach(element => {
            this._m_big_reward[element[0]] = [element[1][0], element[4]];
        });

        lowSpReward.forEach(element => {
            this._m_sp_reward[element[0]] = element[1][0];
        });
        midSpReward.forEach(element => {
            this._m_sp_reward[element[0]] = element[1][0];
        });
        highSpReward.forEach(element => {
            this._m_sp_reward[element[0]] = element[1][0];
        });
    }
    /**
     * 更新 时间显示 层数显示 类型显示
     */
    protected _updateShow() {
        // 更新活动时间
        this.decorateTimer(this._lb_time);

        // 更新层数显示
        this._lb_layer.string = i18n`${this.data.layerNum}层`;

        // 更新本层类型显示
        this._lb_layer_type.string = this.FloorConfig[this.data.poollayerK] ?? '';
    }
    /**
     * 更新 资源框显示
     */
    protected _updateResourse() {
        // 更新资源框
        let costDatas = [[this._m_cost[0][0], this._m_cost[0][1], false]];
        this._resourseBar.setData({ data: costDatas });
    }
    /**
     * 更新 特殊奖励显示
     */
    protected _updateSp() {
        // 更新特殊奖励显示

        this._icon_sp_reward.node.parent.active = false;

        this.data.gameJarShow.forEach(element => {
            let reward = this._m_sp_reward[element[0]];
            if (reward) {
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
                this._icon_sp_reward.source = loader.icon;
                this._icon_sp_reward.scale = 0.54;
                this._icon_sp_reward.node.parent.active = true;

                this.data.zMap.forEach(code => {
                    if (this._m_sp_reward[code] == reward) {
                        this._icon_sp_reward.node.parent.active = false;
                    }
                });
            }
        });
    }
    /**
     * 更新 最终奖励效果
     */
    protected _updateBig() {
        // 更新终极奖励相关效果
        if (this.data.bigReward.code == 0) { // 未选择终极奖励
            this._btn_add.node.active = true;
            cc.Tween.stopAllByTarget(this._btn_add.node);
            cc.tween(this._btn_add.node)
                .to(1, { opacity: 0 })
                .to(1, { opacity: 255 })
                .union()
                .repeatForever()
                .start();

            this._icon_big_reward.node.active = false;
            this._btn_choose.node.active = false;
        }
        else {
            this._icon_big_reward.node.active = true;
            let reward = this._m_big_reward[this.data.bigReward.code];
            let loader: IEntityDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0][0], reward[0][1]);
            this._icon_big_reward.source = loader.icon;
            this._btn_choose.node.active = true;

            this._btn_add.node.active = false;
        }
    }
    /**
     * 更新 下一层按钮
     */
    protected _updateNext(isplay) {
        // 如果已经找到终极奖励则显示下一层按钮
        if (this.data.bigReward.targeted == true) {
            let index = -1;
            for (let i = 0; i < 36; i++) {
                if (this.data.zMap[i] != 0 && this.data.zMap[i] == this.data.bigReward.code) {
                    index = i;
                    break;
                }
            }
            this._btn_next.node.parent.active = true;
            let nodeTargetPos = this._list_can.getItemPosition(index);
            let pos = cc.v3(nodeTargetPos.x, nodeTargetPos.y);
            let nodeTargetWorldPos = this._node_content.convertToWorldSpaceAR(pos);
            let nodePos = this._btn_next.node.parent.parent.convertToNodeSpaceAR(nodeTargetWorldPos);
            this._btn_next.node.parent.setPosition(nodePos);
            if (!this.FixNextFloorRewardIcon) {
                let reward = this._m_big_reward[this.data.bigReward.code];
                let loader: IEntityDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0][0], reward[0][1]);
                this._ButtonToNextIcon.source = loader.icon;
            }

            if (isplay) return;

            cc.tween(this._btn_next.node)
                .set({ position: cc.v3(0, -5, 0) })
                .to(1, { position: cc.v3(0, 15, 0) })
                .to(1, { position: cc.v3(0, -5, 0) })
                .union()
                .repeatForever()
                .start();
        }
        else {
            this._btn_next.node.parent.active = false;
        }
    }
    /**
     * 更新 一键探索按钮
     */
    protected _updateOneTap() {
        // 如果已经找到终极奖励则隐藏一键探索按钮
        this._btn_one_tap.node.active = this.data.bigReward.targeted != true;
    }
    /**
     * 更新 罐子显示
     */
    protected _updateCan(delay?: number) {
        // 更新罐子 奖励code 种类
        let type = this.data.poollayerK;
        let tmpDataList: Act340CanData[] = [];
        this.data.zMap.forEach(element => {
            let tmpData: Act340CanData = {
                type: type,
                iconSource: element > 0 ? this.CanConfig[type]?.breakImg : this.CanConfig[type]?.normalImg,
                delayChange: delay != undefined ? delay : this._delayChange
            }
            tmpDataList.push(tmpData);
        });
        this._list_can.dataProvider = tmpDataList;
    }
    /**
     * 更新 上层罐子显示
     */
    protected _updateCanCopy() {
        // 更新罐子 奖励code 种类
        let type = this.data.poollayerK;
        let tmpDataList: Act340CanData[] = [];
        this.data.zMap.forEach(element => {
            let tmpData: Act340CanData = {
                type: type,
                iconSource: element > 0 ? this.CanConfig[type]?.breakImg : this.CanConfig[type]?.normalImg,
                delayChange: this._delayChange
            }
            tmpDataList.push(tmpData);
        });
        this._list_can_copy.dataProvider = tmpDataList;
    }
    /**
     * 更新 在显示飞入气泡效果时重新打开页面的处理
     */
    protected _updateFly() {
        this._node_fly_tmp.children.forEach((node) => {
            cc.Tween.stopAllByTarget(node);
            node.active = false;
            this._m_flynode_pool.push(node);
        });
        this._node_fly_tmp.removeAllChildren();

        this._NodeBreakTmp.children.forEach((node) => {
            this.recoverBreakEffectNode(node);
        });
        this._NodeBreakTmp.removeAllChildren();
    }
    /**
     * 更新 在进入下一层的效果时重新打开页面的处理
     */
    protected _updateToNext() {
        this._m_isToNext = false;
        cc.Tween.stopAllByTarget(this._node_scroll);
        this._node_scroll.position = cc.v3(0, 0);
        this._node_block_move.active = false;
        this._node_ui.active = true;
        this._spine_door.setCompleteListener(undefined);
        this._spine_door.play("guanbi2", true, true);
    }
    protected _updateLight() {
        this._spine_down.node.active = false;
        this._spine_up.node.active = false;
    }
    protected _updateTips() {
        this._spine_tip.node.parent.active = false;

        let zMap: number[] = this.data.zMap;

        let isChose = 0;
        for (let i = 0; i < zMap.length; i++) {
            let code = zMap[i];
            if (code != 0) {
                isChose = 1;
                break;
            }
        }

        if (isChose == 0 && this._getSpCode() != 0 && this._m_tmp_tip[this.data.layerNum] == undefined) {
            this._m_tmp_tip[this.data.layerNum] = 1;
            this._playSpTips();
        }
    }


    protected _onBtnChooseTap() {
        if (this.data.bigReward.targeted == true) {
            PopMgr.Ins.show(i18n("终极奖励已获得，进入下一层后可更换"));
            return;
        }
        UIMgr.Ins.open(ActView340Chose, UILayerType.View, { code: this.code, tabTxts: [this.FloorConfig[Act340CanType.LOW], this.FloorConfig[Act340CanType.MID], this.FloorConfig[Act340CanType.HIGH]] });
    }
    protected _onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }
    protected _onBtnRewardTap() {
        UIMgr.Ins.open(ActView340RewardPanel, UILayerType.View, { code: this.code });
    }
    protected _onBtnShopTap() {
        if (this._exchangeCode) {
            ActivityModule.Ins.openViewByCode(this._exchangeCode);
        }
    }
    protected _onBtnToNextTap() {

        let gameJarShow: number[][] = this.data.gameJarShow

        for (let i = 0; i < gameJarShow.length; i++) {
            let element = gameJarShow[i];
            let reward = this._m_sp_reward[element[0]];
            if (reward) {
                let zMap: number[] = this.data.zMap;

                let had = 0;
                for (let j = 0; j < zMap.length; j++) {
                    let code = zMap[j];
                    if (this._m_sp_reward[code]) {
                        had = 1;
                        break;
                    }
                }

                if (had == 1) break;

                // let params = {
                //     clickCB: (ret: { type: number }) => {
                //         if (ret.type) {
                //             let actData: DoCommonOperation_Activity_C2S = {
                //                 code: this.code,
                //                 jsonArgs: JSON.stringify({ id: 3 })
                //             };
                //             ActivityModule.Ins.doCommonOperation(actData, { op: 3 });
                //         }
                //     },
                //     commonTips: `还有特殊奖励未获得，请确认是否继续进入下一层？`,
                // }
                // UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);


                let param: ICommonTipsDialogData = {
                    commonTips: i18n`还有特殊奖励未获得，请确认是否继续进入下一层？`,
                    source: "ActView340ToNextLayerTips",
                    cb: true,
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            let actData: DoCommonOperation_Activity_C2S = {
                                code: this.code,
                                jsonArgs: JSON.stringify({ id: 3 })
                            };
                            ActivityModule.Ins.doCommonOperation(actData, { op: 3 });
                        }
                    },
                };
                CommonModule.Ins.showCommonTip(param);

                return;
            }
        }

        let actData: DoCommonOperation_Activity_C2S = {
            code: this.code,
            jsonArgs: JSON.stringify({ id: 3 })
        };
        ActivityModule.Ins.doCommonOperation(actData, { op: 3 });
    }
    protected _onBtnOneTapTap() {
        if (this.data.bigReward.targeted == true) {
            PopMgr.Ins.show(i18n`已获得终极奖励`);
            return;
        }

        if (this.data.bigReward.code == 0) {
            PopMgr.Ins.show(i18n`请设置最终奖励`);
            return;
        }

        if (EntityDataLoader.Ins.checkEnough(this._m_cost) == false) {
            PopMgr.Ins.show(i18n`道具不足`);
            return;
        }

        this._lb_tip.node.active = true;
        this._btn_block.node.active = true;
        this._m_isInOneTap = true;

        for (let i = 0; i < 36; i++) {
            if (this.data.zMap[i] == 0) {
                this._breakCan(i);
                break;
            }
        }
    }
    protected _OnBtnSpTap() {

        this.data.gameJarShow.forEach(element => {
            let reward = this._m_sp_reward[element[0]];
            if (reward) {
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
                let itemNode = this._icon_sp_reward.node;
                let worldPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position);
                loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, itemNode.width, itemNode.height));
                return;
            }
        });

    }
    protected _OnBtnBreakTap(args, index, data) {
        if (this._btn_block.node.active == true) {
            this._stopOneTap();
            return;
        }

        // 如果砸过了
        if (this.data.zMap[index] > 0) {
            return;
        }

        // 没选择终极奖励
        if (this.data.bigReward.code == 0) {
            this._onBtnChooseTap();
            return;
        }

        // 消耗品检测
        if (EntityDataLoader.Ins.checkEnough(this._m_cost) == false) {
            PopMgr.Ins.show(i18n("道具不足"));
            return;
        }

        this._breakCan(index);
    }

    /**
     * 飘入效果 传入罐子下标
     */
    protected _playFlyEffect(index) {

        if (this.data.zMap[index] != this.data.bigReward.code) {       // 不是终极奖励才有气泡

            let node = this._m_flynode_pool.pop() ?? cc.instantiate(this._node_fly);
            this._node_fly_tmp.addChild(node);
            node.active = true;


            let tmpBeginPos = this._list_can.getItemPosition(index);
            let pos = cc.v3(tmpBeginPos.x, tmpBeginPos.y);
            let nodeBeginWorldPos = this._node_content.convertToWorldSpaceAR(pos);
            let nodeBeginPos = node.parent.convertToNodeSpaceAR(nodeBeginWorldPos);

            let nodeEnd = this._btn_reward.node;
            let nodeEndWorldPos = nodeEnd.parent.convertToWorldSpaceAR(nodeEnd.position);
            let nodeEndPos = node.parent.convertToNodeSpaceAR(nodeEndWorldPos);

            let reward = this._m_common_reward[this.data.zMap[index]] ?? this._m_sp_reward[this.data.zMap[index]];
            let loader: IEntityDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
            let sprite = node.getChildByName("Icon").getComponent(GameSprite);
            sprite.source = loader.icon;
            sprite.scale = 0.54;
            node.getChildByName("Label").getComponent(cc.Label).string = `x${reward[2]}`;

            node.getChildByName("Bg").getComponent(GameSprite).source = "activity/ui/340/auto/wsj_img_qipao2";
            if (this._m_common_reward[this.data.zMap[index]] == undefined) {
                node.getChildByName("Bg").getComponent(GameSprite).source = "activity/ui/340/auto/wsj_img_qipao";
            }

            let nodeUpPos = cc.v3(nodeBeginPos);
            nodeUpPos.y += 10;

            let nodeDownPos = cc.v3(nodeBeginPos);
            nodeDownPos.y -= 10;

            cc.tween(node)
                .set({ position: nodeBeginPos, scale: 0 })
                .delay(0.2)
                .set({ position: nodeBeginPos, scale: 0.5 })
                .to(0.15, { position: nodeUpPos, scale: 1 })
                .to(0.15, { position: nodeBeginPos })
                .to(0.15, { position: nodeDownPos })
                .to(0.15, { position: nodeBeginPos })    // 抖动效果
                .to(0.3, { position: nodeEndPos, scale: 0.3 }, { easing: cc.easing.cubicIn })
                .union()
                .call(() => {
                    node.active = false;
                    this._m_flynode_pool.push(node);
                    node.removeFromParent();
                    this._spine_reward.node.active = true;
                    this._spine_reward.play("ui_wsjguimizhidi_3", false, true);
                })
                .start();
        }
    }
    /**
     * 播放击碎特效 传入罐子下标
     */
    protected _playBreakEffect(index) {
        let nodeTarget = this._list_can.getItemByIndex(index);
        if (!nodeTarget) return;
        let itemData = nodeTarget.getComponent(ActView340Item).data;
        let nodeTargetWorldPos = nodeTarget.parent.convertToWorldSpaceAR(nodeTarget.position);

        let spineBreakNode = this.getBreakEffectNode();
        let spineBreak = spineBreakNode?.getComponent(GameSpine);
        if (!spineBreakNode || !spineBreak) return;

        this._NodeBreakTmp.addChild(spineBreakNode);
        spineBreakNode.setPosition(this._NodeBreakTmp.convertToNodeSpaceAR(nodeTargetWorldPos));
        spineBreakNode.y += this._breakEffectYOffset;
        spineBreakNode.active = true;
        let anim = this.CanConfig[itemData.type].openAnim;
        if (anim && spineBreak.findAnimation(anim)) {
            spineBreak.setCompleteListener(() => {
                spineBreak.setCompleteListener(null);
                this._playFlyEffect(index);
                this.recoverBreakEffectNode(spineBreakNode);
                spineBreakNode.removeFromParent();
            })
            spineBreak.play(anim, false, true);
        } else {
            this._playFlyEffect(index);
            this.recoverBreakEffectNode(spineBreakNode);
            spineBreakNode.removeFromParent();
        }
    }
    protected getBreakEffectNode(): cc.Node {
        return this._m_breaknode_pool.pop() ?? cc.instantiate(this._spine_break.node);
    }
    protected recoverBreakEffectNode(node: cc.Node): void {
        if (node) {
            let spineBreak = node.getComponent(GameSpine);
            spineBreak.setCompleteListener(null);
            node.active = false;
            this._m_breaknode_pool.push(node);
        }
    }
    /**
     * 传上一个砸了的罐子
     */
    protected _oneTapFun(index) {
        if (this.data.bigReward.targeted == true) {
            PopMgr.Ins.show(i18n`终极奖励已获得，已停止一键探索`);
            this._stopOneTap();
            return;
        }

        if (EntityDataLoader.Ins.checkEnough(this._m_cost) == false) {
            PopMgr.Ins.show(i18n`道具不足，已停止一键探索`);
            this._stopOneTap();
            return;
        }

        if (this._btn_block.node.active == false) {
            this._stopOneTap();
            return;
        }

        for (let i = index; i < 36; i++) {
            if (i >= 36) {
                PopMgr.Ins.show(i18n("错误，已停止一键探索"));
                this._stopOneTap();
                return;
            }

            if (this.data.zMap[i] == 0 && i == index) {
                PopMgr.Ins.show(i18n("错误，已停止一键探索"));
                this._stopOneTap();
                return;
            }

            if (this.data.zMap[i] == 0) {
                this._clearTimer();
                this._m_autoBtnTimer = TimeMgr.Ins.callLater(this._m_tap_speed, () => {
                    this._breakCan(i);
                });
                break;
            }
        }

    }
    /**
     * 进入下一层效果
     */
    protected _toNextLayer() {
        this._m_isToNext = true;
        this._node_block_move.active = true;
        this._node_ui.active = false;

        let pos = cc.v3(0, - this._node_bg_main.getContentSize().height);

        // 清理残余的气泡特效
        this._updateFly();

        TimeMgr.Ins.callLater(0.3, () => {
            this._spine_door.play("dakai", false, true);
            this._spine_door.setCompleteListener(() => {
                this._spine_door.setCompleteListener(undefined);
                this._spine_door.play("dakai2", true, true);
            });
        });

        cc.tween(this._node_scroll)
            .delay(1)
            .to(2, { position: pos }, { easing: cc.easing.sineInOut })
            .call(() => {
                this._updateCan();

                // 迟一点显示 UI
                TimeMgr.Ins.callLater(0.3, () => {
                    this._m_isToNext = false;
                    this._node_scroll.position = cc.v3(0, 0);
                    this._node_block_move.active = false;
                    this._node_ui.active = true;
                    this._spine_door.play("guanbi2", true, true);
                    this._updateResourse();
                    this._updateTips();
                });
            })
            .start();
    }
    /**
     * 当终极奖励或特殊奖励的弹窗关闭时执行
     * 当在一键探索时获得特殊奖励后关闭弹窗
     * 这时候特殊处理关闭弹窗后继续一键探索
     */
    protected _onRewardViewClose() {
        if (this._m_sp_reward[this._m_reward_code] && this._m_one_tap == true) {
            this._onBtnOneTapTap();
        }
    }
    /**
     * 播放特殊奖励预告
     */
    protected _playSpTips() {
        this._spine_tip.node.parent.active = true;

        cc.Tween.stopAllByTarget(this._spine_tip.node);

        let spCode = this._getSpCode();
        let spReward = this._m_sp_reward[spCode];
        let loader: IEntityDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(spReward[0], spReward[1]);
        this._icon_sp_tip.source = loader.icon;

        cc.tween(this._spine_tip.node)
            .set({ scale: 0 })
            .delay(0.3)
            .to(0.3, { scale: 1 })
            .delay(2)
            .call(() => {
                this._spine_tip.node.parent.active = false;
            })
            .start();

        this._spine_tip_d.play(this.SpineTipDownAnim, false, true);

    }
    /**
     * 获得特殊奖励 code
     */
    protected _getSpCode() {
        let myCode = 0;

        let gameJarShow: number[][] = this.data.gameJarShow;
        for (let i = 0; i < gameJarShow.length; i++) {
            let element: number[] = gameJarShow[i];
            let code = element[0];
            let spReward = this._m_sp_reward[element[0]];
            if (spReward) {
                myCode = code;
            }
        }

        return myCode;
    }
    /**
     * 播放选择终极奖励特效
     */
    protected _playChooseEffect() {
        this._spine_up.node.active = true;
        this._spine_up.play("ui_wsjguimizhidi_2", false, true);

        TimeMgr.Ins.callLater(0.8, () => {
            this._spine_down.node.active = true;
            this._spine_down.play("ui_wsjguimizhidi_1", false, true);
        });
    }
    /**
     * 后端接口 砸一个罐子 传入下标
     */
    protected _breakCan(index) {
        let actData: DoCommonOperation_Activity_C2S = {
            code: this.code,
            jsonArgs: JSON.stringify({ id: 1, args: index + 1 }) // 后端：“传第几个罐子”
        };
        ActivityModule.Ins.doCommonOperation(actData, { op: 1, index: index });
    }
    /**
     * 算当前层有多少罐子没砸
     */
    protected _canCount() {
        let cnt = 0;
        for (let i = 0; i < 36; i++) {
            if (this.data.zMap[i] == 0) {
                cnt++;
            }
        }
        return cnt;
    }
    /**
     * 停止一键砸罐子
     */
    protected _stopOneTap() {
        this._lb_tip.node.active = false;
        this._btn_block.node.active = false;

        this._m_isInOneTap = false;
        this._clearTimer();
    }
    /**
     * 清除计时器监听
     */
    protected _clearTimer(): void {
        if (this._m_autoBtnTimer) {
            TimeMgr.Ins.remove(this._m_autoBtnTimer);
            this._m_autoBtnTimer = undefined;
        }
    }
}

