import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ActivityElementLO } from "../../../../config/ActivityElementLO";
import { BTN_COLOR } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { MsgUtils } from "../../../../core/utils/MsgUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UIEventType } from "../../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonActivityInfoListR_Activity_S2C, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonModule } from "../../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { RewardList } from "../../../common/entites/base/RewardList";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { CommonRewardPreviewView } from "../../../common/entites/view/CommonRewardPreviewView";
import { CommonRewardView } from "../../../common/entites/view/CommonRewardView";
import { ICommonRewardData } from "../../../common/entites/view/ICommonRewardData";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { NoticeMgr } from "../../../notice/NoticeMgr";
import { NoticeType } from "../../../notice/NoticeType";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView249Game } from "./ActView249Game";
import { ActView249Level } from "./ActView249Level";
import { ActView249Reward } from "./ActView249Reward";
import { ActView249Standard } from "./ActView249Standard";
import { ISnowManCompData, SnowManComp } from "./components/SnowManComp";
import { SnowManPileComp } from "./components/SnowManPileComp";

@RefClass
export class ActView249 extends ActivityBaseView {
    private _BG: GameSprite;
    private _gp_reward: cc.Node;
    private _baseItem: BaseItem;
    private _snowMan_model: GameSprite;
    private _lb_snowback_class: GameLabel;
    private _lb_snowback_target: GameLabel;
    private _gp_snowMan_pile: cc.Node;
    private _gp_snowMan: cc.Node;
    private _helpBtn: CommonButtonComponent;
    private _rankBtn: CommonButtonComponent;
    private _standardBtn: CommonButtonComponent;
    private _previewBtn: CommonButtonComponent;
    private _gp_touch: cc.Node;
    private _gp_reward_show: cc.Node;
    private _reward_show: BaseItem;
    private _gp_spine_1: GameSpine;
    private _gp_spine_2: GameSpine;
    private conver_btn: CommonButtonComponent;
    private _center_spine: GameSpine;
    private _autoLabel: GameLabel;
    private _autoBtn: CommonButtonComponent;
    private score_lb: GameLabel;

    private _inPaint = false;
    private _inComposite: boolean = false;
    private _flag: boolean = false;
    private _rowCount = 6;
    private _colCount = 5;
    private _allCount = 30;
    private _snowHorGap = 139;
    private _snowVerGap = 105;
    private _snowManWidth = 135;
    private _snowManHeight = 113;

    // private pos_list = [];
    private _snowManItems = [];
    private _snowManPileItems = [];
    private _curSelectSnowMan = undefined;
    private _currentIndex: number = undefined;
    private _targetIndex: number = undefined;
    private _standardIndex: number = undefined;
    private _timer: NodeJS.Timer = null;
    private _timer2: NodeJS.Timer = null;
    private _blockSafeTimer: NodeJS.Timer;

    private _packLevelEff2Config = {};
    private _snowManLevelEff2Config = {};
    public code: EActivityType_Activity_Enum = EActivityType_Activity_Enum.BeachDiaoBao;

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/249/ActView249"
    }

    init(root: cc.Node): void {
        super.init(root);
        this._BG = this.ResBase.getComponent("BG", GameSprite);
        this._gp_reward = this.ResBase.getNode("gp_reward");
        this._snowMan_model = this.ResBase.getComponent("snowMan_model", GameSprite);
        this._lb_snowback_class = this.ResBase.getComponent("lb_snowback_class", GameLabel);
        this._lb_snowback_target = this.ResBase.getComponent("lb_snowback_target", GameLabel);
        this._gp_snowMan_pile = this.ResBase.getNode("gp_snowMan_pile");
        this._gp_snowMan = this.ResBase.getNode("gp_snowMan");
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._rankBtn = this.ResBase.getComponent("rankBtn", CommonButtonComponent);
        this._standardBtn = this.ResBase.getComponent("standardBtn", CommonButtonComponent);
        this._previewBtn = this.ResBase.getComponent("previewBtn", CommonButtonComponent);
        this._baseItem = this.ResBase.getComponent("base_item", BaseItem) as BaseItem;
        this._gp_touch = this.ResBase.getNode("gp_touch");
        this._gp_reward_show = this.ResBase.getNode("gp_reward_show");
        this._reward_show = this.ResBase.getComponent("reward_show", BaseItem);
        this._gp_spine_1 = this.ResBase.getComponent("gp_spine_1", GameSpine);
        this._gp_spine_2 = this.ResBase.getComponent("gp_spine_2", GameSpine);
        this.conver_btn = this.ResBase.getComponent("conver_btn", CommonButtonComponent);
        this._center_spine = this.ResBase.getComponent("center_spine", GameSpine);
        this._autoLabel = this.ResBase.getComponent("autoLabel", GameLabel);
        this._autoBtn = this.ResBase.getComponent("autoBtn", CommonButtonComponent);
        this.score_lb = this.ResBase.getComponent("score_lb", GameLabel);
    }

    initRunData() {
        ActView249Game.Ins.stop();
        this._initSnowPack();
        this._initSnowTop();
        this._updateAutoBtnStatus();
    }

    private _updateAutoBtnStatus() {
        if (this._timer) clearInterval(this._timer);
        if (ActView249Game.Ins.isOpenAuto) {
            this._autoBtn.color = BTN_COLOR.GRAY;
            let k = 0;
            this._timer = setInterval(() => {
                let text = "自动融合"
                for (let i = 0; i < k; i++) {
                    text += ".";
                }
                this._autoLabel.string = i18n(text);
                k = (k + 1) % 4;
            }, 1000);
            this._gp_touch.active = true;
            ActView249Game.Ins.autoStatus = 1;
        } else {
            ActView249Game.Ins.autoStatus = 0;
            this._autoBtn.color = BTN_COLOR.YELLOW;
            this._autoBtn.string = i18n`自动融合`;
            this._gp_touch.active = false;
            this._inPaint = false;
            this._inComposite = false;
        }
    }

    private _updateAuto() {
        switch (ActView249Game.Ins.autoStatus) {
            case 0:
                break;
            case 1:
                this._oneKeyPlant();
                break;
            case 2:
                this._oneKeyComposite();
                break;

        }
    }

    private _onClickHelpBtn() {
        let vo: CommonRulerHelperViewVo = {
            content: this.info.config[7],
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _oneKeyPlant() {
        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        let config = info.config;
        let costs = config[0];
        let costData: IEntityData = {
            type: costs[0][0],
            code: costs[0][1],
            num: costs[0][2]
        }
        let loader = EntityDataLoader.Ins.getDataLoader(costData);
        let haveNum = loader && loader.hasNum || 0;

        let count1 = Math.floor(haveNum / costData.num);
        let count2 = 0;
        for (let i = 0; i < this._allCount; i++) {
            let level = this.getInfoByIndex(i)[1];
            if (level == 0) count2++;
        }

        let count = count1 < count2 ? count1 : count2;
        let d_count = count > 5 ? 5 : count;

        if (count2 == 0) {
            if (ActView249Game.Ins.autoStatus == 1) {
                ActView249Game.Ins.autoStatus = 2
            }
            this._updateAuto()
            return;
        }

        if (count > 0) {
            let list = [];
            this._inPaint = true;

            let func = () => {
                let tem_dir = [];
                let tem_dir2 = [];
                for (let i = 0; i < this._allCount; i++) {
                    let snowMan = this._snowManItems[i].getComponent(SnowManComp);
                    let level = snowMan.data.level;
                    if (level == 0 && list.indexOf(i + 1) < 0) {
                        list.push(i + 1);
                        tem_dir.push(i);
                        tem_dir2.push(i + 1);
                        if (tem_dir.length == d_count || tem_dir.length == count) {
                            this.playEffect(`ui_xuechang_5`, tem_dir, () => {
                                count -= tem_dir.length;

                                ActivityModule.Ins.doCommonOperation({
                                    code: info.code,
                                    jsonArgs: JSON.stringify({ id: 1, num: 0, info: tem_dir2 })
                                })
                                if (count <= 0 || ActView249Game.Ins.autoStatus == 0) {

                                } else {
                                    func();
                                }
                            });
                            break;
                        }
                    }
                }
            }
            func();
        } else {
            MsgUtils.Ins.show(i18n(`道具不足`));

            ActView249Game.Ins.isOpenAuto = false;
            this._updateAutoBtnStatus();
        }
    }

    private _oneKeyComposite() {
        let info = this.info
        let data = this.data;
        if (!info || !data) return

        let config = info.config;
        let landInfo = data.landInfo;
        ActView249Game.Ins.pos_list = this.getCompositePosList();
        if (ActView249Game.Ins.pos_list.length > 0) {
            let count = 0;
            this._inComposite = true;
            ActivityModule.Ins.doCommonOperation({
                code: info.code,
                jsonArgs: JSON.stringify({ id: 3, num: 0, info: ActView249Game.Ins.pos_list })
            })
        } else {
            if (ActView249Game.Ins.autoStatus == 2) {
                if (this.canPlant) {
                    ActView249Game.Ins.autoStatus = 1
                    this._updateAuto();
                } else {
                    ActView249Game.Ins.isOpenAuto = false;
                    this._updateAutoBtnStatus();
                    this._updateAuto();
                }
            } else {
                MsgUtils.Ins.show(i18n(`没有可以合成的雪人`));
            }
        }
    }

    private getCompositePosList() {
        let pos_list = [];
        let dict = {};
        for (let i = 0; i < this._allCount; i++) {
            let level = this.getInfoByIndex(i)[1];
            if (level > 0 && !dict[i]) {
                dict[i] = 1;
                let j = this.findIndexByLevel(level, dict);
                if (j >= 0) {
                    pos_list.push([i + 1, j + 1]);
                    dict[j] = 1;
                }
            }
        }
        return pos_list;
    }

    private findIndexByLevel(param_level, dict) {
        let data = this.data;
        let targetConfig = this._packLevelEff2Config[data.placeLevel];
        for (let i = this._allCount - 1; i >= 0; i--) {
            let level = this.getInfoByIndex(i)[1];
            if (level == param_level && !dict[i] && (level != targetConfig[3])) {
                return i;
            }
        }
        return -1;
    }

    // 移动雪人（一键合成）
    private moveSnowMan(beginIndex, endIndex, cb) {
        // 开始的雪人
        let beginItem = this._snowManItems[beginIndex].getComponent(SnowManComp);
        // 最后的雪人
        let endItem = this._snowManItems[endIndex].getComponent(SnowManComp);

        // 开始的雪堆
        let snowManPile = this._snowManPileItems[beginIndex].getComponent(SnowManPileComp);
        snowManPile.data.level = 0;
        snowManPile.refresh();

        // 移动
        cc.tween(beginItem.node).to(1, { x: endItem.node.x, y: endItem.node.y }).call(() => {
            beginItem.data.level = 0;
            beginItem.refresh();
            cb && cb();
        }).start();
    }

    private _onStandardBtn() {
        let viewParams = {
            activityCode: this.code
        }
        UIMgr.Ins.open(ActView249Standard, UILayerType.View, viewParams);
    }

    private _onRankBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "SnowManRank" });
    }

    private _onPreviewBtnClick(): void {
        let viewParams = {
            activityCode: this.code
        }
        UIMgr.Ins.open(ActView249Level, UILayerType.View, viewParams);
    }

    private _onAutoBtnClick() {
        ActView249Game.Ins.isOpenAuto = !ActView249Game.Ins.isOpenAuto;
        this._updateAutoBtnStatus();
        this._updateAuto();
    }

    addEvents(): void {
        this._gp_snowMan.on(cc.Node.EventType.TOUCH_START, this._onTouchBegin, this);
        this._gp_snowMan.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this._gp_snowMan.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
        this._gp_snowMan.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this._gp_reward.on(cc.Node.EventType.TOUCH_END, this._onStandardBtn, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);

        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._standardBtn.addListener(BtnEventType.OnTouchTap, this._onStandardBtn, this);
        this._rankBtn.addListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        // this._previewBtn.addListener(BtnEventType.OnTouchTap, this._onPreviewBtnClick, this);
        this._autoBtn.addListener(BtnEventType.OnTouchTap, this._onAutoBtnClick, this);
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.rewViewClose, this);

        this.conver_btn.addListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);
        let eleCfg = ActivityElementLO.get(this.code);
        let converCode = JSON.parse(eleCfg.element);
        if (converCode && ActivityModule.Ins.getData(converCode)) {
            NoticeMgr.Ins.addNoticeListener(NoticeType.ALL_ACTIVITY[converCode], this.conver_btn.node, { scale: 0.6 });
        }

    }

    removeEvents(): void {
        if (this._timer) {
            clearInterval(this._timer)
        }
        if (this._timer2) clearTimeout(this._timer2);
        this._gp_snowMan.off(cc.Node.EventType.TOUCH_START, this._onTouchBegin, this);
        this._gp_snowMan.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this._gp_snowMan.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchEnd, this);
        this._gp_snowMan.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this._gp_reward.off(cc.Node.EventType.TOUCH_END, this._onStandardBtn, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);

        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._standardBtn.removeListener(BtnEventType.OnTouchTap, this._onStandardBtn, this);
        this._rankBtn.removeListener(BtnEventType.OnTouchTap, this._onRankBtnClick, this);
        // this._previewBtn.removeListener(BtnEventType.OnTouchTap, this._onPreviewBtnClick, this);
        this._autoBtn.removeListener(BtnEventType.OnTouchTap, this._onAutoBtnClick, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.rewViewClose, this);

        this.conver_btn.removeListener(BtnEventType.OnTouchEnd, this._onConverBtnTouchEndHandler, this);
        let eleCfg = ActivityElementLO.get(this.code);
        let converCode = JSON.parse(eleCfg.element);
        if (converCode && ActivityModule.Ins.getData(converCode)) {
            NoticeMgr.Ins.removeNoticeListener(NoticeType.ALL_ACTIVITY[converCode]);
        }


    }

    private _initSnowPack() {
        let info = this.info;
        let data = this.data;

        let config = info.config;
        config && config[10].forEach(item => {
            if (!this._packLevelEff2Config[item[0]]) {
                this._packLevelEff2Config[item[0]] = item;
            }
        })
        config && config[1].forEach(v => {
            if (!this._snowManLevelEff2Config[v[0]]) {
                this._snowManLevelEff2Config[v[0]] = v;
            }
        })

        let packLevel = data.placeLevel;
        let cur_pack_config = this._packLevelEff2Config[packLevel];

        this._rowCount = cur_pack_config[4][0];
        this._colCount = cur_pack_config[4][1];
        this._allCount = this._rowCount * this._colCount;
        this._snowManItems = [];
        this._snowManPileItems = [];

        for (let i = 0; i < this._allCount; i++) {
            let index = i;
            let pos = this.getPosByIndex(index);
            let snowMan = this._gp_snowMan.children[index];
            if (!snowMan) {
                snowMan = cc.instantiate(this._gp_snowMan.children[0]);
                this._gp_snowMan.addChild(snowMan);
            }
            this._snowManItems.push(snowMan);

            let snowManPile = this._gp_snowMan_pile.children[index];
            if (!snowManPile) {
                snowManPile = cc.instantiate(this._gp_snowMan_pile.children[0]);
                this._gp_snowMan_pile.addChild(snowManPile);
            }
            snowMan.x = snowManPile.x = pos[0];
            snowMan.y = snowManPile.y = pos[1];
            this._snowManPileItems.push(snowManPile);
        }
        this._gp_snowMan.x = this._gp_snowMan_pile.x = -(this._snowHorGap * this._colCount) / 2
    }

    private _initSnowTop() {
        let data = this.data;

        let packLevel = data.placeLevel;
        let cur_pack_config = this._packLevelEff2Config[packLevel];
        this._lb_snowback_class.string = i18n(`雪场Lv.${cur_pack_config[0]}`);
        this._lb_snowback_target.string = i18n(`雪场目标:${cur_pack_config[3]}级雪人`);
        this._snowMan_model.source = `activity/ui/249/ui/sdj_icon_xueren${cur_pack_config[3]}.png`;
        let rewardData: IEntityData = {
            type: cur_pack_config[2][0][0],
            code: cur_pack_config[2][0][1],
            num: cur_pack_config[2][0][2]
        };
        let loader = EntityDataLoader.Ins.getDataLoader(rewardData);
        this._baseItem.data = loader;
        this._baseItem.frame.node.active = false;
        this._baseItem.touchEnable = false;

        this._gp_reward_show.active = false;
    }

    private _initPerform() {
        let data = this.data;
        if (ActView249Game.Ins.isShowEffect) {
            this._gp_reward_show.active = true;

            let cur_pack_config = this._packLevelEff2Config[data.placeLevel];
            let rewardData: IEntityData = {
                type: cur_pack_config[2][0][0],
                code: cur_pack_config[2][0][1],
                num: cur_pack_config[2][0][2]
            }
            let loader = EntityDataLoader.Ins.getDataLoader(rewardData);
            this._reward_show.data = loader;
            this._reward_show.frame.node.active = false;
            this._reward_show.touchEnable = false;

            this._gp_spine_2.node.active = true;
            this._gp_spine_2.source = `activity/ui/249/spine/ui_xuechang_4.1`;
            this._gp_spine_2.play("ui_xuechang_4.1", false, true);
            this._gp_spine_1.node.active = true;
            this._gp_spine_1.source = `activity/ui/249/spine/ui_xuechang_4.2`;
            this._gp_spine_1.play("ui_xuechang_4.2", false, true);
            this._gp_spine_1.setCompleteListener(() => {
                this._gp_reward_show.active = false;
                this._gp_spine_1.node.active = false;
                this._gp_spine_2.node.active = false;
                this._gp_spine_1.setCompleteListener(null);
                this._gp_spine_2.setCompleteListener(null);
                this._gp_touch.active = false;
                this._autoBtn.enabled = true;
            })
            ActView249Game.Ins.isShowEffect = false;
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, true)
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW_LIST, true)
            this._blockSafeTimer = setTimeout(() => {
                clearTimeout(this._blockSafeTimer)
                ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW, false)
                ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.BLOCkVIEW_LIST, false)
            }, 3000);
        }
    }

    updateView(args?: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }

        this._initPerform();

        this._allCount = this._rowCount * this._colCount;
        for (let i = 0; i < this._allCount; i++) {
            let land = this.getInfoByIndex(i);
            let level = land[1];
            let lastTime = land[2]

            let currentConfig = this._packLevelEff2Config[data.placeLevel];
            if (currentConfig[3] == level) {
                this._standardIndex = i;
                if (data.targeted && !(data.targeted instanceof Array)) {
                    data.targeted = [];
                }
                if (data.targeted && data.targeted.indexOf(data.placeLevel) == -1) {
                    ActView249Game.Ins.isOpenAuto = false;
                    this._updateAutoBtnStatus();
                    this._updateAuto();
                    if (UIMgr.Ins.getTopView(UILayerType.View).name != "ActView249Reward") {
                        UIMgr.Ins.open(ActView249Reward, UILayerType.View, { activityCode: this.code });
                    }
                }
            }

            let pos = this.getPosByIndex(i);
            this._snowManItems[i].x = pos[0];
            this._snowManItems[i].y = pos[1];
            this._snowManPileItems[i].x = pos[0];
            this._snowManPileItems[i].y = pos[1];

            let snowData: ISnowManCompData = {
                index: i,
                level: level,
                lastTime: lastTime
            }
            this._snowManItems[i].getComponent(SnowManComp).updateData(snowData);
            this._snowManPileItems[i].getComponent(SnowManPileComp).updateData(snowData);
        }
        this._gp_snowMan.children.sort((a: any, b: any) => {
            return a.getComponent(SnowManComp).data.index - b.getComponent(SnowManComp).data.index
        });
        this._updateAuto();
        this.score_lb.string = `我的积分：${this.data.score || 0}`;
    }

    getPosByIndex(index: number) {
        let row = Math.floor(index / this._colCount);
        let col = index % this._colCount;
        return [col * this._snowHorGap, -(row * this._snowVerGap)]
    }

    getInfoByIndex(i) {
        let data = this.data;
        let landInfo = data.landInfo;
        for (let index in landInfo) {
            let item = landInfo[index];
            if (item) {
                let pos = item[0];
                if (pos == i + 1) return item
            }
        }
        return [i + 1, 0, 0];
    }

    private _onTouchBegin(e: cc.Event.EventTouch) {
        if (this._inComposite) {
            PopMgr.Ins.show(i18n("合成中"));
            return;
        }
        if (this._inPaint) {
            MsgUtils.Ins.show(i18n("堆雪人中"));
            return;
        }
        let local = e.getLocation();
        let nodeLocal = this._gp_snowMan.convertToNodeSpaceAR(local);
        let index = this.getSnowManIndexByPos(nodeLocal.x, nodeLocal.y);
        if (index >= 0) {
            let item = this._snowManItems[index].getComponent(SnowManComp);
            if (item.data.level == 0) {
                this._plant(index, item);
                return;
            }
            this._currentIndex = index;
            this._curSelectSnowMan = this._snowManItems[index].getComponent(SnowManComp);
            this._curSelectSnowMan.node.x = nodeLocal.x - this._snowManWidth / 2;
            this._curSelectSnowMan.node.y = nodeLocal.y + this._snowManHeight / 2;
        }
    }

    private _onTouchMove(e: cc.Event.EventTouch) {
        if (this._curSelectSnowMan) {
            let nodeLocal = this._gp_snowMan.convertToNodeSpaceAR(e.getLocation());
            this._curSelectSnowMan.node.x = nodeLocal.x - this._snowManWidth / 2;
            this._curSelectSnowMan.node.y = nodeLocal.y + this._snowManHeight / 2;
        }
    }

    private _onTouchEnd(e: cc.Event.EventTouch) {
        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        let targetConfig = this._packLevelEff2Config[data.placeLevel];
        if (this._curSelectSnowMan) {
            let nodeLocal = this._gp_snowMan.convertToNodeSpaceAR(e.getLocation());
            let index = this.getSnowManIndexByPos(nodeLocal.x, nodeLocal.y);
            let cur_data = this._curSelectSnowMan.data;
            if (index >= 0) {
                this._targetIndex = index;
                let next_data = this._snowManItems[index].getComponent(SnowManComp).data;
                if (next_data.level == cur_data.level) {
                    if (index == cur_data.index) {
                        //同一个格子
                        let pos = this.getPosByIndex(cur_data.index);
                        this._curSelectSnowMan.node.x = pos[0];
                        this._curSelectSnowMan.node.y = pos[1];
                    } else {
                        if (next_data.level != targetConfig[3] || cur_data.level != targetConfig[3]) {
                            this._inComposite = true;

                            let pos = this.getPosByIndex(index);
                            this._curSelectSnowMan.node.x = pos[0];
                            this._curSelectSnowMan.node.y = pos[1];

                            ActivityModule.Ins.doCommonOperation({
                                code: info.code,
                                jsonArgs: JSON.stringify({ id: 2, num: 0, info: [index + 1, cur_data.index + 1] })
                            })
                        } else {
                            let pos = this.getPosByIndex(cur_data.index);
                            this._curSelectSnowMan.node.x = pos[0];
                            this._curSelectSnowMan.node.y = pos[1];
                        }
                    }
                } else {
                    let pos = this.getPosByIndex(cur_data.index);
                    this._curSelectSnowMan.node.x = pos[0];
                    this._curSelectSnowMan.node.y = pos[1];
                    MsgUtils.Ins.show(i18n("相同等级的雪人才可合成"));
                }
            } else {
                let pos = this.getPosByIndex(cur_data.index);
                this._curSelectSnowMan.node.x = pos[0];
                this._curSelectSnowMan.node.y = pos[1];
            }
        }
        this._gp_snowMan.children.sort((a: any, b: any) => {
            return a.getComponent(SnowManComp).data.index - b.getComponent(SnowManComp).data.index
        });
        this._curSelectSnowMan = undefined;
    }

    private getSnowManIndexByPos(localX, localY) {
        let col = Math.floor(localX / this._snowHorGap);
        let row = Math.floor(Math.abs(localY) / this._snowVerGap);
        if (col >= 0 && col < this._colCount && row >= 0 && row < this._rowCount) {
            let dx = localX - col * this._snowHorGap
            let dy = Math.abs(localY) - row * this._snowVerGap
            if (dx >= 0 && dx <= this._snowManWidth && dy >= 0 && dy <= this._snowManHeight) {
                return row * this._colCount + col
            }
        }
        return -1;
    }

    private _plant(index, item, cb?) {
        let info = this.info;
        let data = this.data;
        if (!info || !data) return;

        let config = info.config;
        if (EntityDataLoader.Ins.checkEnough(config[0], false)) {
            let list = [];
            this._inPaint = true;

            let tem_dir = [];
            let snowMan = item;
            let level = snowMan.data.level;
            if (level == 0) {
                list.push(index + 1);
                tem_dir.push(index);
                this.playEffect(`ui_xuechang_5`, tem_dir, () => {
                    ActivityModule.Ins.doCommonOperation({
                        code: info.code,
                        jsonArgs: JSON.stringify({ id: 1, num: 0, info: list })
                    })
                })
            }
        } else {
            MsgUtils.Ins.show(i18n(`道具不足`));
        }
    }

    get canPlant() {
        let info = this.info;
        let data = this.data;
        if (!info || !data) return false;

        let config = info.config;
        let costs = config[0];

        let costData: IEntityData = {
            type: costs[0][0],
            code: costs[0][1],
            num: costs[0][2]
        }
        let loader = EntityDataLoader.Ins.getDataLoader(costData);
        let haveNum = loader && loader.hasNum || 0

        let landInfo = data.landInfo
        let count1 = Math.floor(haveNum / costs[0][2])
        let count2 = 0
        for (let i = 0; i < this._allCount; i++) {
            let level = this.getInfoByIndex(i)[1]
            if (level == 0) count2++
        }

        let count = count1 < count2 ? count1 : count2
        return count > 0
    }

    public onDataUpdate(source: any, args: any[]) {
        this._onDataUpdate(source, args);
    }

    private async _onDataUpdate(source: any, args: any[]) {
        let code = args[0];
        if (code == this.code) {
            // this.updateView({ activityCode: code });
        }
    }

    public commonOperationHandle(source: any, args: any[]) {
        this._commonOperationHandle(source, args);
    }

    private playEffect(effectName, index, cb) {
        if (typeof index == "number") {
            let pileItem = this._snowManPileItems[index].getComponent(SnowManPileComp);
            (pileItem.pile_spine as GameSpine).node.active = true;
            if ((pileItem.pile_spine as GameSpine).source != `activity/ui/249/spine/${effectName}`) {
                (pileItem.pile_spine as GameSpine).source = `activity/ui/249/spine/${effectName}`;
            }

            (pileItem.pile_spine as GameSpine).play(effectName, false, true);
            (pileItem.pile_spine as GameSpine).setCompleteListener(() => {
                cb && cb();
                (pileItem.pile_spine as GameSpine).node.active = false;
                (pileItem.pile_spine as GameSpine).setCompleteListener(undefined);
            });
        } else {
            for (let i = 0; i < index.length; i++) {
                if (Number(i) == index.length - 1) {
                    let item = index[i];
                    let snowMan = this._snowManItems[item].getComponent(SnowManComp);
                    let pileItem = this._snowManPileItems[item].getComponent(SnowManPileComp);
                    (pileItem.pile_spine as GameSpine).node.active = true;
                    if ((pileItem.pile_spine as GameSpine).source != `activity/ui/249/spine/${effectName}`) {
                        (pileItem.pile_spine as GameSpine).source = `activity/ui/249/spine/${effectName}`;
                    }
                    (pileItem.pile_spine as GameSpine).play(effectName, false, true);
                    (pileItem.pile_spine as GameSpine).setCompleteListener(() => {
                        cb && cb();
                        (pileItem.pile_spine as GameSpine).node.active = false;
                        (pileItem.pile_spine as GameSpine).setCompleteListener(undefined);
                    });
                } else {
                    let item = index[i];
                    let pileItem = this._snowManPileItems[item].getComponent(SnowManPileComp);
                    (pileItem.pile_spine as GameSpine).node.active = true;
                    if ((pileItem.pile_spine as GameSpine).source != `activity/ui/249/spine/${effectName}`) {
                        (pileItem.pile_spine as GameSpine).source = `activity/ui/249/spine/${effectName}`;
                    }
                    (pileItem.pile_spine as GameSpine).play(effectName, false, true);
                    (pileItem.pile_spine as GameSpine).setCompleteListener(() => {
                        (pileItem.pile_spine as GameSpine).node.active = false;
                        (pileItem.pile_spine as GameSpine).setCompleteListener(undefined);
                    });
                }

            }
        }
    }

    private _addEffect(index, source, begin, end1, end2, cb) {
        let item = this._snowManItems[index].getComponent(SnowManComp);
        item.img_float.node.active = true;
        item.img_float.source = ResPathUtils.getShuzhiPath(source);
        item.img_float.node.x = begin[0];
        item.img_float.node.y = begin[1];
        item.img_float.node.scaleX = item.img_float.node.scaleY = begin[2];
        cc.tween(item.img_float.node).to(0.5, { scaleX: end1[2] || 1, scaleY: end1[2], x: end1[0], y: end1[1] })
            .to(0.3, { y: end1[1] - 4 })
            .to(0.3, { y: end1[1] + 4 })
            .to(0.3, { y: end1[1] - 4 })
            .to(0.3, { y: end1[1] + 4 })
            .to(1, { x: end2[0], y: end2[1] }).call(() => {
                cb && cb();
                item.img_float.node.x = begin[0];
                item.img_float.node.y = begin[1];
                item.img_float.node.active = false;
            }).start();
    }

    private _addEffect2(index, begin, end1, cb) {
        let item = this._snowManItems[index].getComponent(SnowManComp);
        let cur_info = this.getInfoByIndex(index);
        let cur_config = this._snowManLevelEff2Config[cur_info[1]];
        if (cur_config) {
            item.lb_float.node.active = true;
            item.lb_float.node.opacity = 0;
            item.lb_float.string = cur_config[2] > 0 ? i18n(`+${cur_config[2]}积分`) : "";
            item.lb_float.node.x = begin[0];
            item.lb_float.node.y = begin[1];
            item.lb_float.node.scaleX = item.lb_float.node.scaleY = begin[2];
            if (cur_config[2] > 0) {
                cc.tween(item.lb_float.node).to(0.5, { opacity: 255, scaleX: end1[2] || 1, scaleY: end1[2], x: end1[0], y: end1[1] })
                    .to(0.3, { y: end1[1] - 4 })
                    .to(0.3, { y: end1[1] + 4 })
                    .to(0.3, { y: end1[1] - 4 })
                    .to(0.3, { y: end1[1] + 4, opacity: 0 }).call(() => {
                        cb && cb();
                        item.lb_float.node.x = begin[0];
                        item.lb_float.node.y = begin[1];
                        item.lb_float.node.active = false;
                    }).start();
            } else {
                cb && cb();
                item.lb_float.node.x = begin[0];
                item.lb_float.node.y = begin[1];
                item.lb_float.node.active = false;
            }

        }

    }

    private async _commonOperationHandle(source: any, args: any[]) {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数");
            return
        }
        let code = args[0][0].code;
        if (!code || code != this.info.code) return;
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1];
        let data = JSON.parse(s2c.info);
        let params = JSON.parse(args[0][0].jsonArgs);
        switch (params.id) {
            case 1:
                ActivityModule.Ins.setData(code, data);
                this._inPaint = false;

                if (data.landInfo && !(data.landInfo instanceof Array)) {
                    data.landInfo = [];
                }

                data?.landInfo && data?.landInfo.forEach(v => {
                    let land = v;
                    let id = land[0];
                    let level = land[1];
                    let lastTime = land[2];
                    let snowData: ISnowManCompData = {
                        index: id - 1,
                        level: level,
                        lastTime: lastTime
                    };
                    let pos = this.getPosByIndex(id - 1);
                    let item1 = this._snowManItems[id - 1].getComponent(SnowManComp);
                    if (item1) {
                        item1.node.x = pos[0];
                        item1.node.y = pos[1];
                        item1.updateData(snowData);
                    }

                    this._snowManPileItems[id - 1].getComponent(SnowManPileComp).updateData(snowData);
                })
                let count = 0;
                for (let i = 0; i < this._allCount; i++) {
                    let level = this.getInfoByIndex(i)[1];
                    if (level == 0) count++;
                }
                if (count == 0 && ActView249Game.Ins.autoStatus == 1) {
                    ActView249Game.Ins.autoStatus = 2
                    this._updateAuto();
                } else {
                    if (ActView249Game.Ins.autoStatus != 0) {
                        ActView249Game.Ins.autoStatus = 1
                        this._updateAuto();
                    }
                }

                EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
                break;
            case 2:
                ActivityModule.Ins.setData(code, data);

                let func = () => {
                    if (this._currentIndex) {
                        let currentLand = this.getInfoByIndex(this._currentIndex);
                        let currentLevel = currentLand[1];
                        let currentLastTime = currentLand[2];
                        let currentSnowData: ISnowManCompData = {
                            index: this._currentIndex,
                            level: currentLevel,
                            lastTime: currentLastTime
                        };
                        let pos1 = this.getPosByIndex(this._currentIndex);
                        this._snowManItems[this._currentIndex].getComponent(SnowManComp).node.x = pos1[0];
                        this._snowManItems[this._currentIndex].getComponent(SnowManComp).node.y = pos1[1];
                        this._snowManItems[this._currentIndex].getComponent(SnowManComp).updateData(currentSnowData);
                        this._snowManPileItems[this._currentIndex].getComponent(SnowManPileComp).updateData(currentSnowData);
                    }

                    if (this._targetIndex != undefined) {
                        let targetLand = this.getInfoByIndex(this._targetIndex);
                        let targetLevel = targetLand[1];
                        let targetLastTime = targetLand[2];
                        let targetSnowData: ISnowManCompData = {
                            index: this._targetIndex,
                            level: targetLevel,
                            lastTime: targetLastTime
                        };

                        let currentConfig = this._packLevelEff2Config[data.placeLevel];
                        if (currentConfig[3] == targetLevel) {
                            ActView249Game.Ins.isOpenAuto = false;
                            ActView249Game.Ins.autoStatus = 0;
                        }

                        let pos2 = this.getPosByIndex(this._targetIndex);
                        this._snowManItems[this._targetIndex].getComponent(SnowManComp).node.x = pos2[0];
                        this._snowManItems[this._targetIndex].getComponent(SnowManComp).node.y = pos2[1];
                        this._snowManItems[this._targetIndex].getComponent(SnowManComp).updateData(targetSnowData);
                        this._snowManPileItems[this._targetIndex].getComponent(SnowManPileComp).updateData(targetSnowData);

                        this._addEffect2(this._targetIndex, [67.5, -56.5, 0.4], [67.5, -56.5, 0.8], () => {
                            this._inComposite = false;

                            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
                            this._currentIndex = undefined;
                            this._targetIndex = undefined;
                        });
                    }
                }

                if (this._currentIndex != undefined) {
                    let initSnowMan = this._snowManItems[this._currentIndex].getComponent(SnowManComp);
                    let initSnowManPile = this._snowManPileItems[this._currentIndex].getComponent(SnowManPileComp);
                    initSnowMan.data.level = initSnowManPile.data.level = 0;
                    initSnowMan.refresh();
                    initSnowManPile.refresh();
                }

                if (this._targetIndex!= undefined) {
                    let targetSnowMan = this._snowManItems[this._targetIndex].getComponent(SnowManComp);
                    let targetSnowManPile = this._snowManPileItems[this._targetIndex].getComponent(SnowManPileComp);
                    targetSnowMan.data.level = targetSnowManPile.data.level = 0;
                    targetSnowMan.refresh();
                    targetSnowManPile.refresh();
                    this.playEffect("ui_xuechang_5", this._targetIndex, func.bind(this));
                }

                break;
            case 3:
                ActivityModule.Ins.setData(code, data);
                // ActView249Game.Ins.isOpenStandard = false;
                ActView249Game.Ins.pos_list.forEach((p, p_index) => {
                    this.moveSnowMan(p[1] - 1, p[0] - 1, () => {
                        let currentLand = this.getInfoByIndex(p[0] - 1);
                        let currentLevel = currentLand[1];
                        let currentLastTime = currentLand[2];
                        let currentSnowData: ISnowManCompData = {
                            index: p[0] - 1,
                            level: currentLevel,
                            lastTime: currentLastTime
                        };

                        let targetLand = this.getInfoByIndex(p[1] - 1);
                        let targetLevel = targetLand[1];
                        let targetLastTime = targetLand[2];
                        let targetSnowData: ISnowManCompData = {
                            index: p[1] - 1,
                            level: targetLevel,
                            lastTime: targetLastTime
                        };

                        let currentConfig = this._packLevelEff2Config[data.placeLevel];
                        if (currentConfig[3] == currentLevel) {
                            this._standardIndex = p[0] - 1;
                            if (data.targeted && !(data.targeted instanceof Array)) {
                                data.targeted = [];
                            }
                            if (data.targeted && data.targeted.indexOf(data.placeLevel) == -1) {
                                // ActView249Game.Ins.isOpenStandard = true;
                                ActView249Game.Ins.isOpenAuto = false;
                                this._updateAutoBtnStatus();
                                this._updateAuto();
                                if (UIMgr.Ins.getTopView(UILayerType.View).name != "ActView249Reward") {
                                    UIMgr.Ins.open(ActView249Reward, UILayerType.View, { activityCode: this.code });
                                }
                            }

                        }

                        // let pos1 = this.getPosByIndex(p[0] - 1);
                        // this._snowManItems[p[0] - 1].getComponent(SnowManComp).node.x = pos1[0];
                        // this._snowManItems[p[0] - 1].getComponent(SnowManComp).node.y = pos1[1];
                        this._snowManItems[p[0] - 1].getComponent(SnowManComp).updateData(currentSnowData);
                        this._snowManPileItems[p[0] - 1].getComponent(SnowManPileComp).updateData(currentSnowData);

                        // let pos2 = this.getPosByIndex(p[1] - 1);
                        // this._snowManItems[p[1] - 1].getComponent(SnowManComp).node.x = pos2[0];
                        // this._snowManItems[p[1] - 1].getComponent(SnowManComp).node.y = pos2[1];
                        this._snowManItems[p[1] - 1].getComponent(SnowManComp).updateData(targetSnowData);
                        this._snowManPileItems[p[1] - 1].getComponent(SnowManPileComp).updateData(targetSnowData);
                        let func = () => {
                            this._timer2 = setTimeout(() => {
                                this._inComposite = false;
                                if (ActView249Game.Ins.autoStatus == 2) {
                                    if (this.canPlant) {
                                        //能种就种
                                        ActView249Game.Ins.autoStatus = 1
                                        this._updateAuto();
                                    } else {
                                        let pos_list = this.getCompositePosList()
                                        if (pos_list.length > 0) {
                                            //不能种但还能合
                                            ActView249Game.Ins.autoStatus = 2
                                            this._updateAuto();
                                        } else {
                                            ActView249Game.Ins.isOpenAuto = false;
                                            this._updateAutoBtnStatus();
                                            this._updateAuto();
                                        }
                                    }
                                }
                            }, 1500);

                            if (p_index != 0) return;
                            
                            let tempList = new RewardList();
                            s2c.clientReward?.items?.forEach(vo => {
                                let loaderInfo = EntityDataLoader.Ins.getDataLoader({ type: vo.type, code: vo.code, num: vo.num });
                                if (loaderInfo) {
                                    tempList.addEntity(loaderInfo);
                                }
                            })
                            if (tempList.length > 0) {
                                let viewData: ICommonRewardData = {
                                    entityList: tempList,
                                    autoCloseConfig: {
                                        autoClose: true,
                                        countdownTime: 1
                                    }
                                }
                                
                                UIMgr.Ins.open(CommonRewardView, UILayerType.View, viewData);
                            }

                            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, false);
                        }
                        this._addEffect2(p[0] - 1, [67.5, -56.5, 0.4], [67.5, -56.5, 0.8], func.bind(this));
                    })
                })
                break;
            case 6:
                this._finishStandardReward(data, s2c);
                break;
        }

        this.score_lb.string = `我的积分：${this.data.score || 0}`;
    }

    private _finishStandardReward(data, s2c) {
        this._gp_touch.active = true;
        this._autoBtn.enabled = false;
        let item = this._snowManItems[this._standardIndex].getComponent(SnowManComp);
        let itemPile = this._snowManPileItems[this._standardIndex].getComponent(SnowManPileComp);
        item.data.level = itemPile.data.level = 0;
        item.refresh();
        itemPile.refresh();
        // ActView249Game.Ins.isOpenStandard = false;
        let func1 = () => {
            (item.gp_spine as GameSpine).source = `activity/ui/249/spine/ui_xuechang_6`;
            (item.gp_spine as GameSpine).setCompleteListener(() => {
                (item.gp_spine as GameSpine).node.active = false;
                (item.gp_spine as GameSpine).setCompleteListener(null);
                let x = item.img_float.node.x;
                let y = item.img_float.node.y;
                let centerLocal = this._snowMan_model.node.convertToWorldSpaceAR(cc.v2(0, 0));
                let nodeLocal = item.node.convertToNodeSpaceAR(centerLocal);
                this._addEffect(this._standardIndex, "common_icon_xuehua", [x, y, 0.4], [x, y, 0.8], [nodeLocal.x, Math.abs(nodeLocal.y)], () => {
                    this._center_spine.node.active = true;
                    this._center_spine.source = `activity/ui/249/spine/ui_xuechang_3`;
                    this._center_spine.play("ui_xuechang_3", false, true);
                    this._center_spine.setCompleteListener(() => {
                        this._center_spine.node.active = false;
                        this._center_spine.setCompleteListener(null);
                        this._standardIndex = undefined;
                        ActView249Game.Ins.isShowEffect = true;
                        ActivityModule.Ins.setData(this.code, data);
                        this.initRunData();
                        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);

                    })
                })
            });
            (item.gp_spine as GameSpine).play("ui_xuechang_6", false, false);
        }
        (item.gp_spine as GameSpine).node.active = true;
        (item.gp_spine as GameSpine).source = `activity/ui/249/spine/ui_xuechang_2`;
        (item.gp_spine as GameSpine).setCompleteListener(func1.bind(this));
        (item.gp_spine as GameSpine).play("ui_xuechang_2", false, false);
    }

    rewViewClose() {
        this._inPaint = this._inComposite = false;
        this.updateView({ activityCode: this.code });
    }

    /**
     * 打开兑换界面
     */
    private _onConverBtnTouchEndHandler() {
        let eleCfg = ActivityElementLO.get(this.code);
        let converCode = JSON.parse(eleCfg.element);
        if (converCode && ActivityModule.Ins.getData(converCode)) {
            ActivityModule.Ins.openViewByCode(converCode);
        } else {
            PopMgr.Ins.show("找不到对应活动");
        }
    }

    public hide() {
        this._inComposite = false;
        this._inPaint = false;
        this._autoBtn.enabled = true;
        if (ActView249Game.Ins.isOpenAuto) {
            ActView249Game.Ins.start();
        }

        super.hide();
    }


}