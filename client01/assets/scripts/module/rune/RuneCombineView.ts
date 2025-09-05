/*
 * @Author: yg
 * @Date: 2023/06/19
 * @Description: 护身符合成界面
 */

import { ListView } from "../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { RuneLO } from "../../config/RuneLO";
import { HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { TimeMgr } from "../../extension/time/TimeMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { CombineRuneR_Rune_S2C, RuneCombineCostType_Rune_Enum } from "../../proxy/proto/RuneProto";
import { RuneProxy } from "../../proxy/proxy/RuneProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EntityDataParser } from "../common/entites/EntityDataParser";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";
import { EntityActionType } from "../common/entites/types/EntityActionType";
import { IRuneCombineCostItemCompData, RuneCombineCostItemComp } from "./RuneCombineCostItemComp";
import { IRuneCombineCostRuneSelectViewData, RuneCombineCostRuneSelectView } from "./RuneCombineCostRuneSelectView";
import { IRuneCombineCustomAttrItemData, RuneCombineCustomAttrItem } from "./RuneCombineCustomAttrItem";
import { IRuneCombineSelectViewData, RuneCombineSelectView } from "./RuneCombineSelectView";
import { RuneModule } from "./RuneModule";
import { RuneModuleEventType } from "./types/RuneModuleEventType";

export interface IRuneCompbineViewData {
    
}

const MaxCostRuneNum = 3;

@RefClass
export class RuneCombineView extends BasePanel {
    private _costRuneItem1: RuneCombineCostItemComp;
    private _costRuneItem2: RuneCombineCostItemComp;
    private _costRuneItem3: RuneCombineCostItemComp;
    private _combineItemIcon: GameSprite;
    private _combineItemLevel: GameLabel;
    private _combineItemNum: GameLabel;
    private _basicEmptyTips: GameLabel;
    private _basicAttrList: ListView;
    private _customAttrList: ScrollerListComponent<IRuneCombineCustomAttrItemData>;
    private _combineBtn: ColorCostBtnComponent;
    private _helpBtn: GameButton;
    private _closeBtn: GameButton;
    private _combineItemGp: cc.Node;
    private _selectRuneBtn: GameButton;
    private _choosedEffect: GameSpine;
    private _combineSuccEffect: GameSpine;
    private _combineItemEffect: GameSpine;
    private _combineItemAddImg: GameSprite;
    private _costItemGp: cc.Node;
    private _costItemIcon: GameSprite;
    private _costItemCurNum: GameLabel;
    private _costItemNeedNum: GameLabel;

    private _curSelectRuneCode: number = 0;
    private _curSelectAttrId: number = -1;

    private _callCombine: boolean = false;
    private _timeOutTimer: number = 0;
    private _s2c: CombineRuneR_Rune_S2C;

    /**已选择的消耗护身符数据，这里假定每个位置只消耗一个护身符
     * 选择完以后要等下次切换要合成的护身符时才清除数据，对应uuid的护身符在消耗后可能已经不存在了，所以这里也要记录code(一个code可能对应多个uuid，显示只用code显示)
     */
    private _selectCostRuneInfoDic = new Dictionary<number, { uuid: string, code: number }>();

    public constructor() {
        super();
        this.skinName = "rune/prefabs/runeCombineView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._costRuneItem1 = this.ResBase.getComponent("costRuneItem1", RuneCombineCostItemComp);
        this._costRuneItem2 = this.ResBase.getComponent("costRuneItem2", RuneCombineCostItemComp);
        this._costRuneItem3 = this.ResBase.getComponent("costRuneItem3", RuneCombineCostItemComp);
        this._combineItemIcon = this.ResBase.getComponent("combineItemIcon", GameSprite);
        this._combineItemLevel = this.ResBase.getComponent("combineItemLevel", GameLabel);
        this._combineItemNum = this.ResBase.getComponent("combineItemNum", GameLabel);
        this._basicEmptyTips = this.ResBase.getComponent("basicEmptyTips", GameLabel);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);
        this._customAttrList = this.ResBase.getComponent("customAttrList", ScrollerListComponent);
        this._customAttrList.setItemComponent(RuneCombineCustomAttrItem);
        this._combineBtn = this.ResBase.getComponent("combineBtn", ColorCostBtnComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._combineItemGp = this.ResBase.getNode("combineItemGp");
        this._selectRuneBtn = this.ResBase.getComponent("selectRuneBtn", GameButton);
        this._choosedEffect = this.ResBase.getComponent("choosedEffect", GameSpine);
        this._combineSuccEffect = this.ResBase.getComponent("combineSuccEffect", GameSpine);
        this._combineItemEffect = this.ResBase.getComponent("combineItemEffect", GameSpine);
        this._combineItemAddImg = this.ResBase.getComponent("combineItemAddImg", GameSprite);
        this._costItemGp = this.ResBase.getNode("costItemGp");
        this._costItemIcon = this.ResBase.getComponent("costItemIcon", GameSprite);
        this._costItemCurNum = this.ResBase.getComponent("costItemCurNum", GameLabel);
        this._costItemNeedNum = this.ResBase.getComponent("costItemNeedNum", GameLabel);
    }

    public initRunData(args?: any): void {
        super.initRunData(args);
        RuneModule.Ins.dispatchEvent(RuneModuleEventType.EnterRuneCombineView);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._combineBtn.addListener(BtnEventType.OnTouchTap, this._onCombineBtnClick, this);
        this._selectRuneBtn.addListener(BtnEventType.OnTouchTap, this._onSelectRuneBtnClick, this);

        this._combineItemGp.on(cc.Node.EventType.TOUCH_END, this._onCombineItemGpClick, this);
        this._costItemGp.on(cc.Node.EventType.TOUCH_END, this._onCostItemGpClick, this);

        RuneModule.Ins.addListener(RuneModuleEventType.CombineRuneRResponse, this._onCombineRuneRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._combineBtn.removeListener(BtnEventType.OnTouchTap, this._onCombineBtnClick, this);
        this._selectRuneBtn.removeListener(BtnEventType.OnTouchTap, this._onSelectRuneBtnClick, this);

        this._combineItemGp.off(cc.Node.EventType.TOUCH_END, this._onCombineItemGpClick, this);
        this._costItemGp.off(cc.Node.EventType.TOUCH_END, this._onCostItemGpClick, this);

        RuneModule.Ins.removeListener(RuneModuleEventType.CombineRuneRResponse, this._onCombineRuneRResponse, this);
    }

    public updateView(arg?: IRuneCompbineViewData): void {
        super.updateView(arg);

        this._updateCurRuneCode(0);
        this._combineSuccEffect.node.active = false;

        let node = this._combineItemAddImg.node;
        cc.Tween.stopAllByTarget(node);
        UIUtils.blink(node, 1).start();
    }

    private _updateCurRuneCode(code: number): void {
        this._curSelectRuneCode = code;
        this._curSelectAttrId = -1;
        this._initSelectUuidDic();
        this._updateCostRuneItems();
        this._updateCombineItems();
        this._updateBasicAttrList();
        this._updateCustomAttrList();
        this._updateCombineBtn();
        this._updateChoosedEffect();
        this._updateCostItemGp();
    }

    private _initSelectUuidDic(): void {
        this._selectCostRuneInfoDic.clear();
        let costedNumMap: { [uuid: string]: number } = {};
        if (this._curSelectRuneCode) {
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let costRunes: [type: RuneCombineCostType_Rune_Enum, condition: number[]][] = JSON.parse(cfg.costsRune);
            for (let index = 0; index < MaxCostRuneNum; ++index) {
                let costRune = costRunes[index];
                // 固定消耗直接帮玩家填充uuid
                if (costRune[0] == RuneCombineCostType_Rune_Enum.Code) {
                    let needRuneCode = costRune[1][1];
                    let allRunes = RuneModule.Ins.runeList;
                    for (let i = 0; i < allRunes.length; ++i) {
                        let rune = allRunes.get(i);
                        if (!rune.heroUuid && rune.code == needRuneCode) {
                            let runeUuid = rune.uuid;
                            if (costedNumMap[runeUuid]== undefined) costedNumMap[runeUuid] = 0;
                            let surplusNum = rune.num - costedNumMap[runeUuid];
                            // 这里先认为消耗数量固定为1
                            if (surplusNum > 0) {
                                costedNumMap[runeUuid] += 1;
                                this._selectCostRuneInfoDic.add(index, { uuid: runeUuid, code: needRuneCode });
                                break;
                            }
                        }
                    }
                }
            }
        }
    }

    private _updateCostRuneItems(): void {
        if (this._curSelectRuneCode) {
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let costRunes: [type: RuneCombineCostType_Rune_Enum, condition: number[]][] = JSON.parse(cfg.costsRune);
            for (let i = 0; i < MaxCostRuneNum; ++i) {
                let costRune = costRunes[i];
                let selectedRuneCode = this._selectCostRuneInfoDic.getValue(i)?.code ?? 0;
                let fixNum  = 0;
                // 当多个位置选中同一个code时修正显示数量
                for (let j = 0; j < i; ++j) {
                    let tempCode = this._selectCostRuneInfoDic.getValue(j)?.code ?? 0;
                    if (tempCode == selectedRuneCode) {
                        fixNum -= 1;
                    }
                }
                let data: IRuneCombineCostItemCompData = {
                    index: i,
                    selectedRuneCode: selectedRuneCode,
                    fixNum: fixNum,
                    cost: costRune,
                    selectRuneCb: this._selectCostRune.bind(this),
                }
                this[`_costRuneItem${i + 1}`].data = data;
            }
        } else {
            for (let i = 0; i < MaxCostRuneNum; ++i) {
                let data: IRuneCombineCostItemCompData = {
                    index: i,
                }
                this[`_costRuneItem${i + 1}`].data = data;
            }
        }
    }

    private _selectCostRune(index: number, costCondition: [type: RuneCombineCostType_Rune_Enum, condition: number[]]): void {
        let selectedRuneMap: { [uuid: string]: number } = {};
        this._selectCostRuneInfoDic.foreach((tempIndex, selectRuneInfo) => {
            if (index != tempIndex) {
                let uuid = selectRuneInfo.uuid;
                if (!selectedRuneMap[uuid]) selectedRuneMap[uuid] = 0;
                selectedRuneMap[uuid] += 1;
            }
        })
        let param: IRuneCombineCostRuneSelectViewData = {
            costCondition: costCondition,
            selectedRuneMap: selectedRuneMap,
            confirmCb: (uuid) => {
                let rune = RuneModule.Ins.getRuneByUuid(uuid);
                if (rune) {
                    this._selectCostRuneInfoDic.add(index, { uuid: uuid, code: rune.code });
                    this._updateCostRuneItems();
                }
            }
        }
        UIMgr.Ins.open(RuneCombineCostRuneSelectView, UILayerType.View, param);
    }

    private _updateCombineItems(): void {
        if (this._curSelectRuneCode) {
            this._selectRuneBtn.node.active = true;

            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, this._curSelectRuneCode) as HeroRuneDataLoader;
            this._combineItemIcon.source = loader.icon;
            this._combineItemNum.string = `x${RuneModule.Ins.calculateCompoundNum(this._curSelectRuneCode)}`;
            this._combineItemLevel.string = HERO_RUNE_LEVEL[loader.level];
            this._combineItemEffect.source = loader.effectSource;
            if (loader.effectSource) {
                this._combineItemEffect.play(loader.effectAnim, true, false);
                // 特效里有等级文本
                this._combineItemLevel.string = '';
            }
        } else {
            this._selectRuneBtn.node.active = false;

            this._combineItemIcon.source = '';
            this._combineItemNum.string = '';
            this._combineItemLevel.string = '';
            this._combineItemEffect.source = '';
        }
    }

    private _updateBasicAttrList(): void {
        if (this._curSelectRuneCode) {
            this._basicAttrList.node.active = true;
            this._basicEmptyTips.node.active = false;

            let listData: IHeroAttrItemComponentData[] = [];
            let cfg = RuneLO.get(this._curSelectRuneCode);
            let attr: number[][] = JSON.parse(cfg.attr);
            attr.forEach((value, index) => {
                let type = value[0];
                let num = value[1];
                listData.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false, toFixed:2 });
            })
            this._basicAttrList.dataProvider = listData;
        } else {
            this._basicAttrList.node.active = false;
            this._basicEmptyTips.node.active = true;
        }
    }

    private _updateCustomAttrList(): void {
        if (this._curSelectRuneCode) {
            let listData: IRuneCombineCustomAttrItemData[] = [];
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let customAttrs: number[][] = JSON.parse(cfg.attrs);
            // if (this._curSelectAttrId == -1) {
            //     this._curSelectAttrId = customAttrs[0][0];
            // }
            customAttrs.forEach((attr) => {
                let id = attr[0];
                listData.push({
                    id: id,
                    selected: this._curSelectAttrId == id,
                    attrType: attr[1],
                    attrValue: attr[2],
                    onClick: this._onCustomAttrClick.bind(this)
                })
            })
            this._customAttrList.dataProvider = listData;
        } else {
            this._customAttrList.dataProvider = [];
        }
    }

    private _updateCombineBtn(): void {
        if (this._curSelectRuneCode) {
            this._combineBtn.node.active = true;
            this._combineBtn.cost = undefined;
        } else {
            this._combineBtn.node.active = false;
        }
    }

    private _updateChoosedEffect(): void {
        if (this._curSelectRuneCode) {
            this._choosedEffect.node.active = true;
            this._choosedEffect.source = 'rune/spine/combine/ui_fuwentubiao_faguang';
            this._choosedEffect.play('ui_fuwentubiao_faguang', true, false);
        } else {
            this._choosedEffect.node.active = false;
        }
    }

    private _updateCostItemGp(): void {
        if (this._curSelectRuneCode) {
            this._costItemGp.active = true;
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let cost: number[][] = JSON.parse(cfg.costs);
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
            this._costItemIcon.source = loader.icon;
            let haveNum = loader.hasNum;
            let needNum = cost[0][2];
            this._costItemCurNum.string = haveNum.toString();
            this._costItemCurNum.node.color = new cc.Color().fromHEX(`${haveNum >= needNum ? '#ffffff' : '#e60000'}`);
            this._costItemNeedNum.string = `/${needNum}`;
        } else {
            this._costItemGp.active = false;
        }
    }

    private _onCustomAttrClick(id: number): void {
        if (this._curSelectAttrId != id) {
            this._curSelectAttrId = id;
            this._updateCustomAttrList();
        }
    }

    private _onCombineRuneRResponse(target: RuneModule, args: any[]): void {
        this._clearTimeOutTimer();

        let s2c: CombineRuneR_Rune_S2C = args[0];
        if (!s2c) return;

        this._s2c = s2c;
        this._playCombineSuccEffect();
        this._updateCostItemGp();
    }

    private _playCombineSuccEffect(): void {
        this._combineSuccEffect.node.active = true;
        this._combineSuccEffect.source = 'rune/spine/ui_fuwen_huiju/ui_fuwen_huiju';
        this._combineSuccEffect.setCompleteListener(() => {
            this._combineSuccEffect.setCompleteListener(null);
            this._combineSuccEffect.node.active = false;
            this._callCombine = false;
            // todo：因为一个code可对应多个uuid，所以存在当前code可用，但是已选uuid不可用的情况，这里可能需要更新下已选uuid
            // 因为目前可选护身符都堆叠到一起了，所以可以暂时不处理这种情况，一个可行的简单方案是在选择消耗界面的列表里以uuid为单个item
            
            this._updateCostRuneItems();
            this._updateCombineItems();
            this._showReward();
        })
        this._combineSuccEffect.play('ui_fuwen_huiju', false, true);
    }

    private _showReward(): void {
        if (this._s2c) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._s2c.clientReward, undefined, true);
            this._s2c = null;
        }
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.RuneCombine,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onCombineBtnClick(): void {
        if (this._curSelectRuneCode) {
            if (this._callCombine) {
                // PopMgr.Ins.show('数据处理中，请稍候...');
                return;
            }
            if (this._curSelectAttrId == -1) {
                PopMgr.Ins.show('尚未选择属性，无法合成');
                return;
            }
            
            let combineNum = RuneModule.Ins.calculateCompoundNum(this._curSelectRuneCode);
            if (combineNum) {
                let costList = new List<string>();
                let costedMap: { [uuid: string]: number } = {};
                for (let i = 0; i < MaxCostRuneNum; ++i) {
                    let uuid = this._selectCostRuneInfoDic.getValue(i)?.uuid;
                    let rune = RuneModule.Ins.getRuneByUuid(uuid);
                    if (rune) {
                        if (costedMap[uuid] == undefined) costedMap[uuid] = 0;
                        let costedNum = costedMap[uuid];
                        if (rune.num > costedNum) {
                            costList.push(uuid);
                            costedMap[uuid] += 1;
                        } else {
                            break;
                        }
                    } else {
                        break;
                    }
                }
                if (costList.length == MaxCostRuneNum) {
                    this._clearTimeOutTimer();
                    this._timeOutTimer = TimeMgr.Ins.callLater(3, () => {
                        this._clearTimeOutTimer();
                        this._callCombine = false;
                    })
                    this._callCombine = true;
                    RuneProxy.Ins.CombineRuneRequest({ code: this._curSelectRuneCode, costs: costList, chosenAttr: this._curSelectAttrId });
                } else {
                    if (costList.length < MaxCostRuneNum) {
                        PopMgr.Ins.show('所选材料不足');
                    } else {
                        PopMgr.Ins.show('数据错误');
                    }
                }
            } else {
                PopMgr.Ins.show('材料不足');
            }
        } else {
            PopMgr.Ins.show('请先选择要合成的护身符');
        }
    }

    private _onSelectRuneBtnClick(): void {
        this._openSelectView();
    }

    private _onCombineItemGpClick(): void {
        this._openSelectView();
    }

    private _openSelectView(): void {
        let param: IRuneCombineSelectViewData = {
            confirmCb: this._updateCurRuneCode.bind(this)
        }
        UIMgr.Ins.open(RuneCombineSelectView, UILayerType.View, param);
    }

    private _onCostItemGpClick(): void {
        if (this._curSelectRuneCode) {
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let cost: number[][] = JSON.parse(cfg.costs);
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
            let node = this._costItemGp;
            let worldPos = node.convertToWorldSpaceAR(cc.Vec2.ZERO);
            loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, node.width, node.height));
        }
    }

    private _clearTimeOutTimer(): void {
        if (this._timeOutTimer) {
            TimeMgr.Ins.remove(this._timeOutTimer);
            this._timeOutTimer = 0;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._curSelectRuneCode = 0;
        this._curSelectAttrId = -1;
        this._clearTimeOutTimer();
        this._callCombine = false;
        this._showReward();
        this._combineSuccEffect.node.active = false;
        this._combineSuccEffect.setCompleteListener(null);
        this._selectCostRuneInfoDic.clear();
    }
}