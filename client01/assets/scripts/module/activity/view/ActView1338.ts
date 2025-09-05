import { RuneLO } from "../../../config/RuneLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { IResourseBarItemData, ResourseBarItemComponent } from "../../common/component/ResourceBarItemComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../../common/entites/loader/HeroRuneDataLoader";
import { RuneModule } from "../../rune/RuneModule";
import { ActivityModule } from "../ActivityModule";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
// import { ActView338RuneSelect, ActView338RuneSelectData, RuneSelect_Type } from "./ActView338RuneSelect";
import { UIUtils } from "../../../core/utils/UIUtils";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { GameSpine } from "../../../extension/game/GameSpine";
import { DoCommonOperationR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { CommonModule } from "../../common/CommonModule";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { ActView338RuneSelect, ActView338RuneSelectData, RuneSelect_Item_Type, RuneSelect_Type } from "./338/ActView338RuneSelect";

@RefClass
export class ActView1338 extends ActivityBaseView {
    private _btn_displace: ColorCostBtnComponent;
    private _resourceBarItem: ResourseBarItemComponent;
    private _btn_help: CommonButtonComponent;
    private _topItemName: GameLabel;
    private _topItemIcon: GameSprite;
    private _topAddImg: GameSprite;
    private _bottomItemGp: cc.Node;
    private _bottomAddImg: GameSprite;
    private _bottomItemIcon: GameSprite;
    private _bottomItemName: GameLabel;
    private _exchangeEffect1: GameSpine;
    private _exchangeEffect2: GameSpine;

    /** 当前置换道具的实体type */
    private _curEntityType: EEntityType_Common_Enum = 0;
    /** 当前待替换护身符配置 */
    private _curConfig: any = undefined;
    /** originUuid */
    private originUuid: string;
    /** targetUuid */
    private targetCode: number;

    private _curReward: DoCommonOperationR_Activity_S2C;

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView1338"
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._resourceBarItem = this.ResBase.getComponent("resourceBarItem", ResourseBarItemComponent);
        this._btn_displace = this.ResBase.getComponent("btn_displace", ColorCostBtnComponent);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._topItemName = this.ResBase.getComponent("topItemName", GameLabel);
        this._topItemIcon = this.ResBase.getComponent("topItemIcon", GameSprite);
        this._topAddImg = this.ResBase.getComponent("topAddImg", GameSprite);
        this._bottomItemGp = this.ResBase.getNode("bottomItemGp");
        this._bottomAddImg = this.ResBase.getComponent("bottomAddImg", GameSprite);
        this._bottomItemIcon = this.ResBase.getComponent("bottomItemIcon", GameSprite);
        this._bottomItemName = this.ResBase.getComponent("bottomItemName", GameLabel);
        this._exchangeEffect1 = this.ResBase.getComponent("exchangeEffect1", GameSpine);
        this._exchangeEffect2 = this.ResBase.getComponent("exchangeEffect2", GameSpine);
    }

    public addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
        this._btn_displace.addListener(BtnEventType.OnTouchTap, this._onTouchDisplaceBtnHandler, this);
        this._topAddImg.node.on(cc.Node.EventType.TOUCH_END, this._leftItemBtnOpenView, this);
        this._bottomAddImg.node.on(cc.Node.EventType.TOUCH_END, this._rightItemBtnOpenView, this);
        this._topItemIcon.node.on(cc.Node.EventType.TOUCH_END, this._leftItemBtnOpenView, this);
        this._bottomItemIcon.node.on(cc.Node.EventType.TOUCH_END, this._rightItemBtnOpenView, this);
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);

        this.originUuid = ActivityModule.Ins.actOriginRuneUuid;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode;
    }

    public removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this._onRewardViewClose, this);
        this._btn_displace.removeListener(BtnEventType.OnTouchTap, this._onTouchDisplaceBtnHandler, this);
        this._topAddImg.node.off(cc.Node.EventType.TOUCH_END, this._leftItemBtnOpenView, this);
        this._bottomAddImg.node.off(cc.Node.EventType.TOUCH_END, this._rightItemBtnOpenView, this);
        this._topItemIcon.node.off(cc.Node.EventType.TOUCH_END, this._leftItemBtnOpenView, this);
        this._bottomItemIcon.node.off(cc.Node.EventType.TOUCH_END, this._rightItemBtnOpenView, this);
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);

        this.originUuid = ActivityModule.Ins.actOriginRuneUuid = undefined;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode = undefined;

        this._handleReward();
        this._clear();
    }

    private _onTouchDisplaceBtnHandler(): void {
        let uuid: string = this.originUuid;
        let code: number = this.targetCode;
        if (!uuid) {
            PopMgr.Ins.show(i18n("请放入护身符"));
            return;
        }
        if (!code) {
            PopMgr.Ins.show(i18n("请选择要置换的护身符"));
            return;
        }
        if (EntityDataLoader.Ins.checkEnough(this._curConfig[1], true)) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ type: this._curEntityType, replacementInfo: [{ uuid: uuid, code: code }] })
            })
        }
    }

    private _onDisplaceBtnCallBackHander(source: any, args: any[]): void {
        if (!args[0] || !args[0][0]) {
            console.error("需要在调起协议的时候额外在args传入客户端参数");
            return;
        }
        let code = args[0][0].code;
        if (!code || code != this.code) return;

        this._curReward = args[1];
        this._playExchangeEffect();
    }

    public onDataUpdate(): void {
        this.originUuid = ActivityModule.Ins.actOriginRuneUuid;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode;
        this._updateCurConfig();
        this._updateResourceItem();
        this._updateBtnCost();
        this._updateTopItemGp();
        this._updateBottomItemGp();
    }

    public updateView(args: any): void {
        super.updateView(args);

        let info = this.info;

        if (!info) {
            console.error("没有活动数据，code:", this.code);
            return;
        }

        let config = info.config[0];
        this._curEntityType = config[0] || EEntityType_Common_Enum.EEntityTypeRune;

        this._updateCurConfig();
        this._updateResourceItem();
        this._updateBtnCost();
        this._updateTopItemGp();
        this._updateBottomItemGp();
        this._hideExchangeEffect();
    }

    private _updateCurConfig(): void {
        let config = this.info.config[0];
        if (!this.originUuid) {
            this._curConfig = config[1][0];
        } else {
            let runeInfo = RuneModule.Ins.getRuneByUuid(this.originUuid);
            let runeConfig = RuneLO.get(runeInfo.code);
            this._curConfig = config[1][runeConfig.type - 1];
        }
    }

    private _updateResourceItem(): void {
        if (!this._curConfig) return;

        let loader = EntityDataLoader.Ins.getDataLoader({ type: this._curConfig[1][0][0], code: this._curConfig[1][0][1], num: this._curConfig[1][0][2] });
        let resourceBarItem: IResourseBarItemData = {
            type: this._curConfig[1][0][0],
            code: this._curConfig[1][0][1],
            num: loader.hasNum,
        }
        this._resourceBarItem.setData(resourceBarItem);
    }

    private _updateBtnCost(): void {
        if (!this._curConfig) return;

        let data: IEntityData = {
            type: this._curConfig[1][0][0],
            code: this._curConfig[1][0][1],
            num: this._curConfig[1][0][2],
        }
        this._btn_displace.cost = data;
    }

    private _updateTopItemGp(): void {
        cc.Tween.stopAllByTarget(this._topAddImg.node);
        if (this.originUuid) {
            this._topAddImg.node.active = false;
            this._topItemIcon.node.active = true;
            let originRuneInfo = RuneModule.Ins.getRuneByUuid(this.originUuid)
            let originRuneItemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, originRuneInfo.code) as HeroRuneDataLoader;
            this._topItemIcon.source = originRuneItemLoader.icon;
            this._topItemName.string = originRuneItemLoader.name;
            this._topItemName.node.color = new cc.Color().fromHEX(COLOR_2_FONT_COLOR[originRuneItemLoader.color]);
        } else {
            this._topAddImg.node.active = true;
            this._topItemIcon.node.active = false;
            if (this._checkHaveRune()) {
                UIUtils.blink(this._topAddImg.node, 1).start();
            }
            this._topItemName.string = i18n('请放入护身符');
            this._topItemName.node.color = new cc.Color().fromHEX("#ffd6b0");
        }
    }

    private _updateBottomItemGp(): void {
        cc.Tween.stopAllByTarget(this._bottomAddImg.node);
        let showBottomGp = !!this.originUuid;
        this._bottomItemGp.active = showBottomGp;
        if (showBottomGp) {
            if (this.targetCode) {
                this._bottomAddImg.node.active = false;
                this._bottomItemIcon.node.active = true;
                let targetRuneItemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, this.targetCode) as HeroRuneDataLoader;
                this._bottomItemIcon.source = targetRuneItemLoader.icon;
                this._bottomItemName.string = targetRuneItemLoader.name;
                this._bottomItemName.node.color = new cc.Color().fromHEX(COLOR_2_FONT_COLOR[targetRuneItemLoader.color]);
            } else {
                this._bottomAddImg.node.active = true;
                this._bottomItemIcon.node.active = false;
                UIUtils.blink(this._bottomAddImg.node, 1).start();
                this._bottomItemName.string = i18n('请选择护身符');
                this._bottomItemName.node.color = new cc.Color().fromHEX("#ffd6b0");
            }
        }
    }

    private _hideExchangeEffect(): void {
        this._exchangeEffect1.node.active = false;
        this._exchangeEffect2.node.active = false;
    }

    private _playExchangeEffect(): void {
        this._exchangeEffect1.node.active = true;
        this._exchangeEffect2.node.active = true;
        this._exchangeEffect1.play('ui_chunjie_zhihuan', false, true);
        this._exchangeEffect2.play('ui_chunjie_zhihuan_02', false, true);
        this._exchangeEffect2.setCompleteListener(() => {
            this._exchangeEffect2.setCompleteListener(null);
            this.originUuid = ActivityModule.Ins.actOriginRuneUuid = undefined;
            this.targetCode = ActivityModule.Ins.actTargetRuneCode = undefined;
            this._updateCurConfig();
            this._updateResourceItem();
            this._updateBtnCost();
            this._updateTopItemGp();
            this._updateBottomItemGp();
            this._hideExchangeEffect();

            this._handleReward();
        })
    }

    private _handleReward(): void {
        if (this._curReward) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._curReward.clientReward, this._curReward.clientCost, true);
            this._curReward = null;
        }
    }

    private _checkHaveRune(): boolean {
        let list = RuneModule.Ins.runeList;
        for (let i = 0; i < list.length; ++i) {
            let rune = list.get(i);
            if (!rune.heroUuid) return true;
        }
        return false;
    }

    private _leftItemBtnOpenView() {
        let data: ActView338RuneSelectData = {
            runeData: null,
            pos: null,
            heroUUid: null,
            runeSelectType: RuneSelect_Type.Put_On,
            itemType: RuneSelect_Item_Type.Rune
        }
        UIMgr.Ins.open(ActView338RuneSelect, UILayerType.View, data);
    }

    private _rightItemBtnOpenView() {
        if (!this.originUuid) {
            PopMgr.Ins.show(i18n("未放入护身符"));
            return;
        }
        let data: ActView338RuneSelectData = {
            runeData: null,
            pos: null,
            heroUUid: null,
            itemType: RuneSelect_Item_Type.Rune,
            runeSelectType: RuneSelect_Type.Select
        }
        UIMgr.Ins.open(ActView338RuneSelect, UILayerType.View, data);
    }

    /**
     * 打开玩法说明
     */
    private _onHelpBtnHandler(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onRewardViewClose(): void {
        this._updateResourceItem();
        this._updateBtnCost();
    }

    private _clear(): void {
        this._exchangeEffect2.setCompleteListener(null);
    }
}