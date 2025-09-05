/*
 * @Author: yg
 * @Date: 2023/09/15
 * @Description: 风物志洗练交换界面
 */

import { ConstLO } from "../../../config/ConstLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { IToyBaptizeExchangeSelectViewData, ToyBaptizeExchangeSelectView } from "./ToyBaptizeExchangeSelectView";
import { ToyBaptizeExchangeViewItem } from "./ToyBaptizeExchangeViewItem";
import { ToyExchangeSuccessView } from "./ToyExchangeSuccessView";

export interface IToyBaptizeExchangeViewData {
    uuid: string;
}

@RefClass
export class ToyBaptizeExchangeView extends BasePanel {
    private _leftItem: ToyBaptizeExchangeViewItem;
    private _rightItem: ToyBaptizeExchangeViewItem;
    private _exchangeBtn: ColorCostBtnComponent;
    private _tips: GameLabel;
    private _closeBtn: GameButton;
    private _helpBtn: GameButton;
    private _exchangeSuccTips: GameLabel;
    private _exchangeSuccEffect: GameSpine;
    private _leftbaptizeattr: GameLabel;
    private _rightbaptizeattr: GameLabel;
    private _exchangeSuccEffect2: GameSpine;


    private _exchangeleftclick: boolean;
    private _exchangerightclick: boolean;
    private _clicklength: number;

    private _leftUuid: string;
    private _rightUuid: string;
    private _repeatUuid: string;

    private _oldToyData: HeroArtifact_GameDef_S2C;

    public constructor() {
        super();
        this.skinName = "toyMain/prefabs/view/toyBaptizeExchangeView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._leftItem = this.ResBase.getComponent("leftItem", ToyBaptizeExchangeViewItem);
        this._leftItem.canChangeToy = false;
        this._rightItem = this.ResBase.getComponent("rightItem", ToyBaptizeExchangeViewItem);
        this._rightItem.canChangeToy = true;
        this._exchangeBtn = this.ResBase.getComponent("exchangeBtn", ColorCostBtnComponent);
        this._tips = this.ResBase.getComponent("tips", GameLabel);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._exchangeSuccTips = this.ResBase.getComponent("exchangeSuccTips", GameLabel);
        this._exchangeSuccEffect = this.ResBase.getComponent("exchangeSuccEffect", GameSpine);

        this._leftbaptizeattr = this.ResBase.getComponent("leftbaptizeattr", GameLabel);
        this._rightbaptizeattr = this.ResBase.getComponent("rightbaptizeattr", GameLabel);
        this._exchangeSuccEffect2 = this.ResBase.getComponent("exchangeSuccEffect2", GameSpine);

        this._exchangeleftclick = false;
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._exchangeBtn.addListener(BtnEventType.OnTouchTap, this._onExchangeBtnClick, this);

        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._exchangeBtn.removeListener(BtnEventType.OnTouchTap, this._onExchangeBtnClick, this);

        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this);
    }

    public updateView(arg?: IToyBaptizeExchangeViewData): void {
        super.updateView(arg);
        if (!arg?.uuid) return;
        this._exchangeSuccEffect2.node.active = false;
        let cc = JSON.parse(ConstLO.get("HeroArtifactBaptizeExchangeCost").constValue);
        this._exchangeBtn.cost = { type: cc[0][0], code: cc[0][1], num: cc[0][2] }
        this._updateLeftItem(arg.uuid);
        this._updateRightItem();
        this._updateTips();
        this._updateOldToyData();
    }

    private _updateLeftItem(uuid: string): void {
        this._leftUuid = uuid;
        this._leftItem.setData({ uuid: this._leftUuid, showclick: this._exchangeleftclick, toylength: this._clicklength, Repeatattruuid: this._repeatUuid });
    }

    private _updateRightItem(uuid?: string): void {
        this._rightUuid = uuid;
        this._rightItem.setData({ uuid: uuid, onClick: this._onRightEmptyItemClick.bind(this), showclick: this._exchangerightclick, toylength: this._clicklength, Repeatattruuid: this._repeatUuid });
    }

    private _updateTips(): void {
        if (this._leftUuid && this._rightUuid) {
            let leftToy = HeroArtifactModule.Ins.getArtifact(this._leftUuid);
            let rightToy = HeroArtifactModule.Ins.getArtifact(this._rightUuid);
            // let leftLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: leftToy.code, uuid: leftToy.uuid });
            // let rightLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: rightToy.code, uuid: rightToy.uuid });
            this._tips.string = i18n`当洗练孔数量不相同时\n未选择保留的属性将会在转换之后舍弃`;
            this._updateLeftItem(this._leftUuid)
            this._updateRightItem(this._rightUuid);
        } else {
            this._tips.string = '';
        }
    }

    private _onRightEmptyItemClick(uuid: string): void {
        if (!this._leftUuid) return;

        let param: IToyBaptizeExchangeSelectViewData = {
            exchangeTarget: this._leftUuid,
            onChooseToy: this._onRightUuidChange.bind(this),
        }
        UIMgr.Ins.open(ToyBaptizeExchangeSelectView, UILayerType.View, param);
    }

    private _onRightUuidChange(uuid: string): void {
        this._updateRightItem(uuid);
        this._updateTips();
        this._onItemAttrclick();
        this.updateView()
    }

    private _onItemAttrclick() {
        if (this._leftUuid && this._rightUuid) {
            let leftToy = HeroArtifactModule.Ins.getArtifact(this._leftUuid);
            let rightToy = HeroArtifactModule.Ins.getArtifact(this._rightUuid);
            let lefttoycfg = HeroArtifactLO.get(leftToy.code)
            let righttoycfg = HeroArtifactLO.get(rightToy.code)

            if (lefttoycfg.sectionLevel != 0 && righttoycfg.sectionLevel != 0 && lefttoycfg.sectionLevel > righttoycfg.sectionLevel) {
                this._exchangeleftclick = true;
                this._exchangerightclick = false;
                this._clicklength = righttoycfg.sectionLevel;
                this._leftbaptizeattr.node.active = true;
                this._rightbaptizeattr.node.active = false;
                this._leftbaptizeattr.string = `已选0/${this._clicklength}属性`;

                this._repeatUuid = this._rightUuid;
            } else if (lefttoycfg.sectionLevel != 0 && righttoycfg.sectionLevel != 0 && lefttoycfg.sectionLevel < righttoycfg.sectionLevel) {

                this._exchangeleftclick = false;
                this._exchangerightclick = true;
                this._clicklength = lefttoycfg.sectionLevel;
                this._leftbaptizeattr.node.active = false;
                this._rightbaptizeattr.node.active = true;
                this._rightbaptizeattr.string = `已选0/${this._clicklength}属性`

                this._repeatUuid = this._leftUuid;
            } else {
                this._exchangeleftclick = false;
                this._exchangerightclick = false;
                this._leftbaptizeattr.string = ``;
                this._rightbaptizeattr.string = ``;
            }


            this._updateLeftItem(this._leftUuid)
            this._updateRightItem(this._rightUuid)
        }
    }

    private _onHelpBtnClick(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.HeroArtifactBaptizeExchange,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onExchangeBtnClick(): void {
        if (this._leftUuid) {
            if (this._rightUuid) {

                let leftToy = HeroArtifactModule.Ins.getArtifact(this._leftUuid);
                let rightToy = HeroArtifactModule.Ins.getArtifact(this._rightUuid);

                let lefttoycfg = HeroArtifactLO.get(leftToy.code)
                let righttoycfg = HeroArtifactLO.get(rightToy.code)
                let slotexchange = HeroArtifactModule.Ins._slotExchange;
                if (lefttoycfg.sectionLevel == righttoycfg.sectionLevel) {
                    if (!leftToy.baptizeAttr && !rightToy.baptizeAttr) {
                        PopMgr.Ins.show(i18n`风物志存在空属性的洗练孔，无法进行风物志转换。`);
                    } else {
                        this._exchangeleftclick = false;
                        this._exchangerightclick = false;
                        HeroArtifactProxy.Ins.HeroArtifactBaptizeExchangeRequest({ uuidLeft: this._leftUuid, uuidRight: this._rightUuid, slotExchange: slotexchange },
                            [HeroArtifactModule.Ins.getArtifact(this._leftUuid), HeroArtifactModule.Ins.getArtifact(this._rightUuid)]);
                        HeroArtifactModule.Ins._slotExchange = null;
                        this._leftbaptizeattr.node.active = false;
                        this._rightbaptizeattr.node.active = false;
                        this._updateLeftItem(this._leftUuid)
                        this._updateRightItem(this._rightUuid)
                        // HeroArtifactModule.Ins._repeatExchange = null;
                    }

                } else {
                    if (!slotexchange) {
                        PopMgr.Ins.show(i18n`需选择转换保留的属性`);
                    }
                    else if (slotexchange.length < this._clicklength) {
                        PopMgr.Ins.show(i18n`需选择足够的保留属性数量用以转换`);
                    }
                    else {
                        if (!leftToy.baptizeAttr && !rightToy.baptizeAttr) {
                            PopMgr.Ins.show(i18n`风物志存在空属性的洗练孔，无法进行风物志转换。`);
                        } else {
                            let param: ICommonTipsDialogData = {
                                commonTips: i18n`尚未勾选保留的属性将会在转换之后舍弃，是否继续进行风物志洗练转换的操作`,
                                clickCB: (ret: { type: number }) => {
                                    if (ret && ret.type) {
                                        HeroArtifactProxy.Ins.HeroArtifactBaptizeExchangeRequest({ uuidLeft: this._leftUuid, uuidRight: this._rightUuid, slotExchange: slotexchange },
                                            [HeroArtifactModule.Ins.getArtifact(this._leftUuid), HeroArtifactModule.Ins.getArtifact(this._rightUuid)]);
                                        HeroArtifactModule.Ins._slotExchange = null;
                                        this._exchangeleftclick = false;
                                        this._exchangerightclick = false;
                                        this._leftbaptizeattr.node.active = false;
                                        this._rightbaptizeattr.node.active = false;
                                        this._updateLeftItem(this._leftUuid)
                                        this._updateRightItem(this._rightUuid)
                                        // HeroArtifactModule.Ins._repeatExchange = null;
                                    }
                                },
                            }
                            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
                        }

                    }
                }


            } else {
                PopMgr.Ins.show(i18n`请先选择要交换的风物志`);
            }
        }
    }

    private _onHeroArtifactBaptizeExchangeRResponse(target: HeroArtifactModule, args: any[]): void {
        this._leftUuid = args[1]

        if (this._leftUuid) {

            this._updateOldToyData();

            this._updateLeftItem(this._leftUuid);
            this._updateRightItem();
            this._updateTips();

            this._playExchangeSuccess();
        } else {
            PopMgr.Ins.show(`找不到交换洗练后的风物志`)
            this.close()
        }
    }

    private _updateOldToyData(): void {
        this._oldToyData = HeroArtifactModule.Ins.getArtifact(this._leftUuid);
    }

    private _onexchangedetail(): void {

        let curinfo = HeroArtifactModule.Ins.getArtifact(HeroArtifactModule.Ins.findtoyuuid);
        UIMgr.Ins.open(ToyExchangeSuccessView, UILayerType.View, { toyInfo: curinfo })
    }


    private _playExchangeSuccess(): void {
        // this._exchangeSuccEffect2.node.active = true;
        // this._exchangeSuccEffect.node.active = true;
        // this._exchangeSuccEffect.source = 'toyMain/new_spine/ui_xlcg/ui_jhcg'
        // this._exchangeSuccEffect.play('ui_jhcg', false, true);
        // this._exchangeSuccEffect2.play('ui_jhcg_di', false, true);

        // cc.Tween.stopAllByTarget(this._exchangeSuccTips.node);
        // cc.tween(this._exchangeSuccTips.node)
        //     .set({ opacity: 0 })
        //     .delay(0.5)
        //     .to(0.5, { opacity: 255 })
        //     .to(1, { opacity: 0 })
        //     .start();
        // this._exchangeSuccEffect.setCompleteListener(() => {
            // this._exchangeSuccEffect.setCompleteListener(null);
            // this._exchangeSuccEffect.node.active = false;
            // this._exchangeSuccEffect2.node.active = false;

            // this._exchangeSuccTips.node.opacity = 0;

            this._onexchangedetail();
        // })
    }

    protected onClose(): void {
        super.onClose();


        this._exchangeSuccEffect.setCompleteListener(null);
        this._exchangeSuccEffect.node.active = false;

        this._leftbaptizeattr.node.active = false;
        this._rightbaptizeattr.node.active = false;
        this._exchangeleftclick = false;
        this._exchangeleftclick = false;
        HeroArtifactModule.Ins._slotExchange = null;
        HeroArtifactModule.Ins._repeatExchange = null;
        this._exchangeSuccTips.node.opacity = 0;
    }
}