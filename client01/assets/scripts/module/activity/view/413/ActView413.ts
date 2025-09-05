import { ListView } from "../../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../../../core/userCache/UserCacheMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { ILateUpdate } from "../../../../extension/update/ILateUpdate";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, DoCommonOperation_Activity_C2S, EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityActionType } from "../../../common/entites/types/EntityActionType";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView413RewardBoxItem } from "./ActView413RewardBoxItem";
import { ActView413RewardBoxItemVo } from "./ActView413RewardBoxItemVo";
import { ActView413RewardItem } from "./ActView413RewardItem";
import { ActView413RewardItemVo } from "./ActView413RewardItemVo";

export enum Act413ProRewardState {
    UNAVAILABLE = 0, // 不可领
    AVAILABLE = 1, // 可领
    RECEIVED = 2, // 已领
}

export enum JackpotRewardType {
    GrandPrix = 1, // 大奖
    Only = 2, // 唯一
    Limit = 3, // 限量
    Common = 4, // 普通 
}

export type JackpotType = {
    itemid: number;
    type: JackpotRewardType;
    getcnt: number;
    reward: number[][];
}

export type ProRewardType = {
    cnt: number;
    rewards: number[][];
}

type ActConfigType = {
    bg_img_1: string;
    bg_img_2: string;
    bg_img_2_y: number;
    show_eff: string;
    show_eff_action: string;
    turntable_gp_bg: string;
    arrow_img: string;
}

const ActConfig: { [uiType: number]: ActConfigType } = {
    // [1]: {
    //     bg_img_1: "zp_img_zp1.jpg",
    //     bg_img_2: "auto/zp_img_zp2.png",
    //     bg_img_2_y: 136,
    //     show_eff: "spine/ui_zp/ui_zp",
    //     show_eff_action: "ui_zp",
    //     turntable_gp_bg: "auto/zp_img_zp2.png",
    //     arrow_img: "auto/zp_img_zp3.png",
    // },
    [2]: {
        bg_img_1: "zp_img_zp1.jpg",
        bg_img_2: "auto/zp_img_zp2.png",
        bg_img_2_y: 136,
        show_eff: null,
        show_eff_action: null,
        turntable_gp_bg: "auto/zp_img_zp2.png",
        arrow_img: "auto/zp_img_zp3.png",
    },
}

@RefClass
export class ActView413 extends ActivityBaseView implements ILateUpdate {
    private ActView413ToggleSkip: string = "";
    private readonly SlotCount: number = 10;
    private readonly CricleAngle: number = 360;
    private readonly Round: number = 4;
    private readonly Speed: number = 300;
    private readonly PlayTime: number[] = [1, 10];
    private readonly t_const: string = "t_const";
    private readonly t_grandprix: string = "t_grandprix";
    private readonly t_jackpot: string = "t_jackpot";
    private readonly t_limit: string = "t_limit";
    private readonly t_reward: string = "t_reward";

    public bg_img_1: GameSprite;
    public bg_img_2: GameSprite;
    public show_eff: GameSpine;
    public turntable_gp_bg: cc.Node;
    public arrow_img: GameSprite;
    public turntable_gp: cc.Node;
    public start_btn_1: ColorCostBtnComponent;
    public start_btn_10: ColorCostBtnComponent;
    public help_btn: CommonButtonComponent;
    private taskProgressBar: commonProgressBar;
    private box_content: ListView;
    private all_time_lb: GameLabel;
    private big_reward_icon: GameSprite;
    private big_reward_num_lb: GameLabel;
    private big_reward_achievement_tip_gp: cc.Node;
    private big_reward_achievement_tip_lb: GameLabel;
    private limit_reward_achievement_tip_lb: GameLabel;
    private limit_reward_tip_gp: cc.Node;
    private toggle_skip: cc.Toggle;
    private togg_btn_node: cc.Node;
    private boom_eff: GameSpine;
    private boom_eff01: GameSpine;
    private xingxing_eff: cc.Node;

    // 剩余旋转角度
    private _leftAngle: number = 0;
    // 旋转所需时间
    private _allTime: number = 0;
    // 当前旋转了多久
    private _curTime: number = 0;
    // // 槽位角度范围
    // private _angleRange: number[][] = [];
    // 当前是否在旋转
    private _playing: boolean = false;
    // 当前是否在播放大奖特效
    private _playingGrandprix: boolean = false;
    // 转盘奖励配置数据
    private _rewardItemStore: Dictionary<number, JackpotType> = new Dictionary<number, JackpotType>();
    // 大奖
    private _grandPrixCfg: number[] = null;
    // 当前获得的奖励
    private _allReward: RewardList = null;
    // 预防超时时的保险操作
    private _timeoutPlayingTimer: number = 0;
    private _timeoutPlayingGrandprixTimer: number = 0;
    // 当前是否抽中大奖
    private isgrandprix: number = 0;

    constructor() {
        super();
        this.skinName = `activity/prefabs/views/ActView413`
    }

    public init(root: cc.Node) {
        super.init(root);
        this.bg_img_1 = this.ResBase.getComponent("bg_img_1", GameSprite);
        this.bg_img_2 = this.ResBase.getComponent("bg_img_2", GameSprite);
        this.show_eff = this.ResBase.getComponent("show_eff", GameSpine);
        this.turntable_gp_bg = this.ResBase.getNode("turntable_gp_bg");
        this.arrow_img = this.ResBase.getComponent("arrow_img", GameSprite);
        this.turntable_gp = this.ResBase.getNode("turntable_gp");
        this.start_btn_1 = this.ResBase.getComponent("start_btn_1", ColorCostBtnComponent);
        this.start_btn_10 = this.ResBase.getComponent("start_btn_10", ColorCostBtnComponent);
        this.help_btn = this.ResBase.getComponent("help_btn", CommonButtonComponent);
        this.taskProgressBar = this.ResBase.getComponent("taskProgressBar", commonProgressBar);
        this.box_content = this.ResBase.getComponent("box_content", ListView);
        this.box_content.setItemComponent(ActView413RewardBoxItem);
        this.all_time_lb = this.ResBase.getComponent("all_time_lb", GameLabel);
        this.big_reward_achievement_tip_gp = this.ResBase.getNode("big_reward_achievement_tip_gp");
        this.big_reward_achievement_tip_gp.opacity = 0;
        this.big_reward_achievement_tip_lb = this.ResBase.getComponent("big_reward_achievement_tip_lb", GameLabel);
        this.big_reward_icon = this.ResBase.getComponent("big_reward_icon", GameSprite);
        this.big_reward_num_lb = this.ResBase.getComponent("big_reward_num_lb", GameLabel);
        this.limit_reward_achievement_tip_lb = this.ResBase.getComponent("limit_reward_achievement_tip_lb", GameLabel);
        this.limit_reward_tip_gp = this.ResBase.getNode("limit_reward_tip_gp");
        this.toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        this.togg_btn_node = this.ResBase.getNode("togg_btn_node");
        this.boom_eff = this.ResBase.getComponent("boom_eff", GameSpine);
        this.boom_eff.node.opacity = 0;
        this.boom_eff01 = this.ResBase.getComponent("boom_eff01", GameSpine);
        this.boom_eff01.node.opacity = 0;
        this.xingxing_eff = this.ResBase.getNode("xingxing_eff");
        // let slotAngle = this.CricleAngle / this.SlotCount;
        // let halfOfSlotAngle = slotAngle * 0.5;
        // for (let i = 0; i < 8; i++) {
        //     let left = (i * slotAngle) - halfOfSlotAngle;
        //     let right = ((i + 1) * slotAngle) - halfOfSlotAngle;

        //     if (left < 0) {
        //         left = this.CricleAngle - left;
        //     }
        //     if (right) {
        //         left = this.CricleAngle - left;
        //     }

        //     this._angleRange.push([left, right]);
        // }
    }

    public initRunData(args: any): void {
        super.initRunData(args);

        let actInfo = this.info;
        let actData = this.data;

        if (!actInfo || !actData) {
            return;
        }

        this._rewardItemStore.clear();

        let isChecked: number = UserCacheMgr.Ins.getBaseTypeData(this.ActView413ToggleSkip) as number;
        this.toggle_skip.isChecked = isChecked ? true : false;
        this.ActView413ToggleSkip = "ActViewToggleSkip" + this.code;
        // this.initview();
    }

    onLateUpdate(deltaTime: number): void {
        if (this._curTime >= this._allTime) {
            this._playing = false;
            UpdateMgr.Ins.removeLateUpdateHandler(this);
            this._playRotateCompleted();
            return;
        }

        this._playing = true;
        this._curTime += deltaTime;
        let t = this.easeOutCirc(this._curTime / this._allTime);
        this.turntable_gp_bg.rotation = this.turntable_gp.rotation = t * this._leftAngle;
    }

    /**
     * 缓动函数
     * @param x 
     * @returns 
     */
    private easeOutCirc(x: number): number {
        return Math.sqrt(1 - Math.pow(x - 1, 2));
    }

    /**
     * 指定选中槽位，开始播放旋转动画
     * @param slotIndex 
     */
    private playRotateBySlotIndex(slotIndex: number) {
        this.turntable_gp.rotation %= this.CricleAngle;
        let curAngle = this.turntable_gp.rotation;

        let slotAngle = ((this.CricleAngle / this.SlotCount) * slotIndex);

        let diffAngle = this.CricleAngle - ((curAngle + slotAngle) % this.CricleAngle);

        // let tarAngle = (diffAngle + curAngle) % this.CricleAngle;
        // // 随机一个范围
        // let rangeArr = this._angleRange[slotIndex];
        // tarAngle += Mathf.clamp()


        this._leftAngle = (this.Round * this.CricleAngle) + diffAngle + curAngle;
        // this._leftAngle = (this.Round * circle) + diffAngle + MathUtils.getRandomInt(-22.5, 22.5);

        this._allTime = this._leftAngle / this.Speed;
        this._curTime = 0;

        UpdateMgr.Ins.addLateUpdateHandler(this);
    }

    private _playRotateCompleted() {
        let reward = this._allReward;

        if (!reward || reward.length == 0) {
            return;
        }

        let showReward = () => {
            let viewData: ICommonRewardData = {
                entityList: reward
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
            this._allReward = null
        }

        if (this.isgrandprix) {
            this.playBoomEff(() => {
                this._playingGrandprix = false;
                showReward();
            });
        } else {
            showReward();
        }

    }

    private playBoomEff(cb: () => void) {
        this.boom_eff.node.opacity = 255;
        this.boom_eff01.node.opacity = 255;
        // this.big_reward_num_lb.node.opacity = this.big_reward_achievement_tip_gp.opacity = this.xingxing_eff.opacity = 0;
        this.big_reward_num_lb.node.opacity = this.xingxing_eff.opacity = 0;

        this.boom_eff.source = "activity/ui/413/spine/ui_zp/ui_zhuanpan_tcwp.json"
        this.boom_eff01.source = "activity/ui/413/spine/ui_zp/ui_zhuanpan_yh.json"

        this.boom_eff.play("ui_zhuanpan_tcwp", false, true);
        cc.tween(this.big_reward_icon.node).set({ scale: 1.2 }).to(0.3, { scale: 2 }).start();
        TimeMgr.Ins.callLater(0.5, () => {
            this.boom_eff01.play("ui_zhuanpan_yh", false, true);
            this.boom_eff01.setCompleteListener(() => {
                this.boom_eff01.setCompleteListener(null);

                this.boom_eff01.node.opacity = 0;
                // this.big_reward_num_lb.node.opacity = this.big_reward_achievement_tip_gp.opacity = this.xingxing_eff.opacity = 255;
                this.big_reward_num_lb.node.opacity = this.xingxing_eff.opacity = 255;
                this.big_reward_icon.node.scale = 1.2;
                cb?.();
            });
        })


        // this.big_reward_icon.node.stopAllActions();
    }

    protected addEvents() {
        super.addEvents();
        this.start_btn_1.addListener(BtnEventType.OnTouchEnd, this._onStart1BtnTouchEndHandler, this);
        this.start_btn_10.addListener(BtnEventType.OnTouchEnd, this._onStart10BtnTouchEndHandler, this);
        this.help_btn.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
        this.togg_btn_node.on(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this);
        this.big_reward_icon.node.getComponent(GameButton).addListener(BtnEventType.OnTouchEnd, this._onBigRewardTouchEndHandler, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
    }

    protected removeEvents() {
        super.removeEvents();
        this.start_btn_1.removeListener(BtnEventType.OnTouchEnd, this._onStart1BtnTouchEndHandler, this);
        this.start_btn_10.removeListener(BtnEventType.OnTouchEnd, this._onStart10BtnTouchEndHandler, this);
        this.help_btn.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnTouchEndHandler, this);
        this.togg_btn_node.off(cc.Node.EventType.TOUCH_END, this.toggleCallBack, this);
        this.big_reward_icon.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchEnd, this._onBigRewardTouchEndHandler, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
    }

    private _onStart1BtnTouchEndHandler() {
        this._StartWithTime(this.PlayTime[0]);
    }

    private _onStart10BtnTouchEndHandler() {
        this._StartWithTime(this.PlayTime[1]);
    }

    private _StartWithTime(time: number) {
        if (this._playing || this._playingGrandprix) {
            return;
        }
        let actInfo = this.info;
        let costCfg = actInfo.config[this.t_const]?.["cost"]?.[0] || null;

        if (!costCfg) {
            return;
        }

        let cost = [[costCfg[0], costCfg[1], costCfg[2] * time]];
        if (!EntityDataLoader.Ins.checkEnough(cost)) {
            PopMgr.Ins.show(i18n("道具不足"));
            return;
        }

        let id = time == 1 ? 1 : 2;
        let c2s: DoCommonOperation_Activity_C2S = {
            code: this.code,
            jsonArgs: JSON.stringify({ id: id })
        }
        ActivityModule.Ins.doCommonOperation(c2s);
        this._playing = this.toggle_skip.isChecked ? false : true;

        if (!this._playing) {
            this._clearTimeoutPlayingTimer();
            this._timeoutPlayingTimer = TimeMgr.Ins.callLater(2, () => {
                this._clearTimeoutPlayingTimer();
                this._playing = false;
            })
        }
    }

    private _onHelpBtnTouchEndHandler() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this.help_btn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    private toggleCallBack() {
        this.toggle_skip.isChecked = !this.toggle_skip.isChecked;

        UserCacheMgr.Ins.saveBaseTypeData(this.ActView413ToggleSkip, 1);
    }

    private _onBigRewardTouchEndHandler() {
        if (!this._grandPrixCfg) {
            return;
        }

        let entityData: IEntityData = {
            type: this._grandPrixCfg[0],
            code: this._grandPrixCfg[1],
            num: this._grandPrixCfg[2],
        }
        let rewardLoader = EntityDataLoader.Ins.getDataLoader(entityData);
        rewardLoader.showDetails(EntityActionType.Detial);
    }

    private _onDisplaceBtnCallBackHander(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数")
            return
        }

        let code = args[0][0].code
        if (code != this.code) {
            return;
        }

        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        let info = JSON.parse(s2c.info);
        let id = JSON.parse(args[0][0].jsonArgs)?.id || -1;

        if (id == 1 || id == 2) {

            this.isgrandprix = info['isgrandprix'] || 0;

            if (this.toggle_skip.isChecked) {
                if (this.isgrandprix) {
                    this._playingGrandprix = true;

                    this._clearTimeoutPlayingGrandprixTimer();
                    this._timeoutPlayingGrandprixTimer = TimeMgr.Ins.callLater(3, () => {
                        this._clearTimeoutPlayingGrandprixTimer();
                        this._playingGrandprix = false;
                    })

                    EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

                    this._allReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;

                    this._playRotateCompleted();
                } else {
                    EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
                }
            } else {
                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

                this._allReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;

                let itemindex = info['itemindex'] || [];
                let randIndex = RandomUtils.getRandomInt(0, itemindex.length - 1);
                let index = this._rewardItemStore.getIndex(itemindex[randIndex]);
                this.playRotateBySlotIndex(index - 1);
            }

            this.updateView(null);
        } else if (id == 3) {
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
        }




        // this._updateInfo();
        // this._updateProgress();
        // this._updateTurntable();
    }
    public updateView(param: any) {
        super.updateView(param);
        this.initview();
        this._updateInfo();
        this._updateProgress();
        this._updateTurntable();
    }

    initview() {
        let actInfo = this.info;
        let actData = this.data;

        if (!actInfo || !actData) {
            return;
        }

        actInfo.config?.[this.t_jackpot]?.forEach((info: JackpotType, index: number) => {
            this._rewardItemStore.add(info.itemid, info);
            if (info.type == JackpotRewardType.GrandPrix) {
                this._grandPrixCfg = info.reward[0];
            }
        });

        let uiType = actInfo.config[this.t_const]?.["ui"] || 1;
        let actCfg: ActConfigType = ActConfig[uiType];
        let basePath = "activity/ui/413/";
        // this.bg_img_1.source = basePath + actCfg.bg_img_1;
        // this.bg_img_2.source = basePath + actCfg.bg_img_2;
        // this.bg_img_2.node.y = actCfg.bg_img_2_y;
        // this.show_eff.source = basePath + actCfg.show_eff;
        // this.show_eff.play(actCfg.show_eff_action, true, true);
        this.turntable_gp_bg.getComponent(GameSprite).source = basePath + actCfg.turntable_gp_bg;
        this.arrow_img.source = basePath + actCfg.arrow_img;

    }

    private _updateInfo() {
        let actInfo = this.info;
        let actData = this.data;

        if (!actInfo || !actData) {
            return;
        }

        this.all_time_lb.string = actData["accumulatecnt"];
        // this.big_reward_achievement_tip_lb.string = actInfo.config[this.t_limit][0]["baodicnt"]

        let limitcnt = actData["limitcnt"];
        // if (limitcnt > 0) {
        //     this.limit_reward_tip_gp.active = true;
        //     this.limit_reward_achievement_tip_lb.string = limitcnt;
        // } else {
        //     this.limit_reward_tip_gp.active = false;
        // }

        this.limit_reward_achievement_tip_lb.string = limitcnt;


        let costCfg = actInfo.config[this.t_const]?.["cost"]?.[0] || null;
        if (costCfg) {
            this.start_btn_1.cost = { type: costCfg[0], code: costCfg[1], num: costCfg[2] * this.PlayTime[0] };
            this.start_btn_10.cost = { type: costCfg[0], code: costCfg[1], num: costCfg[2] * this.PlayTime[1] };
        } else {
            this.start_btn_1.cost = undefined;
            this.start_btn_10.cost = undefined;
        }

        if (this._grandPrixCfg) {
            let entityData: IEntityData = {
                type: this._grandPrixCfg[0],
                code: this._grandPrixCfg[1],
                num: this._grandPrixCfg[2],
            }
            let rewardLoader = EntityDataLoader.Ins.getDataLoader(entityData);
            this.big_reward_icon.source = rewardLoader.icon;
            this.big_reward_num_lb.string = `X${rewardLoader.num}`;
        } else {
            this.big_reward_icon.source = "";
            this.big_reward_num_lb.string = "";
        }
    }

    private _updateProgress() {
        let actInfo = this.info;
        let actData = this.data;

        if (!actInfo || !actData) {
            return;
        }

        let roundCfg = actInfo.config[this.t_const]?.["round"] || 1;
        let proRewardArr = actInfo.config[this.t_reward] || [];
        let accumulatecnt = actData["accumulatecnt"] || 0;

        let roundRewardStore = new Dictionary<number, List<ProRewardType>>();
        let perRoundRange = new Dictionary<number, List<number>>();
        let perRoundCount = proRewardArr.length / roundCfg;


        // 预处理进度奖励状态数据
        let accumulatecntinfoStore = new Dictionary<number, number>();
        let accumulatecntinfo = actData["accumulatecntinfo"] || [];
        accumulatecntinfo.forEach((info: any) => {
            accumulatecntinfoStore.add(info["cnt"], info["state"]);
        });

        // 计算每轮进度范围以及预处理每轮的奖励数据
        let curRound = 1;
        perRoundRange.add(curRound, new List<number>().add(0));
        roundRewardStore.add(curRound, new List<ProRewardType>());
        proRewardArr.forEach((info: ProRewardType, index: number) => {

            let curRoundTmp = Math.ceil((index + 1) / perRoundCount);

            if (curRoundTmp != curRound) {
                if (!roundRewardStore.contains(curRoundTmp)) {
                    roundRewardStore.add(curRoundTmp, new List());
                }

                let preRoundReward = roundRewardStore.getValue(curRound);
                let preRoundMax = preRoundReward.get(preRoundReward.length - 1).cnt;
                perRoundRange.getValue(curRound).add(preRoundMax);
                perRoundRange.add(curRoundTmp, new List<number>().add(preRoundMax));

                curRound = curRoundTmp;
            }

            let rewardList = roundRewardStore.getValue(curRoundTmp);
            rewardList.add(info);

        });
        let lastRoundReward = roundRewardStore.getValue(curRound);
        perRoundRange.getValue(curRound).add(lastRoundReward.get(lastRoundReward.length - 1).cnt);



        // 判断当前处于哪个阶段
        let curRoundRange: List<number> = null;
        let curRoundReward: List<ProRewardType> = null;

        // 优先显示有未领取奖励的轮次
        for (let i = 0, lenI = roundRewardStore.length; i < lenI; i++) {
            let rewardList = roundRewardStore.getValueByIndex(i);
            for (let j = 0, lenJ = rewardList.length; j < lenJ; j++) {
                let rewardIinfo = rewardList.get(j);
                let state = accumulatecntinfoStore.getValue(rewardIinfo.cnt);
                if (state == Act413ProRewardState.AVAILABLE || state == Act413ProRewardState.UNAVAILABLE) {
                    let roundTmp = i;
                    let rangeList = perRoundRange.getValueByIndex(roundTmp);
                    curRoundRange = rangeList;
                    curRoundReward = roundRewardStore.getValueByIndex(roundTmp);
                    break;
                }
            }

            if (curRoundRange != null || curRoundReward != null) {
                break;
            }
        }

        if (curRoundRange == null || curRoundReward == null) {
            // 后再找到当前所处轮次
            for (let i = 0, len = perRoundRange.length; i < len; i++) {
                let roundTmp = perRoundRange.getKeyByIndex(i);
                let rangeList = perRoundRange.getValueByIndex(i);

                if (accumulatecnt >= rangeList.get(0) && accumulatecnt < rangeList.get(1) || (i == len - 1)) {
                    curRoundRange = rangeList;
                    curRoundReward = roundRewardStore.getValue(roundTmp);
                    break;
                }
            }
        }

        let minP = curRoundRange.get(0);
        let maxP = curRoundRange.get(1);
        this.taskProgressBar.init(accumulatecnt - minP, maxP - minP);


        let boxData: ActView413RewardBoxItemVo[] = [];
        curRoundReward.forEach((info: ProRewardType) => {
            let vo = new ActView413RewardBoxItemVo();
            vo.code = this.code;
            vo.status = accumulatecntinfoStore.getValue(info.cnt);
            vo.rewardInfo = info;
            boxData.push(vo);
        });
        this.box_content.dataProvider = boxData;
    }

    private _updateTurntable() {
        let actInfo = this.info;
        let actData = this.data;

        if (!actInfo || !actData) {
            return;
        }

        let limitinfoDic = new Dictionary<number, number>();
        let limitinfoActData = Array.isArray(actData["limitinfo"]) ? actData["limitinfo"] : null;
        limitinfoActData?.forEach((info: any) => {
            limitinfoDic.add(info.item, info.limitcnt);
        });

        for (let i = 0, j = 0, len = this._rewardItemStore.length; i < len; i++) {
            let itemInfo = this._rewardItemStore.getValueByIndex(i);

            if (itemInfo.type == JackpotRewardType.GrandPrix) {
                continue;
            }

            // 限量剩余可得次数，限量奖励才有值
            let limitNum = limitinfoDic.getValue(itemInfo.itemid);

            let rewardItemData = new ActView413RewardItemVo();
            rewardItemData.itemInfo = itemInfo;
            rewardItemData.limitNum = limitNum;
            let rewardItemComp = this.turntable_gp.children[j]?.getComponent(ActView413RewardItem);
            if (rewardItemComp) {
                rewardItemComp.data = rewardItemData;
            }

            j++;
        }
    }

    private _clearTimeoutPlayingTimer() {
        if (!this._timeoutPlayingTimer) {
            return;
        }

        TimeMgr.Ins.remove(this._timeoutPlayingTimer);
        this._timeoutPlayingTimer = 0;
    }

    private _clearTimeoutPlayingGrandprixTimer() {
        if (!this._timeoutPlayingGrandprixTimer) {
            return;
        }

        TimeMgr.Ins.remove(this._timeoutPlayingGrandprixTimer);
        this._timeoutPlayingGrandprixTimer = 0;
    }

    private reset() {
        if (this._allReward?.length > 0) {
            let reward = this._allReward;
            let viewData: ICommonRewardData = {
                entityList: reward
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);

        }

        UpdateMgr.Ins.removeLateUpdateHandler(this);
        this.turntable_gp_bg.rotation = this.turntable_gp.rotation = 0;
        this._leftAngle = 0;
        this._allTime = 0;
        this._curTime = 0;
        this._playing = false;
        this._playingGrandprix = false;
        this._grandPrixCfg = null;
        this._allReward = null;
        this.boom_eff.node.opacity = 0;
        this.boom_eff01.node.opacity = 0;
        this._clearTimeoutPlayingTimer();
        this._clearTimeoutPlayingGrandprixTimer();
        this.big_reward_icon.node.stopAllActions();
        this.big_reward_icon.node.scale = 1.2;
        // this.big_reward_num_lb.node.opacity = this.big_reward_achievement_tip_gp.opacity = this.xingxing_eff.opacity = 255;
        this.big_reward_num_lb.node.opacity = this.xingxing_eff.opacity = 255;
    }


    public hide(): void {
        this.reset();
        super.hide();
    }


    // private _testSlot(slotIndex: number) {
    //     this.turntable_gp.rotation %= this.CricleAngle;
    //     let curAngle = this.turntable_gp.rotation;

    //     let slotAngle = ((this.CricleAngle / this.SlotCount) * slotIndex);

    //     let diffAngle = this.CricleAngle - ((curAngle + slotAngle) % this.CricleAngle);

    //     // let tarAngle = (diffAngle + curAngle) % this.CricleAngle;
    //     // // 随机一个范围
    //     // let rangeArr = this._angleRange[slotIndex];
    //     // tarAngle += Mathf.clamp()


    //     this._leftAngle = (this.Round * this.CricleAngle) + diffAngle + curAngle;
    //     // this._leftAngle = (this.Round * circle) + diffAngle + MathUtils.getRandomInt(-22.5, 22.5);

    //     this._allTime = this._leftAngle / this.Speed;
    //     this._curTime = 0;
    // }

}

