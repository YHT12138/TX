/*
 * @Author: yg
 * @Date: 2023/02/21
 * @Description: 狗神送花活动
 */

import { ListView } from "../../../component/ui/list/ListView";
import { UnequalProgressBar } from "../../../component/ui/progressBar/UnequalProgressBar";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UpdateMgr } from "../../../extension/update/UpdateMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { RandomUtils } from "../../../extension/utils/RandomUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { RewardList } from "../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../common/entites/view/ICommonRewardData";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { Act356ConfigType, Act356DataType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { Act365ItemDogState, Act365ItemNormalState, Act365ItemRewardState, Act365ItemType, ACT_356_BOTTOM, ACT_356_LEFT_BOTTOM, ACT_356_RIGHT, ACT_356_RIGHT_BOTTOM, ActView356Item, IActView356ItemData } from "./ActView356Item";
import { ActView356RewardItem, IActView356RewardItemData } from "./ActView356RewardItem";

const FIX_COUNT = 2;

enum DogAnimType {
    Jump,
    Line,
}

type ActConfigType = {
    bgImg: string;
    dogEffectFixY: number;
    topDogImg: string;
    flyEffect: string;
    flyEffectAnim: string;
    itemEffectDark: string;
    itemEffectDarkAnim: string;
    itemEffectLight: string;
    itemEffectLightAnim: string;
    dogEffect: string;
    dogEffectAnim: string;
    dogAnimType: DogAnimType;
    onceBtnTips: string;
    tenBtnTips: string;
    spineScale?: number,
    qualityLevel?: number,

    //跳跃触发特效播放
    jumpSorce?: string
    jumpSpineName?: string

    girdBg: string

    isTopSpine?: string

    topSpineName?: string
}

const ActConfig: { [code: number]: ActConfigType } = {
    [356]: {
        bgImg: 'activity/ui/356/nsj_img_andi2',
        dogEffectFixY: -38,
        topDogImg: 'activity/ui/356/auto/nsj_im_goutou',
        flyEffect: 'activity/ui/356/spine/ui_aiyizhouka_liuixing_01/ui_aiyizhouka_liuixing_01',
        flyEffectAnim: 'ui_aiyizhouka_liuixing_01',
        itemEffectDark: 'activity/ui/356/spine/ui_aiyizhouka_bianbian_dj/ui_aiyizhouka_bianbian_dj',
        itemEffectDarkAnim: 'ui_aiyizhouka_bianbian_dj',
        itemEffectLight: 'activity/ui/356/spine/ui_aiyizhouka_huahua_dj/ui_aiyizhouka_huahua_dj',
        itemEffectLightAnim: 'ui_aiyizhouka_huahua_dj',
        dogEffect: 'activity/ui/356/spine/common_tou/common_tou',
        dogEffectAnim: 'daiji',
        dogAnimType: DogAnimType.Jump,
        onceBtnTips: '栽培一次',
        tenBtnTips: '栽培十次',
        girdBg: 'activity/ui/356/auto/nsj_im_fanggedi'
    },
    [1356]: {
        bgImg: 'activity/ui/356/520_img_bg',
        dogEffectFixY: 0,
        topDogImg: 'activity/ui/356/auto/520_img_qzh',
        flyEffect: 'activity/ui/356/spine/ui_aiyizhouka_liuixing_01/ui_aiyizhouka_liuixing_01',
        flyEffectAnim: 'ui_aiyizhouka_liuixing_01',
        itemEffectDark: 'activity/ui/356/spine/ui_xhjh/ui_xhjh',
        itemEffectDarkAnim: 'ui_xhjh',
        itemEffectLight: 'activity/ui/356/spine/ui_sqpz/ui_sqpz.json',
        itemEffectLightAnim: 'ui_sqpz',
        dogEffect: 'activity/ui/356/spine/ui_zhdx/ui_zhdx',
        dogEffectAnim: 'ui_zhdx2',
        dogAnimType: DogAnimType.Line,
        onceBtnTips: '吹风一次',
        tenBtnTips: '吹风十次',
        girdBg: 'activity/ui/356/auto/nsj_im_fanggedi'

    },

    [3356]: {
        bgImg: 'activity/ui/356/sdhd_img_di1',
        dogEffectFixY: -30,
        topDogImg: 'activity/ui/356/auto/sdhd_img_touxiang',
        flyEffect: 'activity/ui/356/spine/ui_aiyizhouka_liuixing_01/ui_aiyizhouka_liuixing_01',
        flyEffectAnim: 'ui_aiyizhouka_liuixing_01',
        itemEffectLight: 'activity/ui/356/spine/ui_xr_cz/ui_xr_cz',
        itemEffectLightAnim: 'ui_xr_cz',



        itemEffectDark: 'activity/ui/356/spine/ui_xr_sj/ui_xr_sj',
        itemEffectDarkAnim: 'ui_xr_sj',

        dogEffect: 'activity/ui/356/spine/ui_xr_hctt/ui_xr_hctt',
        dogEffectAnim: 'ui_daiji',
        dogAnimType: DogAnimType.Jump,
        onceBtnTips: '堆雪一次',
        tenBtnTips: '堆雪十次',
        jumpSorce: 'activity/ui/356/spine/ui_xr_hctt/ui_xr_hctt',
        jumpSpineName: 'ui_xr_hctt',
        girdBg: 'activity/ui/356/auto/sdhd_img_di2',

        isTopSpine: 'activity/ui/356/spine/ui_xr_hctt/ui_xr_hctt',
        topSpineName: 'ui_daiji'

    },
    [2356]: {
        bgImg: 'activity/ui/355/stpd_bg_ghmy',
        dogEffectFixY: -38,
        topDogImg: 'activity/ui/356/auto/stpd_img_zz',
        flyEffect: 'model/ZZ_skin_02/ZZ_skin_02',
        flyEffectAnim: 'daiji',
        itemEffectDark: 'activity/ui/356/spine/ui_htpt/ui_htpd',
        itemEffectDarkAnim: 'ui_dl',
        itemEffectLight: 'activity/ui/356/spine/ui_htpt/ui_htpd',
        itemEffectLightAnim: 'ui_shuizhu',
        dogEffect: 'activity/ui/356/spine/ui_htpt/ui_htpd',
        dogEffectAnim: 'ui_htpd',
        dogAnimType: DogAnimType.Line,
        onceBtnTips: '赶海一次',
        tenBtnTips: '赶海十次',
        spineScale: 0.2,
        qualityLevel: MODEL_QUALITY.LOW,
        girdBg: 'activity/ui/356/auto/nsj_im_fanggedi'

    },
}

export const Act356DefaultCode = EActivityType_Activity_Enum.IWD_DogSendFlowers;

@RefClass
export class ActView356 extends ActivityBaseView {
    private _rewardList: ListView;
    private _progressBar: UnequalProgressBar;
    private _timeTxt: GameLabel;
    private _itemList: ListView;
    private _progressNum: GameLabel;
    private _onceBtn: GameButton;
    private _onceCostIcon: GameSprite;
    private _tenBtn: GameButton;
    private _tenCostIcon: GameSprite;
    private _resetBtn: GameButton;
    private _sweepEffect: GameSpine;
    private _flyEffectParent: cc.Node;
    private _itemEffectParent: cc.Node;
    private _dogEffectParent: cc.Node;
    private _topDogImg: GameSprite;
    private _resetEffect: GameSpine;
    private _helpBtn: CommonButtonComponent;
    private _flyEndEffect: GameSpine;
    private _bgImg: GameSprite;
    private _onceBtnTips: GameLabel;
    private _tenBtnTips: GameLabel;
    private _itemListBg: GameSprite;
    private _topDogSpine: GameSpine;

    private _mapData: { [index: number]: { received: boolean, rewards?: number[][], line: number } } = {};

    private _blockDynamicRefresh = false;

    private _allReward: RewardList;
    private _normalReward: RewardList;
    private _edgeReward: RewardList;

    private _firstUpdate: boolean = true;
    private _maxCountPerProcess: number;

    private _flyEffectPool: GameSpine[] = [];
    private _itemEffectPool: GameSpine[] = [];
    private _dogEffectPool: GameSpine[] = [];

    private _showLightAnimData: { [index: number]: { isDark: boolean, times: number } };
    private _dogAnimData: { roots: number[], curIndex: number, curTime?: number, endTime?: number, curStarPos?: cc.Vec3, curMidPos?: cc.Vec3, curEndPos?: cc.Vec3, node?: cc.Node, isEnd?: boolean }[];
    private _flyAnimData: { rewardIndex: number, curTime?: number, endTime?: number, curStarPos?: cc.Vec3, curMidPos?: cc.Vec3, curEndPos?: cc.Vec3, node?: cc.Node, isEnd?: boolean }[];

    private _flyTargetPos: cc.Vec3;
    private _dogEffectFixY: number;

    private _resetEffectTimer: NodeJS.Timer;
    private _itemEffectTimer: NodeJS.Timer[] = [];

    private _actConfig: ActConfigType;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView356";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._progressBar = this.ResBase.getComponent("progressBar", UnequalProgressBar);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(ActView356RewardItem);
        this._timeTxt = this.ResBase.getComponent("timeTxt", GameLabel);
        this._itemList = this.ResBase.getComponent("itemList", ListView);
        this._itemList.setItemComponent(ActView356Item);
        this._progressNum = this.ResBase.getComponent("progressNum", GameLabel);
        this._onceBtn = this.ResBase.getComponent("onceBtn", GameButton);
        this._onceCostIcon = this.ResBase.getComponent("onceCostIcon", GameSprite);
        this._tenBtn = this.ResBase.getComponent("tenBtn", GameButton);
        this._tenCostIcon = this.ResBase.getComponent("tenCostIcon", GameSprite);
        this._resetBtn = this.ResBase.getComponent("resetBtn", GameButton);
        this._sweepEffect = this.ResBase.getComponent("sweepEffect", GameSpine);
        this._flyEffectParent = this.ResBase.getNode("flyEffectParent");
        this._itemEffectParent = this.ResBase.getNode("itemEffectParent");
        this._dogEffectParent = this.ResBase.getNode("dogEffectParent");
        this._topDogImg = this.ResBase.getComponent("topDogImg", GameSprite);
        this._resetEffect = this.ResBase.getComponent("resetEffect", GameSpine);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._flyEndEffect = this.ResBase.getComponent("flyEndEffect", GameSpine);
        this._bgImg = this.ResBase.getComponent("bgImg", GameSprite);
        this._onceBtnTips = this.ResBase.getComponent("onceBtnTips", GameLabel);
        this._tenBtnTips = this.ResBase.getComponent("tenBtnTips", GameLabel);
        this._itemListBg = this.ResBase.getComponent("itemListBg", GameSprite);

        this._topDogSpine = this.ResBase.getComponent("topDogSpine", GameSpine);
        this._maxCountPerProcess = this._itemList.maxCountPerProcess;
    }

    protected addEvents(): void {
        super.addEvents();
        this._onceBtn.addListener(BtnEventType.OnTouchTap, this._onOnceBtnClick, this);
        this._tenBtn.addListener(BtnEventType.OnTouchTap, this._onTenBtnClick, this);
        this._resetBtn.addListener(BtnEventType.OnTouchTap, this._onResetBtnClick, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onOperateCallBack, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._onceBtn.removeListener(BtnEventType.OnTouchTap, this._onOnceBtnClick, this);
        this._tenBtn.removeListener(BtnEventType.OnTouchTap, this._onTenBtnClick, this);
        this._resetBtn.removeListener(BtnEventType.OnTouchTap, this._onResetBtnClick, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onOperateCallBack, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);

        this._closeClear();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._actConfig = ActConfig[this.code] ?? ActConfig[Act356DefaultCode];
        this._dogEffectFixY = this._actConfig.dogEffectFixY;

        if (this._actConfig?.isTopSpine) {
            this._topDogImg.node.active = false;
            this._topDogSpine.node.active = true;
            this._topDogSpine.node.y = -25
            this._topDogSpine.source = this._actConfig.isTopSpine;
            this._topDogSpine.play(this._actConfig.topSpineName, true, true)
        }
        else {
            this._topDogImg.source = this._actConfig.topDogImg;
            this._topDogImg.node.active = true;
            this._topDogSpine.node.active = false;
        }

        this._bgImg.source = this._actConfig.bgImg;
        this._itemListBg.source = this._actConfig.girdBg;
        this._onceBtnTips.string = this._actConfig.onceBtnTips;
        this._tenBtnTips.string = this._actConfig.tenBtnTips;

        this.decorateTimer(this._timeTxt);
        this._initMapData();
        this._hideEffect();
        this._updateRewardList();
        this._updateItemList();
        this._updateBtnState();
        this._updateTopBar();
    }

    private _initMapData(data?: Act356DataType): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;

        let itemCount = config[0];
        let allCount = itemCount + FIX_COUNT;
        let endRow = allCount - 1;
        let endCol = allCount - 1;

        if (!data) data = this.data;
        let lightGrids = data?.lightGrids && Object.keys(data.lightGrids).length ? data.lightGrids : [];
        let lightMap: { [index: number]: boolean } = {};
        for (let i = 0; i < lightGrids.length; ++i) {
            let serverIndex = lightGrids[i];
            let clientIndex = this._serverLightIndexToClientIndex(serverIndex);
            lightMap[clientIndex] = true;
        }
        let edgeGrids = data?.edgeGrids && Object.keys(data.edgeGrids).length ? data.edgeGrids : [];
        let edgeMap: { [index: number]: boolean } = {};
        for (let i = 0; i < edgeGrids.length; ++i) {
            let serverIndex = edgeGrids[i];
            let [rewardIndex, dogIndex] = this._serverEdgeIndexToClientIndex(serverIndex);
            edgeMap[rewardIndex] = true;
            edgeMap[dogIndex] = true;
        }
        let edgeRewardMap: { [index: number]: number[][] } = {};
        config[4].forEach((reward, index) => {
            let [rewardIndex] = this._serverEdgeIndexToClientIndex(index + 1);
            edgeRewardMap[rewardIndex] = reward;
        })
        for (let i = 0; i < allCount * allCount; ++i) {
            let [row, col] = this._getRowAndCol(i, allCount);
            if (row == 0 || (col == 0 && row != endRow)) {
                // 狗头
                this._mapData[i] = { received: !!edgeMap[i], line: 0 };
            } else if (row == endRow || (col == endRow && row != 0)) {
                // 奖励
                this._mapData[i] = { received: !!edgeMap[i], rewards: edgeRewardMap[i], line: 0 };
            } else {
                // 普通格子
                let line = 0;
                if (row != (endRow - 1)) {
                    // 检查向下连线
                    let targetIndex = endRow * allCount + col;
                    if (edgeMap[targetIndex]) {
                        line |= ACT_356_BOTTOM;
                    }
                }
                if (col != (endCol - 1)) {
                    // 检查向右连线
                    let targetIndex = row * allCount + endCol;
                    if (edgeMap[targetIndex]) {
                        line |= ACT_356_RIGHT;
                    }
                }
                if (row == col) {
                    // 检查向右下连线
                    if (col != (endCol - 1)) {
                        let targetIndex = endRow * allCount + endCol;
                        if (edgeMap[targetIndex]) {
                            line |= ACT_356_RIGHT_BOTTOM;
                        }
                    }
                }
                if ((row + col) == itemCount + 1) {
                    // 检查向左下连线
                    if (col != 1) {
                        let targetIndex = endRow * allCount;
                        if (edgeMap[targetIndex]) {
                            line |= ACT_356_LEFT_BOTTOM;
                        }
                    }
                }
                this._mapData[i] = { received: !!lightMap[i], line: line };
            }
        }
    }

    private _updateRewardList(): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;

        let maxNum = 0;
        let sections: number[] = [];
        let listData: IActView356RewardItemData[] = [];
        config[3].forEach((rewardInfo, index) => {
            let requestNum = rewardInfo[0];
            sections.push(requestNum);
            if (requestNum > maxNum) {
                maxNum = requestNum;
            }
            listData.push({
                reward: rewardInfo[1][0],
                needNum: requestNum,
                state: REWARD_STATUS.UNAVAILABLE,
                code: this.code
            })
        })
        let data: Act356DataType = this.data;
        let totalLights = data?.totalLights ?? 0;
        let gotLights = data?.gotLights ?? 0;
        let curRoundGot = gotLights % maxNum;
        let curNum = totalLights - gotLights + curRoundGot;
        listData.forEach((data) => {
            let needNum = data.needNum;
            if (curNum >= needNum) {
                if (curRoundGot >= needNum) {
                    data.state = REWARD_STATUS.RECEIVED;
                } else {
                    data.state = REWARD_STATUS.AVAILABLE;
                }
            }
        })
        this._progressBar.sections = sections;
        this._progressBar.maxValue = maxNum;
        this._progressBar.curValue = curNum;
        this._progressNum.string = `${curNum}/${maxNum}`;
        //奖励列表
        let maxWidth = this._progressBar.progress.totalLength;
        let sectionWidth = maxWidth / sections.length;
        this._rewardList.content.paddingLeft = sectionWidth;
        this._rewardList.content.spacingX = sectionWidth;
        this._rewardList.dataProvider = listData;
    }

    private _getItemDataByIndex(index: number): IActView356ItemData {
        let config: Act356ConfigType = this.info?.config;
        let itemCount = config ? config[0] : 4;
        let allCount = itemCount + FIX_COUNT;
        let endRow = allCount - 1;
        let cellData = this._mapData[index];

        let [row, col] = this._getRowAndCol(index, allCount);
        if (row == 0 || (col == 0 && row != endRow)) {
            return {
                type: Act365ItemType.Dog,
                state: cellData?.received ? Act365ItemDogState.Empty : Act365ItemDogState.Dog,
                line: cellData.line,
                actCode: this.code,
                itemSpineOffsetY: this._actConfig.dogEffectFixY,
            };
        } else if (row == endRow || (col == endRow && row != 0)) {
            return {
                type: Act365ItemType.Reward,
                state: cellData?.received ? Act365ItemRewardState.Received : Act365ItemRewardState.Reward,
                reward: cellData?.rewards[0],
                line: cellData.line,
                actCode: this.code,
                itemSpineOffsetY: this._actConfig.dogEffectFixY,
            };
        } else {
            return {
                type: Act365ItemType.Normal,
                state: cellData?.received ? Act365ItemNormalState.Light : Act365ItemNormalState.Dark,
                line: cellData.line,
                actCode: this.code,
                itemSpineOffsetY: this._actConfig.dogEffectFixY,
            };
        }
    }

    private _updateItemList(): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;

        let listData: IActView356ItemData[] = [];
        let itemCount = config[0];
        let allCount = itemCount + FIX_COUNT;
        for (let i = 0; i < allCount * allCount; ++i) {
            listData.push(this._getItemDataByIndex(i));
        }
        if (this._firstUpdate) {
            this._itemList.maxCountPerProcess = this._maxCountPerProcess;
        } else {
            this._itemList.maxCountPerProcess = 0;
        }
        this._itemList.dataProvider = listData;
        this._firstUpdate = false;
    }

    private _updateBtnState(): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;
        let onceCost = config[6][0];
        let oneLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(onceCost[0], onceCost[1]);
        this._onceCostIcon.source = oneLoader.icon;
        let tenCost = config[7][0];
        let tenLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(tenCost[0], tenCost[1]);
        this._tenCostIcon.source = tenLoader.icon;

        let allGet = true;
        let itemCount = config[0];
        let allCount = itemCount + FIX_COUNT;
        for (let i = 0; i < allCount * allCount; ++i) {
            if (!this._mapData[i]?.received) {
                allGet = false;
                break;
            }
        }
        this._onceBtn.node.active = !allGet;
        this._tenBtn.node.active = !allGet;
        this._resetBtn.node.active = allGet;
    }

    private _updateTopBar(): void {
        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.UPDATE_TOP_RESOURCE_BAR, this.code);
    }

    private _updateItemByIndex(index: number, notUpdateLine = false): void {
        let itemComp = this._itemList.getItemCompByIndex(index);
        if (!itemComp) return;

        let data = this._getItemDataByIndex(index);
        if (notUpdateLine) {
            let oldData = itemComp.data;
            data.line = oldData.line ?? 0;
        }
        itemComp.data = data;
    }

    private _hideEffect(): void {
        this._sweepEffect.node.active = false;
        if (this._firstUpdate) {
            this._flyEndEffect.node.active = false;
        }
    }

    private _serverLightIndexToClientIndex(serverIndex: number): number {
        // 服务端下标从1开始
        let config: Act356ConfigType = this.info?.config;
        let itemCount = config ? config[0] : 4;
        let allCount = itemCount + FIX_COUNT;

        let fixIndex = serverIndex - 1;
        let serverRow = Math.floor(fixIndex / itemCount);
        let serverCol = fixIndex % itemCount;
        return (serverRow + 1) * allCount + serverCol + 1;
    }

    private _serverEdgeIndexToClientIndex(serverIndex: number): [rewardIndex: number, dogIndex: number, roots: number[]] {
        // 服务端下标从1开始
        let config: Act356ConfigType = this.info?.config;
        let itemCount = config ? config[0] : 4;
        let allCount = itemCount + FIX_COUNT;
        let endRow = allCount - 1;
        let edgeRewardCount = (itemCount * 4 + 4) / 2;
        let edgeRewardHalfCount = edgeRewardCount / 2;

        let rewardIndex = 0;
        let dogIndex = 0;
        let roots: number[] = [];
        // 从右上到右下到左下, 右上角下面那格是第一个
        if (serverIndex < edgeRewardHalfCount) {
            // 竖着的那一列，不包括角
            let rowCount = allCount * serverIndex;
            rewardIndex = rowCount + endRow;
            dogIndex = rowCount + 0;
            for (let i = 0; i < allCount; ++i) {
                roots.push(dogIndex + i);
            }
        } else if (serverIndex == edgeRewardHalfCount) {
            // 右下角
            rewardIndex = allCount * serverIndex + endRow;
            dogIndex = 0;
            for (let i = 0; i < allCount; ++i) {
                roots.push(dogIndex + allCount * i + i);
            }
        } else if (serverIndex == edgeRewardCount) {
            // 左下角
            rewardIndex = allCount * endRow;
            dogIndex = endRow;
            for (let i = 0; i < allCount; ++i) {
                roots.push(dogIndex + allCount * i - i);
            }
        } else {
            // 竖着的那一行，不包括角
            let col = endRow - (serverIndex - edgeRewardHalfCount);
            rewardIndex = allCount * endRow + col;
            dogIndex = col;
            for (let i = 0; i < allCount; ++i) {
                roots.push(dogIndex + allCount * i);
            }
        }
        return [rewardIndex, dogIndex, roots];
    }

    private _getFlyEffect(): GameSpine {
        let spine = this._flyEffectPool.pop();
        if (!spine) {
            let node = new cc.Node();
            spine = node.addComponent(GameSpine);
        }
        spine.node.scale = this._actConfig.spineScale ?? 1;
        spine.qualityLevel = this._actConfig.qualityLevel ?? MODEL_QUALITY.NORMAL
        spine.source = this._actConfig.flyEffect;
        spine.play(this._actConfig.flyEffectAnim, true, false);
        return spine;
    }

    //跳跃
    private _playJumpSpineFun(pos: cc.Vec3, nodeIndex: number) {
        //使用_itemEffectPool池子的节点就可以了，不冲突
        if (this._actConfig.jumpSorce && this._actConfig.jumpSpineName) {
            //第一行，第六行，第一列，第六列不操作

            let col = 6
            let clickRow = Math.floor((nodeIndex + 1 - 1) / col) + 1
            let clickCol = ((nodeIndex + 1 - 1) % col) + 1
            if (clickRow == 1 || clickRow == 6 || clickCol == 1 || clickCol == 6) {
                return;
            }


            let spine = this._itemEffectPool.pop();
            if (!spine) {
                let node = new cc.Node();
                spine = node.addComponent(GameSpine);
            }

            let jumpNode = this._itemList.content.node.children[nodeIndex];
            let showNode: cc.Node = undefined;
            if (jumpNode) {
                let comp = jumpNode.getComponent(ActView356Item);
                if (comp && comp.data && comp.data.type == Act365ItemType.Normal) {
                    showNode = comp.itemLightDecorate.node;
                    pos = showNode.parent.convertToWorldSpaceAR(showNode.position);
                    pos = this._itemEffectParent.convertToNodeSpaceAR(pos);
                    pos.y -= 40;
                    pos.x -= 5;
                }
            }
            if (showNode) {
                showNode.active = false;
            }

            spine.node.parent = this._itemEffectParent;
            spine.node.setPosition(pos.x, pos.y);
            spine.source = this._actConfig.jumpSorce;
            spine.play(this._actConfig.jumpSpineName, false, true);
            spine.setCompleteListener(() => {
                spine.setCompleteListener(null);
                if (showNode) {
                    showNode.active = true;
                }
                spine.node.removeFromParent();
                if (this?._itemEffectPool) {
                    this._itemEffectPool.push(spine);
                }
                else {
                    spine.node.destroy();
                }
            })
        }
    }

    private _getItemEffect(dark = false): GameSpine {
        let spine = this._itemEffectPool.pop();
        if (!spine) {
            let node = new cc.Node();
            spine = node.addComponent(GameSpine);
        }
        let source = dark ? this._actConfig.itemEffectDark : this._actConfig.itemEffectLight;
        let anim = dark ? this._actConfig.itemEffectDarkAnim : this._actConfig.itemEffectLightAnim;
        spine.source = source;
        spine.play(anim, false, true);
        return spine;
    }

    private _getDogEffect(): GameSpine {
        let spine = this._dogEffectPool.pop();
        if (!spine) {
            let node = new cc.Node();
            spine = node.addComponent(GameSpine);
        }
        // spine.node.scale = this._actConfig.spineScale ?? 1;
        // spine.qualityLevel = this._actConfig.qualityLevel ?? MODEL_QUALITY.NORMAL
        spine.source = this._actConfig.dogEffect;
        spine.play(this._actConfig.dogEffectAnim, true, false);
        return spine;
    }

    private _getItemWorldPos(index: number): cc.Vec3 {
        let itemList = this._itemList;
        let content = itemList.content;
        let contentNode = content.node;
        let itemWidth = itemList.itemWidth;
        let itemHeight = itemList.itemHeight;
        let listSpaceX = content.spacingX;
        let listSpaceY = content.spacingY;
        let listLeft = content.paddingLeft;
        let listTop = content.paddingTop;
        let contentWidth = contentNode.width;
        let xStar = -contentWidth * contentNode.anchorX + listLeft;
        // 这里认为anchorY为1
        let yStar = listTop;

        let [row, col] = this._getRowAndCol(index);
        let x = xStar + col * (itemWidth + listSpaceX) + itemWidth * itemList.item.anchorX;
        let y = yStar - row * (itemHeight + listSpaceY) - itemHeight * itemList.item.anchorY;
        return contentNode.convertToWorldSpaceAR(new cc.Vec3(x, y, 0));
    }

    private _updateAnimData(newData: Act356DataType, times: number): void {
        let oldData: Act356DataType = this.data;
        let oldLightGrids = oldData?.lightGrids && Object.keys(oldData.lightGrids).length ? oldData.lightGrids : [];
        let oldEdgeGrids = oldData?.edgeGrids && Object.keys(oldData.edgeGrids).length ? oldData.edgeGrids : [];
        let newLightGrids = newData?.lightGrids && Object.keys(newData.lightGrids).length ? newData.lightGrids : [];
        let newEdgeGrids = newData?.edgeGrids && Object.keys(newData.edgeGrids).length ? newData.edgeGrids : [];

        // let surplusLightTimes = times;
        this._showLightAnimData = {};
        // let newLight = newLightGrids.length - oldLightGrids.length;
        // if (newLight) {
        //     for (let i = 0; i < newLightGrids.length; ++i) {
        //         let light = newLightGrids[i];
        //         if (oldLightGrids.findIndex((oldLight) => light == oldLight) == -1) {
        //             let clientIndex = this._serverLightIndexToClientIndex(light);
        //             if (!this._showLightAnimData[clientIndex]) this._showLightAnimData[clientIndex] = { isDark: true, times: 0 };
        //             this._showLightAnimData[clientIndex].times++;
        //         }
        //     }
        //     surplusLightTimes = times - Object.keys(this._showLightAnimData).length;
        // }
        // for (let i = 0; i < surplusLightTimes; ++i) {
        //     let randomIndex = RandomUtils.getRandomInt(0, newLightGrids.length - 1);
        //     let clientIndex = this._serverLightIndexToClientIndex(newLightGrids[randomIndex]);
        //     if (!this._showLightAnimData[clientIndex]) this._showLightAnimData[clientIndex] = { isDark: false, times: 0 };
        //     this._showLightAnimData[clientIndex].times++;
        // }

        let arr3 = newData?.arr3 && Object.keys(newData.arr3).length ? newData.arr3 : [];
        arr3.forEach((light) => {
            let clientIndex = this._serverLightIndexToClientIndex(light);
            let isDark = oldLightGrids.findIndex((oldLight) => light == oldLight) == -1;
            if (!this._showLightAnimData[clientIndex]) this._showLightAnimData[clientIndex] = { isDark: isDark, times: 0 };
            this._showLightAnimData[clientIndex].times++;
        })

        this._dogAnimData = [];
        let newEdge = newEdgeGrids.length - oldEdgeGrids.length;
        if (newEdge) {
            for (let i = 0; i < newEdgeGrids.length; ++i) {
                let edge = newEdgeGrids[i];
                if (oldEdgeGrids.findIndex((oldEdge) => edge == oldEdge) == -1) {
                    let [rewardIndex, dogIndex, roots] = this._serverEdgeIndexToClientIndex(edge);
                    this._dogAnimData.push({ roots: roots, curIndex: 0 });
                }
            }
        }
    }

    private _doOperaterAnim(newData: Act356DataType, times: number): void {
        this._onceBtn.node.active = false;
        this._tenBtn.node.active = false;

        if (times >= 10) {
            this._playSweepEffect();
        } else {
            if (Object.keys(this._showLightAnimData).length) {
                let addCb = false;
                for (let index in this._showLightAnimData) {
                    let data = this._showLightAnimData[index];
                    if (!addCb) {
                        this._playLightEffectByIndex(+index, data.isDark, () => {
                            this._showNormalReward();
                        });
                        addCb = true;
                    } else {
                        this._playLightEffectByIndex(+index, data.isDark);
                    }
                }
            } else {
                this._showNormalReward();
            }
        }
    }

    private _playSweepEffect(): void {
        this._sweepEffect.node.active = true;
        this._sweepEffect.source = 'activity/ui/356/spine/ui_aiyizhouka_saoguang/ui_aiyizhouka_saoguang';
        this._sweepEffect.setStartListener(() => {
            this._sweepEffect.setStartListener(null);
            this._playItemEffects(this._showLightAnimData);
        });
        this._sweepEffect.play('ui_aiyizhouka_saoguang', false, true);
        this._sweepEffect.setCompleteListener(() => {
            this._sweepEffect.setCompleteListener(null);
            this._sweepEffect.node.active = false;
            this._showNormalReward();
        })
    }

    private _playItemEffects(map: { [index: number]: { isDark: boolean, times: number } }): void {
        this._clearItemEffectTimer();
        for (let index in map) {
            let data = map[index];
            let delay = this._getItemEffectDelay(+index);
            let timer = setTimeout(() => {
                this._playLightEffectByIndex(+index, data.isDark);
            }, delay);
            this._itemEffectTimer.push(timer);
        }
    }

    private _getItemEffectDelay(index: number): number {
        let [row, col] = this._getRowAndCol(index);
        let floor = row + col - 1;
        return floor * 150;
    }

    private _getRowAndCol(index: number, allCount?: number): [row: number, col: number] {
        if (!allCount) {
            let config: Act356ConfigType = this.info?.config;
            let itemCount = config ? config[0] : 4;
            allCount = itemCount + FIX_COUNT;
        }
        let row = Math.floor(index / allCount);
        let col = index % allCount;
        return [row, col];
    }

    private _playLightEffectByIndex(index: number, isDark = false, cb?: Function): void {
        let worldPos = this._getItemWorldPos(index);
        let localPos = this._itemEffectParent.convertToNodeSpaceAR(worldPos);
        let spine = this._getItemEffect(isDark);
        let node = spine.node;
        this._itemEffectParent.addChild(node);
        node.setPosition(localPos);
        spine.setCompleteListener(() => {
            spine.setCompleteListener(null);
            node.removeFromParent();
            this._itemEffectPool.push(spine);
            this._updateItemByIndex(index, true);
            cb?.();
        })
    }

    private _playDogAnim(): void {
        UpdateMgr.Ins.addUpdateHandler(this);
    }

    private _playFlyEffect(): void {
        this._flyAnimData = [];
        for (let i = 0; i < this._dogAnimData.length; ++i) {
            let dogAnimData = this._dogAnimData[i];
            let rootsLen = dogAnimData.roots.length;
            if (rootsLen < 1) continue;

            this._flyAnimData.push({ rewardIndex: dogAnimData.roots[rootsLen - 1] });
        }
        UpdateMgr.Ins.addUpdateHandler(this);
    }

    private _playFlyEndEffect(): void {
        this._flyEndEffect.node.active = true;
        this._flyEndEffect.source = 'activity/ui/356/spine/ui_aiyizhouka_liuixing_02/ui_aiyizhouka_liuixing_02';
        this._flyEndEffect.play('ui_aiyizhouka_liuixing_02', false, true);
    }

    private _showNormalReward(): void {
        this._allReward = null;
        if (this._normalReward?.length) {
            UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);
            this._showReward(this._normalReward);
            this._normalReward = null;
        } else {
            this._onRewardViewClose();
        }
    }

    private _showEdgeReward(): void {
        this._allReward = null;
        if (this._edgeReward?.length) {
            UIMgr.Ins.addListener(UIEventType.Close, this._onViewClose, this);
            this._showReward(this._edgeReward);
            this._edgeReward = null;
        } else {
            this._onRewardViewClose();
        }
    }

    private _showReward(reward: RewardList): void {
        if (reward?.length) {
            let viewData: ICommonRewardData = {
                entityList: reward
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
        }
    }

    private _onViewClose(target: UIMgr, args: [string]) {
        let className = args[0];
        if (className == ClassUtils.getClassName(CommonRewardView)) {
            UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

            this._onRewardViewClose();
        }
    }

    private _onRewardViewClose(): void {
        if (this._showLightAnimData) {
            // normal奖励窗口关闭
            this._showLightAnimData = undefined;
            if (this._dogAnimData?.length) {
                this._playDogAnim();
                // 更新线段显示
                for (let i = 0; i < this._dogAnimData?.length; ++i) {
                    let animData = this._dogAnimData[i];
                    for (let i = 0; i < animData.roots.length - 1; ++i) {
                        let index = animData.roots[i];
                        this._updateItemByIndex(index);
                    }
                }
            } else {
                this._blockDynamicRefresh = false;
                this.updateView();
            }
        } else if (this._dogAnimData?.length) {
            // edge奖励窗口关闭
            this._playFlyEffect();
            this._dogAnimData = null;
        }
    }

    private _onOperateCallBack(source: any, args: any[]): void {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数");
            return;
        }
        let code = args[0][0].code;
        if (!code || code != this.code) return;
        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        let jsonArgs: { id: number, times?: number } = JSON.parse(args[0][0].jsonArgs);
        if (jsonArgs?.id == 1) {
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

            let newData: Act356DataType = JSON.parse(s2c.info);
            this._initMapData(newData);
            this._updateAnimData(newData, jsonArgs.times);

            let edgeRewardMap: { [typeCodeNumKey: string]: number } = {};
            let arr2 = newData?.arr2 && Object.keys(newData.arr2).length ? newData.arr2 : [];
            arr2.forEach((serverIndex) => {
                let [rewardIndex] = this._serverEdgeIndexToClientIndex(serverIndex);
                this._mapData[rewardIndex]?.rewards?.forEach((reward) => {
                    let key = `${reward[0]}_${reward[1]}_${reward[2]}`;
                    if (!edgeRewardMap[key]) edgeRewardMap[key] = 0;
                    edgeRewardMap[key] += 1;
                })
            })
            this._allReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward).rewardList;
            this._normalReward = new RewardList();
            this._edgeReward = new RewardList();
            this._allReward.entites.forEach((reward) => {
                let loader = EntityDataLoader.Ins.getDataLoader({ type: reward.type, code: reward.code, num: reward.num });

                let key = `${reward.type}_${reward.code}_${reward.num}`;
                let edgeRewardNum = edgeRewardMap[key] ?? 0;
                if (edgeRewardNum > 0) {
                    this._edgeReward.addEntity(loader);
                    edgeRewardMap[key]--;
                } else {
                    this._normalReward.addEntity(loader);
                }
            })

            this._blockDynamicRefresh = true;
            this._doOperaterAnim(newData, jsonArgs.times);
        } else if (jsonArgs?.id == 2) {
            this._blockDynamicRefresh = true;
            this._doResetAnim();
        } else {
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
        }
    }

    private _doResetAnim(): void {
        this._resetEffect.source = `activity/ui/348/spine/ui_migong_yunceng`;
        this._resetEffect.play('ui_migong_yunceng', false, true);
        this._clearResetEffectTimer();
        this._resetEffectTimer = setTimeout(() => {
            this._blockDynamicRefresh = false;
            this.updateView();
        }, 500);
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code = args[0];
        if (code == this.code && !this._blockDynamicRefresh) {
            this.updateView();
        }
    }

    private _onOnceBtnClick(): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;
        let onceCost = config[6];
        if (EntityDataLoader.Ins.checkEnough(onceCost, true)) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ id: 1, times: 1 })
            })
        }
    }

    private _onTenBtnClick(): void {
        let config: Act356ConfigType = this.info?.config;
        if (!config) return;
        let tenCost = config[7];
        if (EntityDataLoader.Ins.checkEnough(tenCost, true)) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ id: 1, times: 10 })
            })
        }
    }

    private _onResetBtnClick(): void {
        this._resetBtn.node.active = false;
        ActivityModule.Ins.doCommonOperation({
            code: this.code,
            jsonArgs: JSON.stringify({ id: 2 })
        })
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    public onUpdate(deltaTime: number): void {
        let isAllDogAnimEnd = true;
        let dogAnimVaild = false;

        let dogAnimTime = 0.2;
        for (let i = 0; i < this._dogAnimData?.length; ++i) {
            let animData = this._dogAnimData[i];
            if (animData.isEnd || animData.roots.length <= 1) continue;

            dogAnimVaild = true;
            let updateAnim = () => {
                let dogEffectFixY = this._dogEffectFixY;
                let worldPos = this._getItemWorldPos(animData.roots[animData.curIndex]);
                let localPos = this._dogEffectParent.convertToNodeSpaceAR(worldPos);
                localPos.y += dogEffectFixY;
                animData.curStarPos = localPos;
                let nextWorldPos = this._getItemWorldPos(animData.roots[animData.curIndex + 1]);
                let nextLocalPos = this._dogEffectParent.convertToNodeSpaceAR(nextWorldPos);
                nextLocalPos.y += dogEffectFixY;
                animData.curEndPos = nextLocalPos;

                let localMidPos = new cc.Vec3();
                if (this._actConfig.dogAnimType == DogAnimType.Jump) {
                    if (localPos.y == nextLocalPos.y) {
                        // 横向跳
                        localMidPos.x = (localPos.x + nextLocalPos.x) / 2;
                        localMidPos.y = localPos.y + 50;
                        localMidPos.z = 0;
                    } else if (localPos.x == nextLocalPos.x) {
                        // 竖向跳
                        localMidPos.x = localPos.x + 50;
                        localMidPos.y = (localPos.y + nextLocalPos.y) / 2;
                        localMidPos.z = 0;
                    } else {
                        // 斜向跳
                        let fixX = 50;
                        let fixY = 50;
                        if (localPos.x > nextLocalPos.x) {
                            fixX *= -1;
                        }
                        localMidPos.x = (localPos.x + nextLocalPos.x) / 2 + fixX;
                        localMidPos.y = (localPos.y + nextLocalPos.y) / 2 + fixY;
                        localMidPos.z = 0;
                    }
                    //隐藏
                    this._playJumpSpineFun(localMidPos, animData.roots[animData.curIndex + 1]);

                } else {
                    localMidPos.x = (localPos.x + nextLocalPos.x) / 2;
                    localMidPos.y = (localPos.y + nextLocalPos.y) / 2;
                    localMidPos.z = 0;
                }
                animData.curMidPos = localMidPos;

                animData.curTime = 0;
                animData.endTime = dogAnimTime;
            }

            if (!animData.node) {
                let node = this._getDogEffect().node;
                this._dogEffectParent.addChild(node);
                animData.node = node;

                animData.curIndex = 0;
                updateAnim();

                this._updateItemByIndex(animData.roots[animData.curIndex]);
            }

            animData.curTime += deltaTime;
            if (animData.curTime > animData.endTime) {
                animData.curTime = animData.endTime;
            }

            // let easeFun = EaseUtils.GetEaseFun(EaseType.InSine);
            // let t = easeFun(Mathf.clamp(this._curTime / this._endTime, 0, 1));
            let t = Mathf.clamp(animData.curTime / animData.endTime, 0, 1);
            let playerPos = Mathf.bezier2(animData.curStarPos, animData.curMidPos, animData.curEndPos, t);
            animData.node.setPosition(playerPos);

            if (animData.curTime >= animData.endTime) {
                if (animData.curIndex < animData.roots.length - 1) {
                    animData.curIndex++;
                    updateAnim();
                    isAllDogAnimEnd = false;
                } else {
                    animData.isEnd = true;
                    animData.node.removeFromParent();
                    this._dogEffectPool.push(animData.node.getComponent(GameSpine));
                    animData.node = undefined;
                    this._updateItemByIndex(animData.roots[animData.curIndex]);
                }
            } else {
                isAllDogAnimEnd = false;
            }
        }

        if (isAllDogAnimEnd && dogAnimVaild) {
            this._showEdgeReward();
        }

        let isAllFlyAnimEnd = true;
        let flyAnimVaild = false;

        let flyAnimTime = 0.8;
        for (let i = 0; i < this._flyAnimData?.length; ++i) {
            let animData = this._flyAnimData[i];
            if (animData.isEnd) continue;

            flyAnimVaild = true;

            if (!animData.node) {
                let node = this._getFlyEffect().node;
                this._flyEffectParent.addChild(node);
                animData.node = node;

                animData.curTime = 0;
                animData.endTime = flyAnimTime;

                if (!this._flyTargetPos) {
                    let topDogImgNode = this._topDogImg.node;
                    let topDogWorldPos = topDogImgNode.parent.convertToWorldSpaceAR(topDogImgNode.getPosition());
                    let topDogLocalPos = this._flyEffectParent.convertToNodeSpaceAR(topDogWorldPos);
                    this._flyTargetPos = new cc.Vec3(topDogLocalPos.x, topDogLocalPos.y, 0);
                }
                let worldPos = this._getItemWorldPos(animData.rewardIndex);
                let localPos = this._dogEffectParent.convertToNodeSpaceAR(worldPos);
                animData.curStarPos = localPos;
                animData.curEndPos = this._flyTargetPos;
                let localMidPos = new cc.Vec3();
                localMidPos.x = (localPos.x + this._flyTargetPos.x) / 2;
                localMidPos.y = (localPos.y + this._flyTargetPos.y) / 2;
                localMidPos.z = 0;
                animData.curMidPos = localMidPos;

                let lenVec = this._flyTargetPos.sub(localPos);
                let rotation = Math.atan2(lenVec.y, lenVec.x) * 180 / Math.PI;
                node.angle = rotation - 90;
            }

            animData.curTime += deltaTime;
            if (animData.curTime > animData.endTime) {
                animData.curTime = animData.endTime;
            }

            // let easeFun = EaseUtils.GetEaseFun(EaseType.InSine);
            // let t = easeFun(Mathf.clamp(this._curTime / this._endTime, 0, 1));
            let t = Mathf.clamp(animData.curTime / animData.endTime, 0, 1);
            let playerPos = Mathf.bezier2(animData.curStarPos, animData.curMidPos, animData.curEndPos, t);
            animData.node.setPosition(playerPos);

            if (animData.curTime >= animData.endTime) {
                animData.isEnd = true;
                animData.node.removeFromParent();
                this._flyEffectPool.push(animData.node.getComponent(GameSpine));
                animData.node = undefined;
                this._playFlyEndEffect();
            } else {
                isAllFlyAnimEnd = false;
            }
        }

        if (isAllFlyAnimEnd && flyAnimVaild) {
            this._blockDynamicRefresh = false;
            this.updateView();
        }

        if (isAllDogAnimEnd && isAllFlyAnimEnd) {
            UpdateMgr.Ins.removeUpdateHandler(this);
        }
    }

    // public playDog(indexs: number[]): void {
    //     this._dogAnimData = [];
    //     for (let i = 0; i < indexs.length; ++i) {
    //         let index = indexs[i];
    //         let [rewardIndex, dogIndex, roots] = this._serverEdgeIndexToClientIndex(index);
    //         this._dogAnimData.push({ roots: roots, curIndex: 0 });
    //     }
    //     this._playDogAnim();
    // }

    // public playFly(indexs: number[]): void {
    //     this._dogAnimData = [];
    //     for (let i = 0; i < indexs.length; ++i) {
    //         let index = indexs[i];
    //         let [rewardIndex, dogIndex, roots] = this._serverEdgeIndexToClientIndex(index);
    //         this._dogAnimData.push({ roots: roots, curIndex: 0, serverIndex: index });
    //     }
    //     this._playFlyEffect();
    //     this._dogAnimData = null;
    // }

    private _clearResetEffectTimer(): void {
        if (this._resetEffectTimer) {
            clearTimeout(this._resetEffectTimer);
            this._resetEffectTimer = null;
        }
    }

    private _clearItemEffectTimer(): void {
        this._itemEffectTimer.forEach(timer => clearTimeout(timer));
        this._itemEffectTimer.length = 0;
    }

    private _closeClear(): void {
        UIMgr.Ins.removeListener(UIEventType.Close, this._onViewClose, this);

        UpdateMgr.Ins.removeUpdateHandler(this);

        this._firstUpdate = true;
        this._blockDynamicRefresh = false;
        this._flyEffectParent.children.forEach((node) => {
            let spine = node.getComponent(GameSpine);
            spine.setCompleteListener(null);
            this._flyEffectPool.push(spine);
        })
        this._flyEffectParent.removeAllChildren();
        this._itemEffectParent.children.forEach((node) => {
            let spine = node.getComponent(GameSpine);
            spine.setCompleteListener(null);
            this._itemEffectPool.push(spine);
        })
        this._itemEffectParent.removeAllChildren();
        this._dogEffectParent.children.forEach((node) => {
            let spine = node.getComponent(GameSpine);
            spine.setCompleteListener(null);
            this._dogEffectPool.push(spine);
        })
        this._dogEffectParent.removeAllChildren();

        this._sweepEffect.setCompleteListener(null);
        this._sweepEffect.setStartListener(null);

        if (this._allReward) {
            this._showReward(this._allReward);
            this._allReward = null;
            this._normalReward = null;
            this._edgeReward = null;
        } else if (this._edgeReward) {
            this._showReward(this._edgeReward);
            this._edgeReward = null;
        } else if (this._normalReward) {
            this.logWarning('逻辑错误，展示普通奖励后没有置空所有奖励');
            this._normalReward = null;
        }
        this._clearResetEffectTimer();
        this._clearItemEffectTimer();
    }

    public destroy(): void {
        this._flyEffectPool.forEach(spine => spine.node.destroy());
        this._flyEffectPool.length = 0;
        this._itemEffectPool.forEach(spine => spine.node.destroy());
        this._itemEffectPool.length = 0;
        this._dogEffectPool.forEach(spine => spine.node.destroy());
        this._dogEffectPool.length = 0;

        super.destroy();
    }
}