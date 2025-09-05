/*
 * @Author: yg
 * @Date: 2023/04/17
 * @Description: 砸地鼠活动
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MathUtils } from "../../../../core/utils/MathUtils";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { IUpdate } from "../../../../extension/update/IUpdate";
import { UpdateMgr } from "../../../../extension/update/UpdateMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonRewardsDetailComp } from "../../../common/component/CommonRewardsDetailComp";
import { ResourceBarComponent } from "../../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { RewardList } from "../../../common/entites/base/RewardList";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { Act362ConfigType, Act362DataType, ActBaseReward } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act362GiftView, IAct362GiftViewData } from "./Act362GiftView";
import { Act362RatType, ActView362Item, IActView362ItemData } from "./ActView362Item";

const HoleNum = 36;
const SpecialRatCoverHoles = { [15]: true, [16]: true, [21]: true, [22]: true };
const SpecailRatIndex = 15;
const OneTapTimeScale = 1.5;
const SpecialRatAnimOffset = [60, 10];
const OneTapCallInterval = 0.4;

const enum AnimType {
    /**攻击 */
    Attact,
    /**彩蛋，可选 */
    Special,
    /**受击 */
    Hit,
    /**死亡，可选 */
    Down,
    /**奖励，可选 */
    Reward,
    /**出现 */
    Up,
}

const enum SpecialEffectType {
    Row,
    Col,
    RowAndCol,
}

/**动画时间配置，[普通老鼠，特殊老鼠] */
const AnimTimeConfig = {
    [AnimType.Attact]: [0.5, 0.5],
    [AnimType.Special]: [0, 0],
    [AnimType.Hit]: [0.2, 0.2],
    [AnimType.Down]: [0.2, 0.2],
    [AnimType.Reward]: [0.5, 0.5],
    [AnimType.Up]: [0.3, 1.4],
}

type AnimDataDetail = {
    /**动画倍数 */
    animTimeScale: number,
    /**为0时触发动画，达到当前动画时间限制则进入下一阶段 */
    curAnimRunTime: number,
    /**当前动画类型 */
    curAnimType: AnimType,
    /**结束动画类型 */
    endAnimType: AnimType,
    /**奖励数据 */
    rewards?: number[][],
    /**彩蛋数据 */
    specialAdd?: { [type: number]: { [index: number]: { rewards: number[][], dead: boolean } } },
    /**是否死亡 */
    dead?: boolean,
    /**是否是特殊老鼠 */
    isSpecial?: boolean,
}

@RefClass
export class ActView362 extends ActivityBaseView implements IUpdate {
    private _holeList: ListView;
    private _resourceBar: ResourceBarComponent;
    private _LabelTip: GameLabel;
    private _numTip1: GameLabel;
    private _numTip2: GameLabel;
    private _ButtonHelp: GameButton;
    private _ButtonShop: GameButton;
    private _ButtonOneTap: GameButton;
    private _ButtonGift: GameButton;
    private _NodeBlock: GameButton;
    private _specialRatItem: ActView362Item;
    private _NodeFly: cc.Node;
    private _NodeFlyTmp: cc.Node;
    private _NodeHit: cc.Node;
    private _NodeHitTmp: cc.Node;
    private _queenTipsGp: GameButton;
    private _kingTipsGp: GameButton;
    private _commonRewardsDetailComp: CommonRewardsDetailComp;
    private _NodeSpecial: cc.Node;
    private _NodeSpecialTmp: cc.Node;
    private _specialRatUpEffect: GameSpine;
    private _giftRed: cc.Node;
    private _BgImg: GameSprite;

    private _isOneTap: boolean;
    private _curTapIndex: number;
    private _callIntervalTimer: number;

    private _exchangeCode: number;

    private _firstUpdate: boolean = true;
    private _maxCountPerProcess: number;

    private _m_flynode_pool = new List<cc.Node>();
    private _m_hitnode_pool = new List<cc.Node>();
    private _m_specialnode_pool = new List<cc.Node>();

    private _animsData: { [index: number]: AnimDataDetail } = {};

    private _rewardCache: { [code: number]: [type: number, num: number] } = {};


    private _bgSource: { [code: number]: string } = {
        362: 'activity/ui/362/wy_img_dds',
        1362: 'activity/ui/362/cy_bg_dgds',
        2362: 'activity/ui/362/qezz_img_ditu',
    }

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/362/ActView362";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._holeList = this.ResBase.getComponent("holeList", ListView);
        this._holeList.setItemComponent(ActView362Item);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._LabelTip = this.ResBase.getComponent("LabelTip", GameLabel);
        this._numTip1 = this.ResBase.getComponent("numTip1", GameLabel);
        this._numTip2 = this.ResBase.getComponent("numTip2", GameLabel);
        this._ButtonHelp = this.ResBase.getComponent("ButtonHelp", GameButton);
        this._ButtonShop = this.ResBase.getComponent("ButtonShop", GameButton);
        this._ButtonOneTap = this.ResBase.getComponent("ButtonOneTap", GameButton);
        this._ButtonGift = this.ResBase.getComponent("ButtonGift", GameButton);
        this._NodeBlock = this.ResBase.getComponent("NodeBlock", GameButton);
        this._specialRatItem = this.ResBase.getComponent("specialRatItem", ActView362Item);
        this._NodeFly = this.ResBase.getNode("NodeFly");
        this._NodeFlyTmp = this.ResBase.getNode("NodeFlyTmp");
        this._NodeHit = this.ResBase.getNode("NodeHit");
        this._NodeHitTmp = this.ResBase.getNode("NodeHitTmp");
        this._queenTipsGp = this.ResBase.getComponent("queenTipsGp", GameButton);
        this._kingTipsGp = this.ResBase.getComponent("kingTipsGp", GameButton);
        this._commonRewardsDetailComp = this.ResBase.getComponent("commonRewardsDetailComp", CommonRewardsDetailComp);
        this._NodeSpecial = this.ResBase.getNode("NodeSpecial");
        this._NodeSpecialTmp = this.ResBase.getNode("NodeSpecialTmp");
        this._specialRatUpEffect = this.ResBase.getComponent("specialRatUpEffect", GameSpine);
        this._giftRed = this.ResBase.getNode("giftRed");
        this._BgImg = this.ResBase.getComponent("BgImg", GameSprite);

        this._maxCountPerProcess = this._holeList.maxCountPerProcess;
    }

    public initRunData(params?: { activityCode: number }): void {
        this._exchangeCode = 0;
        if (params && params.activityCode) {
            this.code = params.activityCode;
            let config: Act362ConfigType = this.info?.config;
            this._exchangeCode = config?.t_const?.ext_code;
        }
    }

    protected addEvents(): void {
        super.addEvents();
        this._ButtonHelp.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._ButtonShop.addListener(BtnEventType.OnTouchTap, this._onShopBtnClick, this);
        this._ButtonOneTap.addListener(BtnEventType.OnTouchTap, this._onOneTapBtnClick, this);
        this._ButtonGift.addListener(BtnEventType.OnTouchTap, this._onGiftBtnClick, this);
        this._NodeBlock.addListener(BtnEventType.OnTouchTap, this._onNodeBlackClick, this);
        this._kingTipsGp.addListener(BtnEventType.OnTouchTap, this._onKingTipsClick, this);
        this._queenTipsGp.addListener(BtnEventType.OnTouchTap, this._onQueenTipsClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);

        if (this._exchangeCode) {
            NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[this._exchangeCode], this._ButtonShop.node, { scale: 0.6 });
        }
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._ButtonHelp.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._ButtonShop.removeListener(BtnEventType.OnTouchTap, this._onShopBtnClick, this);
        this._ButtonOneTap.removeListener(BtnEventType.OnTouchTap, this._onOneTapBtnClick, this);
        this._ButtonGift.removeListener(BtnEventType.OnTouchTap, this._onGiftBtnClick, this);
        this._NodeBlock.removeListener(BtnEventType.OnTouchTap, this._onNodeBlackClick, this);
        this._kingTipsGp.removeListener(BtnEventType.OnTouchTap, this._onKingTipsClick, this);
        this._queenTipsGp.removeListener(BtnEventType.OnTouchTap, this._onQueenTipsClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._opCallBack, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this._onDataUpdate, this);

        if (this._exchangeCode) {
            NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[this._exchangeCode]);
        }

        this._closeClear();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        this._BgImg.source = this._bgSource[this.code] ?? this._bgSource[362];

        this._updateHoleList();
        this._updateSpecialRatItem();
        this._updateResourceBar();
        this._updateNumTip();
        this._updateGiftBtnState();
        this._updateShopBtnState();
        this._updateOneTapState();

        this._commonRewardsDetailComp.hideRewards();
        this._specialRatUpEffect.node.active = false;
    }

    private _updateHoleList(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let map = data?.map ?? 0;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        let cover = haveKing || haveQueen;
        let listData: IActView362ItemData[] = [];
        for (let i = 1; i <= HoleNum; ++i) {
            let haveRat = !MathUtils.checkBit(map, i);
            let showBg = cover && SpecialRatCoverHoles[i] ? false : true;
            listData.push({
                showBg: showBg,
                showRat: showBg && haveRat,
                ratType: Act362RatType.Normal,
                index: i,
                onClick: this._clickIndex.bind(this),
                code: this.code
            });
        }

        if (this._firstUpdate) {
            this._holeList.maxCountPerProcess = this._maxCountPerProcess;
        } else {
            this._holeList.maxCountPerProcess = 0;
        }
        this._holeList.dataProvider = listData;
        this._firstUpdate = false;
    }

    protected _clickIndex(index: number): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let map = data?.map ?? 0;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        let cover = haveKing || haveQueen;
        let isCoverPos = SpecialRatCoverHoles[index];

        // 格子已砸过且不是鼠王鼠后则不处理
        if (MathUtils.checkBit(map, index)) {
            // 普通地鼠位置，直接返回
            if (!isCoverPos) return;
            // 鼠王鼠后位置，没有鼠王鼠后时返回
            if (!cover) return;
        }

        if (cover && !isCoverPos) {

            PopMgr.Ins.show(`${haveQueen ? '鼠后' : '鼠王'}在保护普通地鼠安危`);

            return;
        }

        if (!EntityDataLoader.Ins.checkEnough(config.t_const.cost, true)) return;

        ActivityModule.Ins.doCommonOperation({
            code: this.code,
            jsonArgs: JSON.stringify({
                pos: index,
            })
        }, { index: index });
    }

    private _updateSpecialRatItem(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        if (haveKing || haveQueen) {
            this._specialRatItem.node.active = true;
            let attactNum = data?.specialNum ?? 0;
            let maxAttackNum = haveQueen ? config.t_const.need_num_q : config.t_const.need_num_k;
            this._specialRatItem.data = {
                showBg: true,
                showRat: true,
                ratType: haveQueen ? Act362RatType.Queen : Act362RatType.King,
                index: SpecailRatIndex,
                curAttackNum: attactNum,
                maxAttackNum: maxAttackNum,
                onClick: this._clickIndex.bind(this),
                code: this.code,
            }
        } else {
            this._specialRatItem.node.active = false;
        }
    }

    private _updateSpecialRatHp(): void {
        let itemData = this._specialRatItem.data;
        if (!itemData) return;

        let data: Act362DataType = this.data;
        let attactNum = data?.specialNum || itemData.maxAttackNum;
        itemData.curAttackNum = attactNum;
        this._specialRatItem.data = itemData;
    }

    private _updateResourceBar(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: [type: number, code: number, showAdd: boolean][] = [];
        config.t_const.cost.forEach((cost) => {
            data.push([cost[0], cost[1], false]);
        })
        this._resourceBar.setData({ data: data });
    }

    private _updateNumTip(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let numQueen = config.t_const.hit_num_q;
        let numKing = config.t_const.hit_num_k;
        this._numTip1.string = `${data?.lastQueenNum ?? 0}/${numQueen}`;
        this._numTip2.string = `${data?.lastKingNum ?? 0}/${numKing}`;
    }

    private _updateGiftBtnState(): void {
        let active = false;
        let config: Act362ConfigType = this.info?.config;
        let data: Act362DataType = this.data;
        if (config && data?.giftMap?.length) {
            active = true;
        }

        this._ButtonGift.node.active = active;
        this._giftRed.active = active;
    }

    private _updateShopBtnState(): void {
        this._ButtonShop.node.active = !!this._exchangeCode;
    }

    private _updateOneTapState(): void {
        this._LabelTip.node.active = this._isOneTap;
        this._NodeBlock.node.active = this._isOneTap;
    }

    private _playAttackEffect(index: number, curTimeScale: number, isSpecial = false): void {
        let nodeTarget = this._holeList.getItemNodeByIndex(index - 1);
        if (!nodeTarget) return;

        let spineHitNode = this._m_hitnode_pool.pop() ?? cc.instantiate(this._NodeHit);
        let spineHit = spineHitNode?.getComponent(GameSpine);
        if (!spineHitNode || !spineHit) return;

        this._NodeHitTmp.addChild(spineHitNode);
        let nodeTargetWorldPos = nodeTarget.parent.convertToWorldSpaceAR(nodeTarget.position);
        spineHitNode.setPosition(this._NodeHitTmp.convertToNodeSpaceAR(nodeTargetWorldPos));
        // spineHitNode.y -= 40;
        spineHitNode.active = true;
        if (isSpecial) {
            spineHit.node.x += SpecialRatAnimOffset[0];
            spineHit.node.y += SpecialRatAnimOffset[1];
        }

        // 砸 - 哭 - 落下+飘奖励 - 更新item
        spineHit.setCompleteListener(() => {
            spineHit.setCompleteListener(null);
            spineHitNode.active = false;
            this._m_hitnode_pool.push(spineHitNode);
            spineHitNode.removeFromParent();
        })
        spineHit.play('jizhong', false, true);
        spineHit.timeScale = curTimeScale;
    }

    private _playHitEffect(index: number, curTimeScale: number, isSpecial = false): void {
        let nodeComp: ActView362Item = this._holeList.getItemCompByIndex(index - 1);
        if (isSpecial) {
            nodeComp = this._specialRatItem;
            this._updateSpecialRatHp();
        }
        if (!nodeComp) return;

        nodeComp.doHitAnim(curTimeScale);
    }

    private _playSpecialEffect(index: number, curTimeScale: number, type: SpecialEffectType): void {
        let nodeTarget = this._holeList.getItemNodeByIndex(index - 1);
        if (!nodeTarget) return;

        let spineSpecialNode = this._m_specialnode_pool.pop() ?? cc.instantiate(this._NodeSpecial);
        let spineSpecial = spineSpecialNode?.getComponent(GameSpine);
        if (!spineSpecialNode || !spineSpecial) return;

        this._NodeSpecialTmp.addChild(spineSpecialNode);
        let nodeTargetWorldPos = nodeTarget.parent.convertToWorldSpaceAR(nodeTarget.position);
        spineSpecialNode.setPosition(this._NodeSpecialTmp.convertToNodeSpaceAR(nodeTargetWorldPos));
        // spineSpecialNode.y -= 40;
        spineSpecialNode.active = true;


        spineSpecial.setCompleteListener(() => {
            spineSpecial.setCompleteListener(null);
            spineSpecialNode.active = false;
            this._m_specialnode_pool.push(spineSpecialNode);
            spineSpecialNode.removeFromParent();
        })

        let anim = '';
        if (type == SpecialEffectType.RowAndCol) {
            anim = 'ui_dadishu_cdcf';
        } else if (type == SpecialEffectType.Row) {
            anim = 'ui_dadishu_cdcf3';
        } else {
            anim = 'ui_dadishu_cdcf2';
        }
        spineSpecial.play(anim, false, true);
        spineSpecial.timeScale = curTimeScale;
    }

    private _playDownEffect(index: number, curTimeScale: number, isSpecial = false): void {
        let nodeComp: ActView362Item = this._holeList.getItemCompByIndex(index - 1);
        if (isSpecial) nodeComp = this._specialRatItem;
        if (!nodeComp) return;

        nodeComp.doDownAnim(curTimeScale);
    }

    private _playFlyEffect(index: number, curTimeScale: number, rewards: number[][], isSpecial = false): void {
        let NodeBegin = this._holeList.getItemNodeByIndex(index - 1);
        let startPos = cc.v3(NodeBegin.x, NodeBegin.y);
        let nodeBeginWorldPos = this._holeList.node.convertToWorldSpaceAR(startPos);
        let nodeBeginPos = this._NodeFlyTmp.convertToNodeSpaceAR(nodeBeginWorldPos);
        if (isSpecial) {
            nodeBeginPos.x += SpecialRatAnimOffset[0];
            nodeBeginPos.y += SpecialRatAnimOffset[1];
        }

        let nodeEnd = this._numTip1.node;
        let offset = [70, -40];
        let endPos = cc.v3(nodeEnd.x + offset[0], nodeEnd.y + offset[1]);
        let nodeEndWorldPos = nodeEnd.parent.convertToWorldSpaceAR(endPos);
        let nodeEndPos = this._NodeFlyTmp.convertToNodeSpaceAR(nodeEndWorldPos);

        let nodeUpPos = cc.v3(nodeBeginPos);
        nodeUpPos.y += 10;

        let nodeDownPos = cc.v3(nodeBeginPos);
        nodeDownPos.y -= 10;

        for (let i = 0; i < rewards.length; ++i) {
            let node = this._m_flynode_pool.pop() ?? cc.instantiate(this._NodeFly);
            this._NodeFlyTmp.addChild(node);
            node.active = true;

            let reward = rewards[i];
            let loader: IEntityDataLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(reward[0], reward[1]);
            let sprite = node.getChildByName("Icon").getComponent(GameSprite);
            sprite.source = loader.icon;
            sprite.scale = 0.54;
            node.getChildByName("Label").getComponent(cc.Label).string = `x${reward[2]}`;

            cc.Tween.stopAllByTarget(node);
            cc.tween(node)
                .set({ position: nodeBeginPos, scale: 0 })
                .delay(0.2 + (0.5 * i) / curTimeScale)
                .set({ position: nodeBeginPos, scale: 0.5 })
                .to(0.15 / curTimeScale, { position: nodeUpPos, scale: 1 })
                .to(0.15 / curTimeScale, { position: nodeBeginPos })
                .to(0.15 / curTimeScale, { position: nodeDownPos })
                .to(0.15 / curTimeScale, { position: nodeBeginPos })    // 抖动效果
                .to(0.2 / curTimeScale, { position: nodeEndPos, scale: 0.3 }, { easing: cc.easing.cubicIn })
                .union()
                .call(() => {
                    node.active = false;
                    this._m_flynode_pool.push(node);
                    node.removeFromParent();
                    this._updateNumTip();
                })
                .start();
        }
    }

    private _playUpEffect(index: number, curTimeScale: number, isSpecial = false): void {
        if (isSpecial) {
            this._playSpecialUpAnim(curTimeScale);
        } else {
            this._playNormalUpEffect([index], curTimeScale);
        }
    }

    private _playNormalUpEffect(indexs: number[], curTimeScale: number): void {
        for (let i = 0; i < indexs.length; ++i) {
            let index = indexs[i];
            let nodeComp: ActView362Item = this._holeList.getItemCompByIndex(index - 1);
            if (!nodeComp) continue;

            this._updateOneHole(index);
            nodeComp.doUpAnim(curTimeScale);
        }
    }

    private _playSpecialUpAnim(curTimeScale: number): void {
        this._specialRatUpEffect.node.active = true;
        this._specialRatUpEffect.play('ui_dadishu_cx_01', false, true);
        this._specialRatUpEffect.setCompleteListener(() => {
            this._specialRatUpEffect.setCompleteListener(null);
            this._specialRatUpEffect.node.active = false;

            this._updateSpecialRatItem();
            this._specialRatItem.doUpAnim(curTimeScale);
        });
    }

    private _doSpecialAdd(specialAdd: { [type: number]: { [index: number]: { rewards: number[][], dead: boolean } } }, index: number, timeScale = 1): void {
        for (let key in specialAdd) {
            let type: SpecialEffectType = +key;
            this._playSpecialEffect(index, timeScale, type);
            let data = specialAdd[key];
            for (let index in data) {
                let tempData = data[index];
                let tempIndx = +index;
                this._updateAnimData(tempIndx, AnimType.Hit, AnimType.Reward, timeScale, tempData.rewards, tempData.dead);
            }
        }
    }

    private _updateSpecialRatCoverHole(): void {
        for (let key in SpecialRatCoverHoles) {
            this._updateOneHole(+key);
        }
    }

    private _tapNext(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        if (!EntityDataLoader.Ins.checkEnough(config.t_const.cost, false)) {
            PopMgr.Ins.show(i18n`道具不足，已停止一键探索`);
            this._onNodeBlackClick();
            return;
        }

        let data: Act362DataType = this.data;
        let map = data?.map ?? 0;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        if (haveKing || haveQueen) {
            this._clickIndex(SpecailRatIndex);
        } else {
            // 这里可能死循环，超过一轮则强行终止
            let times = 0;
            while (true) {
                if (times >= HoleNum) break;

                let clickIndex = this._curTapIndex % HoleNum + 1;
                times++;
                this._curTapIndex++;
                if (!MathUtils.checkBit(map, clickIndex)) {
                    this._clickIndex(clickIndex);
                    break;
                }
            }
        }
    }

    private _updateOneHole(index: number): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let data: Act362DataType = this.data;
        let map = data?.map ?? 0;
        let haveKing = (data?.lastKingNum ?? 0) >= config.t_const.hit_num_k;
        let haveQueen = (data?.lastQueenNum ?? 0) >= config.t_const.hit_num_q;
        let cover = haveKing || haveQueen;

        let haveRat = !MathUtils.checkBit(map, index);
        let showBg = cover && SpecialRatCoverHoles[index] ? false : true;
        let itemData = {
            showBg: showBg,
            showRat: showBg && haveRat,
            ratType: Act362RatType.Normal,
            index: index,
            onClick: this._clickIndex.bind(this),
            code:this.code
        }
        this._holeList.updateOneItem(index - 1, itemData);
    }

    private _delayCallTapNext(timeOffset = 0): void {
        if (!this._isOneTap) return;

        this._clearCallInterval();
        this._callIntervalTimer = TimeMgr.Ins.callLater(OneTapCallInterval + timeOffset, () => {
            this._tapNext();
        })
    }

    private _showReward(): void {
        if (Object.keys(this._rewardCache).length) {
            let reward = new RewardList();
            for (let key in this._rewardCache) {
                let code = +key;
                let info = this._rewardCache[key];
                let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: info[0], code: code, num: info[1] });
                if (loaderInfo) {
                    reward.addEntity(loaderInfo);
                }
            }
            let viewData: ICommonRewardData = {
                entityList: reward
            };
            UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
        }
        this._rewardCache = {};
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._ButtonHelp.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onShopBtnClick(): void {
        if (this._exchangeCode) {
            ActivityModule.Ins.openViewByCode(this._exchangeCode);
        }
    }

    private _onOneTapBtnClick(): void {
        this._isOneTap = true;
        this._curTapIndex = 0;
        this._updateOneTapState();
        this._tapNext();
    }

    private _onGiftBtnClick(): void {
        let param: IAct362GiftViewData = {
            actCode: this.code
        }
        UIMgr.Ins.open(Act362GiftView, UILayerType.View, param);
    }

    private _onNodeBlackClick(): void {
        this._isOneTap = false;
        this._updateOneTapState();
        this._clearCallInterval();

        this._showReward();
    }

    private _onKingTipsClick(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let node = this._kingTipsGp.node;
        let worldPos = node.parent.convertToWorldSpaceAR(node.position);
        let rewards = config.t_const?.reward_k ?? [];
        this._commonRewardsDetailComp.showRewards(rewards, worldPos, cc.v2(0, -150));
    }

    private _onQueenTipsClick(): void {
        let config: Act362ConfigType = this.info?.config;
        if (!config) return;

        let node = this._queenTipsGp.node;
        let worldPos = node.parent.convertToWorldSpaceAR(node.position);
        let rewards = config.t_const?.reward_q ?? [];
        this._commonRewardsDetailComp.showRewards(rewards, worldPos, cc.v2(0, -150));
    }

    private _opCallBack(target: ActivityModule, args: any[]): void {
        if (!args) return;

        let callInfo: { code: number, index?: number, gid?: number } = args[0][0];
        let code = callInfo.code;
        if (!code || code != this.code) return;

        let s2c: DoCommonOperationR_Activity_S2C = args[1];
        if (callInfo.gid) {
            // 购买点券礼包
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, true);
            return;
        }

        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, s2c.clientCost, false);

        if (this._isOneTap) {
            let curReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward)?.rewardList;
            if (curReward?.length) {
                curReward.entites.forEach((loader) => {
                    if (this._rewardCache[loader.code] == undefined) this._rewardCache[loader.code] = [loader.type, 0];
                    this._rewardCache[loader.code][1] += loader.num;
                })
            }
        }

        let getReward = (value: [index: number, reward1: ActBaseReward, reward2: ActBaseReward]) => {
            if (value.length > 1) {
                let ret = [];
                for (let i = 1; i < value.length; ++i) {
                    ret.push(value[i])
                }
                return ret;
            }
            return [];
        }

        let oldData: Act362DataType = this.data;
        let newData: Act362DataType = JSON.parse(s2c.info);
        ActivityModule.Ins.setData(code, newData);
        let curTimeScale = this._isOneTap ? OneTapTimeScale : 1;
        if (newData.thisMap?.length) {
            let thisMap = newData.thisMap;
            if (thisMap.length > 1) {
                // 触发砸多个老鼠彩蛋
                let row = false;
                let col = false;
                let index = callInfo.index;
                let allData: { [index: number]: { noRat: boolean, rewards: number[][] } } = {};
                let specialEffectData: { [index: number]: { rewards: number[][], dead: boolean } } = {};
                newData.thisMap.forEach((value) => {
                    let tempIndex = value[0];
                    if (tempIndex == index + 1 || tempIndex == index - 1) {
                        row = true;
                    } else if (tempIndex == index + 6 || tempIndex == index - 6) {
                        col = true;
                    }
                    let noRat = MathUtils.checkBit(newData.map, tempIndex);
                    let rewards = getReward(value);
                    allData[tempIndex] = { noRat: noRat, rewards: rewards };

                    if (tempIndex != index) {
                        specialEffectData[tempIndex] = { rewards: rewards, dead: noRat };
                    }
                })
                let specialType = SpecialEffectType.RowAndCol;
                if (!(row && col)) {
                    if (row) {
                        specialType = SpecialEffectType.Row;
                    } else {
                        specialType = SpecialEffectType.Col;
                    }
                }
                this._updateAnimData(index, AnimType.Attact, AnimType.Reward, curTimeScale, allData[index].rewards, allData[index].noRat, { [specialType]: specialEffectData });
            } else {
                let tempIndex = thisMap[0][0];
                let noRat = MathUtils.checkBit(newData.map, tempIndex);
                if (!noRat && newData.addMap?.length) {
                    // 死亡后再出新老鼠
                    if (newData.addMap.findIndex((temp) => temp == tempIndex) != -1) {
                        noRat = true;
                    }
                }
                let rewards = getReward(thisMap[0]);
                this._updateAnimData(tempIndex, AnimType.Attact, AnimType.Reward, curTimeScale, rewards, noRat);
            }
        } else {
            // 砸鼠王鼠后
            let allReward = EntityDataParser.Ins.getRewardFromSClientReward(s2c.clientReward)?.rewardList?.entites;
            let rewards = [];
            allReward?.forEach((temp) => {
                rewards.push([temp.type, temp.code, temp.num]);
            })
            let config: Act362ConfigType = this.info?.config;
            if (!config) return;

            let kNum = config.t_const.hit_num_k;
            let qNum = config.t_const.hit_num_q;
            let isDead = (oldData.lastKingNum >= kNum && newData.lastKingNum < kNum) || (oldData.lastQueenNum >= qNum && newData.lastQueenNum < qNum);
            this._updateAnimData(SpecailRatIndex, AnimType.Attact, AnimType.Reward, curTimeScale, rewards, isDead, undefined, true);
        }

        if (newData.addMap?.length) {
            // 增加普通老鼠
            newData.addMap.forEach((index) => {
                this._updateAnimData(index, AnimType.Up, AnimType.Up, curTimeScale);
            })
        }

        let timeOffset = 0;
        if (oldData) {
            // 增加鼠王鼠后
            let config: Act362ConfigType = this.info?.config;
            if (!config) return;

            let kNum = config.t_const.hit_num_k;
            let qNum = config.t_const.hit_num_q;
            // 鼠王鼠后可能同时触发，先出鼠后
            let haveQueen = newData.lastQueenNum >= qNum;
            let haveKing = newData.lastKingNum >= kNum;
            if (haveQueen || haveKing) {
                // 有鼠王或者鼠后
                if (haveQueen && oldData.lastQueenNum < qNum) {
                    // 加鼠后，可能单加，也可能同时加
                    timeOffset = 1;
                    this._updateAnimData(SpecailRatIndex, AnimType.Up, AnimType.Up, curTimeScale, undefined, false, undefined, true);
                } else if (haveKing) {
                    if (oldData.lastKingNum < kNum) {
                        // 单加鼠王
                        timeOffset = 1;
                        this._updateAnimData(SpecailRatIndex, AnimType.Up, AnimType.Up, curTimeScale, undefined, false, undefined, true);
                    } else if (oldData.lastQueenNum >= qNum && newData.lastQueenNum < qNum) {
                        // 同时出现，鼠后死掉，追加鼠王
                        timeOffset = 2;
                        this._updateAnimData(SpecailRatIndex, AnimType.Up, AnimType.Up, curTimeScale, undefined, false, undefined, true);
                    }
                }
            }
        }

        if (this._isOneTap) {
            this._delayCallTapNext(timeOffset);
        }
    }

    private _onDataUpdate(source: any, args: any[]): void {
        let code: number = args && args[0];
        if (!code || code != this.code) return;

        this._updateGiftBtnState();
        this._updateResourceBar();
    }

    private _clearCallInterval(): void {
        if (this._callIntervalTimer) {
            TimeMgr.Ins.remove(this._callIntervalTimer);
            this._callIntervalTimer = 0;
        }
    }

    private _closeClear(): void {
        this._isOneTap = false;
        this._firstUpdate = true;
        this._animsData = {};
        this._specialRatUpEffect.setCompleteListener(null);

        this._showReward();

        this._NodeFlyTmp.children.forEach((node) => {
            node.active = false;
            this._m_flynode_pool.push(node);
        });
        this._NodeFlyTmp.removeAllChildren();

        this._NodeHitTmp.children.forEach((node) => {
            node.active = false;
            this._m_hitnode_pool.push(node);
        });
        this._NodeHitTmp.removeAllChildren();

        this._NodeSpecialTmp.children.forEach((node) => {
            node.active = false;
            this._m_specialnode_pool.push(node);
        });
        this._NodeSpecialTmp.removeAllChildren();

        this._clearCallInterval();

        UpdateMgr.Ins.removeUpdateHandler(this);
    }

    /**-----------动画相关----------- */
    private _updateAnimData(index: number, type: AnimType, endAnimType: AnimType, timeScale: number = 1,
        rewards?: number[][], dead = true, specialAdd?: { [type: number]: { [index: number]: { rewards: number[][], dead: boolean } } }, isSpecial = false): void {
        if (endAnimType < type) return;

        let onAnimBreak = (animData: AnimDataDetail, index: number, timeScale: number) => {
            // 动画可被打断，打断时将上一次奖励和彩蛋动画一次播放完
            if (animData.curAnimType < AnimType.Reward || (animData.curAnimType == AnimType.Reward && animData.curAnimRunTime == 0)) {
                if (animData.rewards?.length) {
                    this._playFlyEffect(index, animData.animTimeScale, animData.rewards, animData.isSpecial);
                }
            }
            if (animData.curAnimType < AnimType.Special || (animData.curAnimType == AnimType.Special && animData.curAnimRunTime == 0)) {
                if (animData.specialAdd && Object.keys(animData.specialAdd).length) {
                    this._doSpecialAdd(animData.specialAdd, index, timeScale);
                }
            }
        }

        let addNew = false;
        let forceUpdateSpecial = false;
        if (this._animsData[index]) {
            let animData = this._animsData[index];
            if (type == AnimType.Up) {
                if (animData.isSpecial == isSpecial) {
                    // 类型相同，等前面的动作执行完再出现
                    animData.endAnimType = endAnimType;
                } else {
                    if (isSpecial) {
                        // 特殊老鼠出现直接打断原有普通老鼠动画
                        for (let key in SpecialRatCoverHoles) {
                            let tempIndex = +key;
                            let tempAnimData = this._animsData[tempIndex];
                            if (tempAnimData) {
                                onAnimBreak(tempAnimData, tempIndex, tempAnimData.animTimeScale);
                                if (tempAnimData.curAnimType != AnimType.Down) {
                                    this._playDownEffect(tempIndex, tempAnimData.animTimeScale, tempAnimData.isSpecial);
                                }
                                delete this._animsData[tempIndex];
                            }
                        }
                        addNew = true;
                    } else {
                        // 普通老鼠出现打断特殊老鼠被打动画
                        delete this._animsData[index];
                        addNew = true;
                        forceUpdateSpecial = true;
                    }
                }
            } else {
                onAnimBreak(animData, index, animData.animTimeScale);
                if (animData.isSpecial) {
                    if (isSpecial) {
                        // 特殊老鼠被打动画打断特殊老鼠被打动画，只更新血量
                        if (animData.curAnimType < AnimType.Hit || (animData.curAnimType == AnimType.Hit && animData.curAnimRunTime == 0)) {
                            this._updateSpecialRatHp();
                        }
                    } else {
                        // 普通老鼠被打动画打断特殊老鼠被打动画，直接更新特殊老鼠到对应状态
                        forceUpdateSpecial = true;
                    }
                }
                delete this._animsData[index];
                addNew = true;
            }
        } else {
            addNew = true;
        }

        if (forceUpdateSpecial) {
            this._updateSpecialRatItem();
            this._updateSpecialRatCoverHole();
        }

        if (addNew) {
            this._animsData[index] = {
                animTimeScale: timeScale,
                curAnimRunTime: 0,
                curAnimType: type,
                endAnimType: endAnimType,
                rewards: rewards,
                specialAdd: specialAdd,
                dead: dead,
                isSpecial: isSpecial,
            }
        }

        UpdateMgr.Ins.addUpdateHandler(this);
    }

    public onUpdate(deltaTime: number): void {
        let animEndIndex: number[] = [];
        let delayCallSpecailKeys: number[] = [];
        for (let key in this._animsData) {
            let index = +key;
            let animData = this._animsData[key];
            let type = animData.curAnimType;
            let isSpecial = animData.isSpecial;
            let animTime: number = 0;
            let timeConfig = AnimTimeConfig[type];
            if (timeConfig) {
                animTime = isSpecial ? timeConfig[1] : timeConfig[0];
            }
            let timeScale = animData.animTimeScale;
            animTime /= timeScale;

            if (animData.curAnimRunTime <= 0) {
                let skipCurAnim = false;
                if (type == AnimType.Attact) {
                    this._playAttackEffect(index, timeScale, isSpecial);
                } else if (type == AnimType.Special) {
                    let specialAdd = animData.specialAdd;
                    if (specialAdd && Object.keys(specialAdd).length) {
                        delayCallSpecailKeys.push(index);
                    } else {
                        skipCurAnim = true;
                    }
                } else if (type == AnimType.Hit) {
                    this._playHitEffect(index, timeScale, isSpecial);
                } else if (type == AnimType.Down) {
                    if (animData.dead) {
                        this._playDownEffect(index, timeScale, isSpecial);
                    } else {
                        skipCurAnim = true;
                    }
                } else if (type == AnimType.Reward) {
                    let rewards = animData.rewards;
                    if (rewards?.length) {
                        this._playFlyEffect(index, timeScale, rewards, isSpecial);
                    } else {
                        skipCurAnim = true;
                    }
                } else if (type == AnimType.Up) {
                    this._playUpEffect(index, timeScale, isSpecial);
                } else {
                    skipCurAnim = true;
                }

                if (skipCurAnim) {
                    animData.curAnimRunTime += animTime;
                }
            }

            animData.curAnimRunTime += deltaTime;
            // 当前动画是否结束
            if (animData.curAnimRunTime >= animTime) {
                animData.curAnimType++;
                animData.curAnimRunTime = 0;
                if (animData.curAnimType > animData.endAnimType) {
                    animEndIndex.push(index);
                    // 动画结束更新item
                    if (animData.isSpecial) {
                        this._updateSpecialRatItem();
                        this._updateSpecialRatCoverHole();
                    } else {
                        this._updateOneHole(index);
                    }
                }
            }
        }

        animEndIndex.forEach((index) => {
            delete this._animsData[index];
        })

        // 这里特殊奖励动画不会立刻结束，所以不会有时序问题
        delayCallSpecailKeys.forEach((index) => {
            let animData = this._animsData[index];
            if (animData?.specialAdd) {
                this._doSpecialAdd(animData.specialAdd, index, animData.animTimeScale);
            }
        })

        if (Object.keys(this._animsData).length <= 0) {
            UpdateMgr.Ins.removeUpdateHandler(this);
        }
    }
}