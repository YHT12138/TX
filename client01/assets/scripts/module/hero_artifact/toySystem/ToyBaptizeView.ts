/*
 * @Author: yg
 * @Date: 2023/09/15
 * @Description: 风物志洗练
 */

import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EColorType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactBaptizeR_HeroArtifact_S2C, HeroArtifactBaptizeResetR_HeroArtifact_S2C, HeroArtifactLockSlot_HeroArtifact_S2C } from "../../../proxy/proto/HeroArtifactProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { IToyBaptizeExchangeViewData, ToyBaptizeExchangeView } from "./ToyBaptizeExchangeView";
import { IToyBaptizeViewEffectItemData, ToyBaptizeViewEffectItem } from "./ToyBaptizeViewEffectItem";
import { IToyBaptizeViewItemData, ToyBaptizeViewItem } from "./ToyBaptizeViewItem";

export interface IToyBaptizeViewData {
    uuid: string;
}

const MaxSlotNum = 5;

@RefClass
export class ToyBaptizeView extends BaseView {

    private _attrList: ListView;
    private _costBar: ResourceBarComponent;
    private _baptizeBtn: CommonButtonComponent;
    private _resourceBar: ResourceBarComponent;
    private _helpBtn: GameButton;
    private _exchangeBtn: GameButton;
    private _attrEffectList: ListView;
    private _rebornBtn: CommonButtonComponent;

    private _param: IToyBaptizeViewData;
    private _lockSlotMap: { [slotId: number]: boolean };

    private _normalCost: number[][];
    private _baptizeCost: number[][];
    private _baptizeUnlockLimit: { [slotId: number]: number };

    private _oldToyData: HeroArtifact_GameDef_S2C;

    private _callBaptize: boolean = false;
    private _callBaptizeTimer: number = 0;

    private _callBaptizeLockMap: { [slotId: number]: boolean };

    public constructor() {
        super();
        this.skinName = "toyMain/prefabs/view/toyBaptizeView";
    }

    public init(root: cc.Node): void {
        super.init(root);

        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(ToyBaptizeViewItem);
        this._costBar = this.ResBase.getComponent("costBar", ResourceBarComponent);
        this._baptizeBtn = this.ResBase.getComponent("baptizeBtn", CommonButtonComponent);
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._exchangeBtn = this.ResBase.getComponent("exchangeBtn", GameButton);
        this._attrEffectList = this.ResBase.getComponent("attrEffectList", ListView);
        this._attrEffectList.setItemComponent(ToyBaptizeViewEffectItem);
        this._rebornBtn = this.ResBase.getComponent("rebornBtn", CommonButtonComponent);

        this._normalCost = JSON.parse(ConstLO.get('HeroArtifactBaptizeCost')?.constValue) || [];
        this._baptizeCost = JSON.parse(ConstLO.get('HeroArtifactBaptizeLockCost')?.constValue) || [];
        let limit: number[][] = JSON.parse(ConstLO.get('HeroArtifactBaptizeUnlockCount')?.constValue) || [];
        this._baptizeUnlockLimit = {};
        limit?.forEach((value) => {
            this._baptizeUnlockLimit[value[0]] = value[1];
        })
    }

    protected addEvents(): void {
        super.addEvents();
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._exchangeBtn.addListener(BtnEventType.OnTouchTap, this._onExchangeBtnClick, this);
        this._baptizeBtn.addListener(BtnEventType.OnTouchTap, this._onBaptizeBtnClick, this);
        this._rebornBtn.addListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);

        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._onHeroArtifactBaptizeResetRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._exchangeBtn.removeListener(BtnEventType.OnTouchTap, this._onExchangeBtnClick, this);
        this._baptizeBtn.removeListener(BtnEventType.OnTouchTap, this._onBaptizeBtnClick, this);
        this._rebornBtn.removeListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);

        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._onHeroArtifactBaptizeResetRResponse, this);
    }

    public updateView(arg?: IToyBaptizeViewData): void {
        super.updateView(arg);
        if (!arg?.uuid) return;
        this._param = arg;

        this._updateOldToyData();
        this._initLockSlotMap();
        this._updateResourceBar();

        this._updateToyBaptizeAttr();
        this._updateCostBar();

        this._attrEffectList.node.active = false;
        HeroArtifactModule.Ins.needShowToyBaptizeUnlockRed = 0;
    }

    private _initLockSlotMap(): void {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        if (!toy) return;

        this._lockSlotMap = {};
        toy.baptizeAttr?.foreach((id, info) => {
            this._lockSlotMap[id] = info.isLock;
        })
    }

    private _updateResourceBar(): void {
        let resList: any[][] = [];
        this._normalCost.forEach((info) => {
            resList.push([info[0], info[1], false]);
        })
        this._baptizeCost.forEach((info) => {
            resList.push([info[0], info[1], false]);
        })
        this._resourceBar.setData({
            data: resList,
        });
    }

    private _updateToyBaptizeAttr(showEffect = false): void {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        let cfg = HeroArtifactLO.get(toy.code);

        let itemListData: IToyBaptizeViewItemData[] = [];
        let hideOpenTips = false;
        for (let i = 1; i <= MaxSlotNum; ++i) {
            let slotInfo = toy?.baptizeAttr?.getValue(i);
            let open = cfg.sectionLevel >= this._baptizeUnlockLimit[i];
            itemListData.push({
                slotId: i,
                attrId: slotInfo?.attrCode ?? 0,
                attrValue: slotInfo?.attrValue ?? 0,
                lock: !!this._lockSlotMap[i],
                open: open,
                showItemBg: i % 2 == 1,
                hideOpenTips: hideOpenTips,
                onLockBtnClick: this._onLockBtnClick.bind(this)
            })
            if (!open) hideOpenTips = true;
        }
        this._attrList.dataProvider = itemListData;

        if (showEffect) {
            this._attrEffectList.node.active = true;
            let effectListData: IToyBaptizeViewEffectItemData[] = [];
            for (let i = 0; i < itemListData.length; ++i) {
                let info = itemListData[i];
                let attrId: number = 0;
                if (!this._callBaptizeLockMap[info.slotId]) {
                    attrId = info.attrId;
                }
                effectListData.push({ attrId: attrId });
            }
            this._attrEffectList.dataProvider = effectListData;
        }
    }

    private _onLockBtnClick(slotId: number): void {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        let cfg = HeroArtifactLO.get(toy.code);
        if (cfg.sectionLevel >= this._baptizeUnlockLimit[slotId]) {
            let attrId = toy.baptizeAttr?.getValue(slotId)?.attrCode;
            if (!attrId) {
                PopMgr.Ins.show(i18n`无法锁定空属性`);
                return;
            }
            let isLock = !this._lockSlotMap[slotId];
            if (isLock) {
                let lockNum = this._getLockSlotNum();
                let openNum = this._getOpenSlotNum();
                let canLockNum = openNum - 1;
                if (lockNum >= canLockNum) {
                    if (canLockNum > 0) {
                        PopMgr.Ins.show(i18n`您最多只能选择锁定${canLockNum}条属性！`);
                    } else {
                        PopMgr.Ins.show(i18n`仅有1条属性，无法锁定！`);
                    }
                } else {
                    this._doLockSlot(slotId);
                }
            } else {
                this._doLockSlot(slotId);
            }
        } else {
            PopMgr.Ins.show(i18n`未开启`);
        }
    }

    private _doLockSlot(slotId: number): void {
        this._lockSlotMap[slotId] = !this._lockSlotMap[slotId];
        this._updateToyBaptizeAttr();
        this._updateCostBar();
    }

    private _updateCostBar(): void {
        let costList: any[][] = [];
        let cost = this._getBaptizeCost();
        cost.forEach((info) => {
            costList.push([info[0], info[1], false, info[2]]);
        })
        this._costBar.setData({
            data: costList,
        });
    }

    private _getBaptizeCost(): number[][] {
        let cost: number[][] = [].concat(this._normalCost);
        let lockSlotNum = this._getLockSlotNum();
        if (lockSlotNum > 0) {
            this._baptizeCost.forEach((info) => {
                cost.push([info[0], info[1], info[2] * lockSlotNum]);
            })
        }
        return cost;
    }

    private _getLockSlotNum(): number {
        let num = 0;
        for (let key in this._lockSlotMap) {
            let lock = this._lockSlotMap[key];
            if (lock) num++;
        }
        return num;
    }

    private _getOpenSlotNum(): number {
        let num = 0;
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        let cfg = HeroArtifactLO.get(toy.code);

        for (let i = 1; i <= MaxSlotNum; ++i) {
            if (cfg.sectionLevel >= this._baptizeUnlockLimit[i]) num++;
        }
        return num;
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroArtifactBaptize,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onExchangeBtnClick(): void {
        if (!this._param.uuid) return;

        let leftToy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        if (!leftToy.baptizeAttr) {
            PopMgr.Ins.show(i18n`请选择已洗炼风物志进行交换`);
            return;
        }

        let param: IToyBaptizeExchangeViewData = {
            uuid: this._param.uuid,
        }
        UIMgr.Ins.open(ToyBaptizeExchangeView, UILayerType.View, param);
    }

    private _onBaptizeBtnClick(): void {
        if (!this._param?.uuid) return;
        let canBaptize = HeroArtifactModule.Ins.isArtifactCanBaptize(this._param.uuid);
        if (!canBaptize) {
            PopMgr.Ins.show(i18n`当前风物志无法洗练`);
            return;
        }

        if (this._callBaptize) {
            PopMgr.Ins.show(i18n`正在处理中，请稍后`);
            return;
        }

        let cost = this._getBaptizeCost();
        if (EntityDataLoader.Ins.checkEnough(cost, true)) {
            let uuid = this._param.uuid;
            let toy = HeroArtifactModule.Ins.getArtifact(uuid);
            let sInfo = this._isHaveHighAttr();
            if (toy && toy.baptizePopup && sInfo.isHigh) {


                let param: ICommonTipsDialogData = {
                    commonTips: i18n`已锁定高品质属性，是否继续洗练？`,
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            this._doBaptize(uuid);
                        }
                    },
                }
                if (sInfo.isLock) {
                    param.commonTips = i18n`已洗出高品质属性，是否继续洗练？`;
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
            }
            else if (this._checkShowTips()) {
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`已洗出高品质属性，是否继续洗练？`,
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            this._doBaptize(uuid);
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
            } else {
                this._doBaptize(uuid);
            }
        }
    }
    private _isHaveHighAttr(): { isHigh: boolean, isLock: boolean } {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        let isHigh = false;
        let max = HeroArtifactLO.get(toy.code).sectionLevel;
        if (!toy?.baptizeAttr?.length) {
            return { isHigh: isHigh, isLock: false };
        }
        let isLock = false;
        //判断洗的那条
        let limitColor = EColorType_Common_Enum.EColorTypeRed;
        for (let i = 0; i < max; ++i) {
            let info = toy.baptizeAttr.getValueByIndex(i);
            let slotId = toy.baptizeAttr.getKeyByIndex(i);
            let cfg = info ? HeroArtifactBaptizeLO.get(info.attrCode) : undefined;
            if (cfg?.attrQuality >= limitColor) {
                isHigh = true;
            }

            if (!info) {
                // //肯定没锁
                // isLock = true;
                continue;
            }

            if (!this._lockSlotMap[slotId]) {
                if (cfg?.attrQuality >= limitColor) {
                    isLock = true;
                }
            }
        }

        return { isHigh: isHigh, isLock: isLock };
    }

    private _onRebornBtnClick(): void {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param?.uuid);
        if (toy) {
            if (HeroArtifactModule.Ins.isArtifactBaptizeEmpty(toy)) {
                PopMgr.Ins.show(i18n`该风物志已经是初始状态`);
            } else {
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`将风物志的洗练状态重置为初始状态，不返还洗练材料`,
                    clickCB: (ret: { type: number }) => {
                        if (ret && ret.type) {
                            HeroArtifactProxy.Ins.HeroArtifactBaptizeResetRequest({ uuid: this._param.uuid });
                        }
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
            }
        }
    }

    private _doBaptize(uuid: string): void {
        if (this._callBaptize) return;

        this._callBaptizeLockMap = {};
        let slotLock = new List<HeroArtifactLockSlot_HeroArtifact_S2C>();
        for (let key in this._lockSlotMap) {
            let lock = this._lockSlotMap[key];
            if (lock) {
                slotLock.push({ lockSlotId: +key });
                this._callBaptizeLockMap[+key] = true;
            }
        }
        HeroArtifactProxy.Ins.HeroArtifactBaptizeRequest({ uuid: uuid, slotLock: slotLock });
        this._callBaptize = true;

        this._clearCallBaptizeTimer();
        this._callBaptizeTimer = TimeMgr.Ins.callLater(2, () => {
            this._callBaptize = false;
        })

    }



    private _checkShowTips(): boolean {
        let toy = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
        if (!toy?.baptizeAttr?.length) return false;

        let limitColor = EColorType_Common_Enum.EColorTypeRed;
        for (let i = 0; i < toy.baptizeAttr.length; ++i) {
            let slotId = toy.baptizeAttr.getKeyByIndex(i);
            let info = toy.baptizeAttr.getValueByIndex(i);
            if (!this._lockSlotMap[slotId]) {
                let cfg = HeroArtifactBaptizeLO.get(info.attrCode);
                if (cfg?.attrQuality >= limitColor) return true;
            }
        }
        return false;
    }

    private _onHeroArtifactBaptizeRResponse(target: HeroArtifactModule, args: any[]): void {
        // 堆叠分离时有洗练属性的肯定是分离出来的，其余情况只会有一个
        let s2c: HeroArtifactBaptizeR_HeroArtifact_S2C = args[0];
        if (!s2c?.heroArtifactList?.length) return;

        let find = false;
        if (s2c.heroArtifactList.length > 1) {
            for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
                let artifact = s2c.heroArtifactList.get(i);
                if (artifact.baptizeAttr?.length) {
                    this._param.uuid = artifact.uuid;
                    find = true;
                    break;
                }
            }
        } else {
            this._param.uuid = s2c.heroArtifactList.get(0).uuid;
            find = true;
        }
        if (!find) {
            this.logWarning('找不到洗练后的风物志');
            return;
        }

        this._updateOldToyData();

        this._updateResourceBar();
        this._updateToyBaptizeAttr(true);
        this._updateCostBar();

        this._callBaptize = false;
        this._clearCallBaptizeTimer();
    }

    private _onHeroArtifactBaptizeExchangeRResponse(target: HeroArtifactModule, args: any[]): void {

        this._param.uuid = args[1]

        if (this._param.uuid) {
            this._updateOldToyData();

            this._initLockSlotMap();
            this._updateResourceBar();
            this._updateToyBaptizeAttr();
            this._updateCostBar();
        } else {
            this.close()
        }

    }

    private _onHeroArtifactBaptizeResetRResponse(target: HeroArtifactModule, args: any[]): void {
        let s2c: HeroArtifactBaptizeResetR_HeroArtifact_S2C = args[0];
        if (!s2c?.heroArtifactList?.length) return;

        PopMgr.Ins.show(i18n`风物志洗练重置成功`);

        let find = false;
        if (s2c.heroArtifactList.length > 1) {
            // 有堆叠，数量不为0的就是堆叠后的
            for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
                let artifact = s2c.heroArtifactList.get(i);
                if (artifact.num > 0) {
                    this._param.uuid = artifact.uuid;
                    find = true;
                    break;
                }
            }
        } else {
            // 未堆叠，uuid不变
            find = true;
        }
        if (!find) {
            this.logWarning('找不到洗练后的风物志');
            return;
        }

        this._updateOldToyData();

        this._initLockSlotMap();
        this._updateToyBaptizeAttr();
        this._updateCostBar();
    }

    private _updateOldToyData(): void {
        this._oldToyData = HeroArtifactModule.Ins.getArtifact(this._param.uuid);
    }

    private _clearCallBaptizeTimer(): void {
        if (this._callBaptizeTimer) {
            TimeMgr.Ins.remove(this._callBaptizeTimer);
            this._callBaptizeTimer = 0;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._callBaptize = false;
        this._clearCallBaptizeTimer();
    }
}