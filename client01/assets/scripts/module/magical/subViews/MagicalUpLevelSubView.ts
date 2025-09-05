/*
 * @Author: yg
 * @Date: 2022/08/19
 * @Description: 武器升级子界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { MagicalLO } from "../../../config/MagicalLO";
import { MagicalUpgradeLO } from "../../../config/MagicalUpgradeLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { Mathf } from "../../../extension/basecore/Mathf";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EaseType } from "../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { Magical_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../../hero/items/HeroUpgradeAttrItem";
import { MagicalBigItem } from "../items/MagicalBigItem";
import { IMagicalUpLevelSubViewItemData, MagicalUpLevelSubViewItem } from "../items/MagicalUpLevelSubViewItem";
import { MagicalModule } from "../MagicalModule";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { MagicalUtil } from "../utils/MagicalUtil";

const UpLevelProxyMaxChooseNum = 100;

export interface IMagicalUpLevelSubViewData {
    magicalInfo: Magical_GameDef_S2C;
}

@RefClass
export class MagicalUpLevelSubView extends BaseView {
    private _basicAttrList: ListView;
    private _magicalList: ScrollerListComponent<IMagicalUpLevelSubViewItemData>;
    private _autoSelectBtn: CommonButtonComponent;
    private _upLevelBtn: CommonButtonComponent;
    private _expBar: cc.ProgressBar;
    private _curLevelTxt: cc.Label;
    private _upLevelTxt: cc.Label;
    private _curExpTxt: cc.Label;
    private _expBarTxt: cc.Label;
    private _magicalBigItem: MagicalBigItem;
    private _tipsBg: cc.Node;
    private _maxLevelTipsGroup: cc.Node;
    private _btnGroup: cc.Node;

    private _curUpLevel: number;
    private _curSelectExp: number;
    private _lastLevelNeedExp: number;
    private _curMagicalInfo: Magical_GameDef_S2C;

    private _isInAnim: boolean;

    private _chooseNumMap: { [uuid: string]: number } = {};

    private _isOnTouch: boolean;
    private _touchStartLocation: cc.Vec2;
    private _isLongClick: boolean;
    private _autoBtnTimer: number;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/subViews/magicalUpLevelSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroUpgradeAttrItem);
        this._magicalList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._magicalList.setItemComponent(MagicalUpLevelSubViewItem);
        this._autoSelectBtn = this.ResBase.getComponent("autoSelectBtn", CommonButtonComponent);
        this._upLevelBtn = this.ResBase.getComponent("upLevelBtn", CommonButtonComponent);
        this._expBar = this.ResBase.getComponent("expBar", cc.ProgressBar);
        this._curLevelTxt = this.ResBase.getComponent("curLevelTxt", cc.Label);
        this._upLevelTxt = this.ResBase.getComponent("upLevelTxt", cc.Label);
        this._curExpTxt = this.ResBase.getComponent("curExpTxt", cc.Label);
        this._expBarTxt = this.ResBase.getComponent("expBarTxt", cc.Label);
        this._magicalBigItem = this.ResBase.getComponent("magicalBigItem", MagicalBigItem);
        this._tipsBg = this.ResBase.getNode("tipsBg");
        this._maxLevelTipsGroup = this.ResBase.getNode("maxLevelTipsGroup");
        this._btnGroup = this.ResBase.getNode("btnGroup");
    }

    private _reset(): void {
        this._curUpLevel = 0;
        this._curSelectExp = 0;
        this._lastLevelNeedExp = 0;
        this._chooseNumMap = {};
        this._isInAnim = false;
    }

    protected addEvents(): void {
        super.addEvents();
        this._autoSelectBtn.node.on(cc.Node.EventType.TOUCH_START, this._onAutoBtnTouchStart, this);
        this._autoSelectBtn.node.on(cc.Node.EventType.TOUCH_MOVE, this._onAutoBtnTouchMove, this);
        this._autoSelectBtn.node.on(cc.Node.EventType.TOUCH_END, this._onAutoBtnTouchEnd, this);
        this._autoSelectBtn.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onAutoBtnTouchEnd, this);
        this._upLevelBtn.addListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);

        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._autoSelectBtn.node.off(cc.Node.EventType.TOUCH_START, this._onAutoBtnTouchStart, this);
        this._autoSelectBtn.node.off(cc.Node.EventType.TOUCH_MOVE, this._onAutoBtnTouchMove, this);
        this._autoSelectBtn.node.off(cc.Node.EventType.TOUCH_END, this._onAutoBtnTouchEnd, this);
        this._autoSelectBtn.node.off(cc.Node.EventType.TOUCH_CANCEL, this._onAutoBtnTouchEnd, this);
        this._upLevelBtn.removeListener(BtnEventType.OnTouchTap, this._onUpLevelBtnClick, this);

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdata, this);

        this._clearAutoBtnTimer();
    }

    public updateView(arg?: IMagicalUpLevelSubViewData): void {
        super.updateView(arg);

        this._reset();
        this._updateMagicalInfo(arg.magicalInfo.uuid);
        this._updateBasicAttrList();
        this._updateMagicalList();
        this._updateUpLevelInfo();
    }

    private _updateMagicalInfo(uuid: string): void {
        this._curMagicalInfo = MagicalModule.Ins.getMagical(uuid);
        this._magicalBigItem.data = { magicalInfo: this._curMagicalInfo };

        let isMax = MagicalUtil.isMagicalMaxLevel(this._curMagicalInfo);
        this._maxLevelTipsGroup.active = isMax;
        this._btnGroup.active = !isMax;
    }

    private _updateBasicAttrList(): void {
        let curCfg = MagicalUtil.getMagicalUpLevelCfg(this._curMagicalInfo.code, this._curMagicalInfo.level);
        let showInfo = this._getCurLevelShowInfo();
        let listData: IHeroUpgradeAttrItemData[] = [];
        let showRight = !MagicalUtil.isMagicalMaxLevel(this._curMagicalInfo);
        let namePosX = [-99, -227];
        let leftAttrPosX = [34, -49.5];
        listData.push({
            name: i18n("等级："),
            leftAttr: curCfg.level,
            rightAttr: showRight ? showInfo.curAttrLevelCfg.level : -1,
            showBackground: true,
            namePosX: showRight ? namePosX[1] : namePosX[0],
            leftAttrPosX: showRight ? leftAttrPosX[1] : leftAttrPosX[0]
        });
        let rightAttrs: number[][] = JSON.parse(showInfo.curAttrLevelCfg.attr);
        (JSON.parse(curCfg.attr) as number[][]).forEach((attr, index) => {
            let type = attr[0];
            listData.push({
                name: GeneralConfig.getAttrName(type) + '：',
                leftAttr: GeneralConfig.getAttrValue(type, attr[1], 0),
                leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                rightAttr: showRight ? GeneralConfig.getAttrValue(type, rightAttrs[index][1], 0) : -1,
                rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                showBackground: true,
                namePosX: showRight ? namePosX[1] : namePosX[0],
                leftAttrPosX: showRight ? leftAttrPosX[1] : leftAttrPosX[0]
            })
        })
        this._basicAttrList.dataProvider = listData;
    }

    private _updateMagicalList(): void {
        let isMax = MagicalUtil.isMagicalMaxLevel(this._curMagicalInfo);
        if (isMax) {
            this._magicalList.node.active = false;
            this._tipsBg.active = false;
        } else {
            this._magicalList.node.active = true;
            let curMagicalColor = MagicalLO.get(this._curMagicalInfo.code).color;
            let curMagicalUuid = this._curMagicalInfo.uuid;
            let listData: IMagicalUpLevelSubViewItemData[] = [];
            MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
                if (magical.uuid != curMagicalUuid) {
                    let cfg = MagicalLO.get(magical.code);
                    if (cfg.type != MagicalType_Magical_Enum.Star) {
                        listData.push({
                            index: 0,
                            magicalInfo: magical,
                            chooseNum: this._chooseNumMap[uuid] ?? 0,
                            locked: !magical.isInit || cfg.color > curMagicalColor || cfg.color > MagicalModule.Ins.MaxExpMagicalColoe || !!magical.heroUuid,
                            onChooseNumUpdate: this._onChooseNumUpdate.bind(this)
                        })
                    }
                }
            });
            listData.sort((a, b) => {
                let cfgA = MagicalLO.get(a.magicalInfo.code);
                let cfgB = MagicalLO.get(b.magicalInfo.code);
                if (a.locked != b.locked) return a.locked ? 1 : -1;
                if (cfgA.color != cfgB.color) return cfgA.color - cfgB.color;
                if (a.magicalInfo.starLevel != b.magicalInfo.starLevel) return a.magicalInfo.starLevel - b.magicalInfo.starLevel;
                if (a.magicalInfo.level != b.magicalInfo.level) return a.magicalInfo.level - b.magicalInfo.level;
                return cfgA.code - cfgB.code;
            })
            listData.forEach((data, index) => data.index = index);
            this._magicalList.dataProvider = listData;
            this._tipsBg.active = listData.length > 0;
            this._btnGroup.active = listData.length > 0;
        }
    }

    private _updateUpLevelInfo(): void {
        let isMax = MagicalUtil.isMagicalMaxLevel(this._curMagicalInfo);
        this._upLevelTxt.node.active = !isMax;
        this._curExpTxt.node.active = !isMax;
        this._expBarTxt.node.active = !isMax;

        this._curLevelTxt.string = this._curMagicalInfo.level.toString();
        this._upLevelTxt.string = this._curUpLevel > 0 ? `+${this._curUpLevel}` : '';
        this._curExpTxt.string = this._curSelectExp > 0 ? this._curSelectExp.toString() : '';
        // 显示提升到对应等级后进度
        let info = this._getCurLevelShowInfo();
        if (info.curBarExp == 0 && this._curUpLevel > 0) {
            let lastLevelCfg = MagicalUtil.getMagicalUpLevelCfg(this._curMagicalInfo.code, info.curBarLevelCfg.level - 1);
            this._expBarTxt.string = `${lastLevelCfg.exp}/${lastLevelCfg.exp}`;
            this._expBar.progress = 1;
        } else {
            this._expBarTxt.string = `${info.curBarExp}/${info.curBarLevelCfg.exp}`;
            this._expBar.progress = isMax ? 1 : (info.curBarExp / info.curBarLevelCfg.exp);
        }
    }

    private _getCurLevelShowInfo(): { curBarExp: number, curBarLevelCfg: MagicalUpgradeLO, curAttrLevelCfg: MagicalUpgradeLO } {
        let magical = this._curMagicalInfo;
        let curMagicalExp = magical.exp ?? 0;
        let maxLevel = MagicalUtil.getMagicalMaxLevel(magical.code);
        let barCfg = MagicalUtil.getMagicalUpLevelCfg(magical.code, Math.min(magical.level + this._curUpLevel + 1, maxLevel));
        let attrCfg = MagicalUtil.getMagicalUpLevelCfg(magical.code, Math.min(magical.level + this._curUpLevel, maxLevel));
        return {
            curBarExp: this._curSelectExp + curMagicalExp - this._lastLevelNeedExp,
            curBarLevelCfg: barCfg,
            curAttrLevelCfg: attrCfg
        }
    }

    private _doUpLevelTxtAnim(): void {
        let node = this._upLevelTxt.node;
        cc.Tween.stopAllByTarget(node);
        cc.tween(node)
            .set({ scale: 1 })
            .to(0.1, { scale: 1.2 }, EaseUtils.GetEaseData(EaseType.OutBack))
            .to(0.4, { scale: 1 }, EaseUtils.GetEaseData(EaseType.OutBack))
            .start()
    }

    private _doLevelBarAnim(starProgress: number, upLevel: number, endProgress: number, ignoreEnd: boolean, endCb?: () => any): void {
        if (upLevel < 0) return;
        this._isInAnim = true;

        starProgress = Mathf.clamp(starProgress, 0, 1);
        endProgress = Mathf.clamp(endProgress, 0, 1);
        cc.Tween.stopAllByTarget(this._expBar);
        let time = 0.5;
        let firstTweenTargetProgress = upLevel == 0 ? endProgress : 1;
        let ease = EaseUtils.GetEaseData(EaseType.Linear);
        let tween = cc.tween(this._expBar)
            .set({ progress: starProgress })
            .to(time * (firstTweenTargetProgress - starProgress), { progress: firstTweenTargetProgress }, ease)
        if (upLevel > 1) {
            tween.repeat(upLevel - 1, cc.tween().sequence(cc.tween().set({ progress: 0 }), cc.tween().to(time, { progress: 1 }, ease)));
        }
        if (!ignoreEnd && upLevel > 0) {
            tween.set({ progress: 0 });
            if (endProgress > 0) {
                tween.to(time * endProgress, { progress: endProgress }, ease);
            }
        }
        tween.call(() => {
            this._isInAnim = false;
            endCb && endCb();
        });
        tween.start();
    }

    private _onChooseNumUpdate(data: IMagicalUpLevelSubViewItemData, changeNum: number): void {
        if (this._isInAnim) return;

        if (data.locked) return;
        let resultNum = data.chooseNum + changeNum;
        if (resultNum < 0) return;
        if (resultNum > data.magicalInfo.num) {
            changeNum = -data.magicalInfo.num;
        }

        let diff = changeNum;
        if (diff > 0) {
            let magical = this._curMagicalInfo;
            let maxLevel = MagicalUtil.getMagicalMaxLevel(magical.code);
            if ((magical.level + this._curUpLevel) >= maxLevel) {
                PopMgr.Ins.show(i18n('已选满'));
                return;
            }

            if (this._checkMaxChooseNum()) {
                PopMgr.Ins.show(i18n`一次性最多放入${UpLevelProxyMaxChooseNum}个材料`);
                return;
            }
        }

        this._confirmNumChange(data, changeNum);
    }

    private _confirmNumChange(data: IMagicalUpLevelSubViewItemData, changeNum: number): void {
        let diff = changeNum;
        let magical = this._curMagicalInfo;
        let maxLevel = MagicalUtil.getMagicalMaxLevel(magical.code);
        // 更新item数据
        data.chooseNum += changeNum;
        this._magicalList.updateItem(data.index, data);
        // 更新界面数据
        let uuid = data.magicalInfo.uuid;
        let cfg = MagicalLO.get(MagicalModule.Ins.getMagical(uuid).code);
        this._curSelectExp += (cfg.decomposeExp * diff);
        let info = this._getCurLevelShowInfo();
        let oldUpLevel = this._curUpLevel;
        if (diff > 0) {
            while (info.curBarExp >= info.curBarLevelCfg.exp) {
                if ((magical.level + this._curUpLevel) < maxLevel) {
                    this._curUpLevel++;
                }
                if ((magical.level + this._curUpLevel) < maxLevel) {
                    this._lastLevelNeedExp += info.curBarLevelCfg.exp;
                } else {
                    break;
                }

                info = this._getCurLevelShowInfo();
            }
        }
        if (diff < 0) {
            while (true) {
                let updateLevel = false;
                let updatelastExp = false;
                if ((magical.level + this._curUpLevel) >= maxLevel) {
                    if (info.curBarExp < info.curBarLevelCfg.exp) updateLevel = true;
                } else if (info.curBarExp < 0) {
                    updateLevel = true;
                    updatelastExp = true;
                }
                if (updateLevel) {
                    this._curUpLevel--;
                    if (updatelastExp) {
                        this._lastLevelNeedExp -= this._getCurLevelShowInfo().curBarLevelCfg.exp;
                    }
                } else {
                    break;
                }

                info = this._getCurLevelShowInfo();
            }
        }
        this._chooseNumMap[uuid] = data.chooseNum;
        this._updateUpLevelInfo();
        if (oldUpLevel != this._curUpLevel) {
            this._doUpLevelTxtAnim();
            this._updateBasicAttrList();
        }
    }

    private _onMagicalListUpdata(): void {
        this._updateMagicalInfo(this._curMagicalInfo.uuid);
        this._updateBasicAttrList();
        this._updateMagicalList();
        this._updateUpLevelInfo();
    }

    private _checkMaxChooseNum(): boolean {
        // 后端接口限制，最多可选择100个材料
        let num = 0;
        for (let uuid in this._chooseNumMap) {
            if (this._chooseNumMap[uuid] > 0) num++;
        }
        return num >= UpLevelProxyMaxChooseNum;
    }

    private _onAutoBtnClick(): void {
        if (this._isInAnim) return;

        let magical = this._curMagicalInfo;
        let maxLevel = MagicalUtil.getMagicalMaxLevel(magical.code);
        if (magical.level >= maxLevel) {
            PopMgr.Ins.show(i18n('已满级'));
            return;
        }
        if ((magical.level + this._curUpLevel) >= maxLevel) {
            PopMgr.Ins.show(i18n('已选满'));
            return;
        }
        if (this._checkMaxChooseNum()) {
            PopMgr.Ins.show(i18n`一次性最多放入${UpLevelProxyMaxChooseNum}个材料`);
            return;
        }

        let oldUpLevel = this._curUpLevel;
        let oldSelectExp = this._curSelectExp;
        for (let i = 0; i < this._magicalList.dataProvider.length; ++i) {
            let itemData = this._magicalList.dataProvider[i];
            if (!itemData.locked && itemData.chooseNum < itemData.magicalInfo.num) {
                let end = false;
                for (let j = itemData.chooseNum; j < itemData.magicalInfo.num; ++j) {
                    this._onChooseNumUpdate(itemData, 1);
                    if (this._curUpLevel > oldUpLevel || this._checkMaxChooseNum()) {
                        end = true;
                        break;
                    }
                }
                if (end) {
                    break;
                }
            }
        }
        if (this._curSelectExp == oldSelectExp) {
            PopMgr.Ins.show(i18n('没有多余升级材料可选'));
        }
    }

    private _onAutoBtnLongClick(): void {
        this._clearAutoBtnTimer();
        this._autoBtnTimer = TimeMgr.Ins.callInterval(0.1, () => {
            if (this._isOnTouch) {
                this._onAutoBtnClick();
            }
        })
    }

    private _onAutoBtnTouchStart(event: cc.Event.EventTouch) {
        this._isOnTouch = true;
        this._isLongClick = false;
        let location = event.getLocation();
        this._touchStartLocation = location;

        this._clearAutoBtnTimer();
        this._autoBtnTimer = TimeMgr.Ins.callLater(0.3, () => {
            if (this._isOnTouch) {
                this._isLongClick = true;
                this._onAutoBtnLongClick();
            }
        })
    }

    private _onAutoBtnTouchMove(event: cc.Event.EventTouch) {
        let location = event.getLocation();
        if (cc.Vec2.distance(location, this._touchStartLocation) > 10) {
            this._isOnTouch = false;
        }
    }

    private _onAutoBtnTouchEnd(event: cc.Event.EventTouch) {
        this._clearAutoBtnTimer();
        if (!this._isOnTouch) return;

        this._isOnTouch = false;
        if (!this._isLongClick) {
            this._onAutoBtnClick();
        }
    }

    private _onUpLevelBtnClick(): void {
        if (this._isInAnim) return;

        let uuidInfo = new List<UuidCostInfo_GameDef_S2C>();
        for (let uuid in this._chooseNumMap) {
            let num = this._chooseNumMap[uuid];
            if (num > 0) {
                uuidInfo.push({ uuid: uuid, num: num });
            }
        }
        if (uuidInfo.length) {
            let info = this._getCurLevelShowInfo();
            let overflowExp = info.curBarExp - info.curBarLevelCfg.exp;
            if (overflowExp > 0) {
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`升满级后，经验会溢出并损失${overflowExp}，是否继续升级？`,
                    cb: true,
                    source: "MagicalUpLevelSubView",
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            this._callUpLevel(uuidInfo);
                        }
                    },
                    clickBtnClose: true,
                };
                CommonModule.Ins.showCommonTip(param);
            } else {
                this._callUpLevel(uuidInfo);
            }
        } else {
            PopMgr.Ins.show(i18n("请放入升级道具"));
        }
    }

    private _callUpLevel(uuidInfo: List<UuidCostInfo_GameDef_S2C>): void {
        if (!uuidInfo?.length) return;

        let magical = this._curMagicalInfo;
        let oldLevel = magical.level;
        let uuid = magical.uuid;
        let startProgress = magical.exp / MagicalUtil.getMagicalUpLevelCfg(magical.code, magical.level + 1).exp;
        let info = this._getCurLevelShowInfo();
        let endProgress = info.curBarExp / info.curBarLevelCfg.exp;
        // 满级时忽略end处理
        let ignoreEnd = info.curBarExp >= info.curBarLevelCfg.exp;
        MagicalProxy.Ins.UpGradeMagicalRequest({ uuid: uuid, uuidInfo: uuidInfo }, [() => {
            let newLevel = MagicalModule.Ins.getMagical(uuid).level;
            let isLevelUp = newLevel > oldLevel;
            PopMgr.Ins.show(isLevelUp ? i18n('升级成功') : i18n('已投入材料'));
            // this._doLevelBarAnim(startProgress, newLevel - oldLevel, endProgress, ignoreEnd);
            // 只播放一次动画进度条满动画
            this._doLevelBarAnim(startProgress, isLevelUp ? 1 : 0, endProgress, ignoreEnd);
        }]);
        this._reset();
        this._updateMagicalList();
        this._updateUpLevelInfo();
    }

    private _clearAutoBtnTimer(): void {
        if (this._autoBtnTimer) {
            TimeMgr.Ins.remove(this._autoBtnTimer);
            this._autoBtnTimer = undefined;
        }
    }
}