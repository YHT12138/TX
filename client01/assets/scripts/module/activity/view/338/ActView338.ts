import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { commonProgressBar } from "../../../../component/ui/progressBar/commonProgressBar";
import { RuneLO } from "../../../../config/RuneLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { CommonModule } from "../../../common/CommonModule";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../../common/CommonRulerHelperView";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ResourseBarItemComponent, IResourseBarItemData } from "../../../common/component/ResourceBarItemComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { HeroRuneDataLoader } from "../../../common/entites/loader/HeroRuneDataLoader";
import { EntityGetWayType } from "../../../common/entites/types/EntityGetWayType";
import { CommonModuleEventType } from "../../../common/types/CommonModuleEventType";
import { RuneModule } from "../../../rune/RuneModule";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView338RuneSelectData, RuneSelect_Type, ActView338RuneSelect, RuneSelect_Item_Type } from "./ActView338RuneSelect";

@RefClass
export class ActView338 extends ActivityBaseView {

    private _btn_displace: ColorCostBtnComponent;
    private _resourceBarItem: ResourseBarItemComponent;
    private _originRuneItem: BaseItem;
    private _targetRuneItem: BaseItem;
    private _item_mask0: cc.Node;
    private _item_mask1: cc.Node;
    private _commonProgressBar: commonProgressBar;
    private _probar_spine: GameSpine;
    private _img_add_0: GameSprite;
    private _img_add_1: GameSprite;
    private _btn_help: CommonButtonComponent;
    private _bg: GameSprite;
    private _tittle_338: GameLabel;
    private _box1: GameSprite;
    private _box2: GameSprite;



    /** 当前置换道具的实体type */
    private _curEntityType: EEntityType_Common_Enum = 0;
    /** 当前待替换护身符配置 */
    private _curConfig: any = undefined;
    /** originUuid */
    private originUuid: string;
    /** targetUuid */
    private targetCode: number;
    /** 图纸选中的code */
    private drawingCode: number;

    private _curSelectAttr: number = -1;
    constructor() {
        super();
        this.skinName = "activity/prefabs/views/338/ActView338"
    }

    init(root: cc.Node): void {
        super.init(root);
        this._resourceBarItem = this.ResBase.getComponent("resourceBarItem", ResourseBarItemComponent);
        this._btn_displace = this.ResBase.getComponent("btn_displace", ColorCostBtnComponent);
        this._originRuneItem = this.ResBase.getComponent("originRuneItem", BaseItem);
        this._targetRuneItem = this.ResBase.getComponent("targetRuneItem", BaseItem);
        this._commonProgressBar = this.ResBase.getComponent("commonProgressBar", commonProgressBar);
        this._img_add_0 = this.ResBase.getComponent("img_add_0", GameSprite);
        this._img_add_1 = this.ResBase.getComponent("img_add_1", GameSprite);
        this._probar_spine = this.ResBase.getComponent("probar_spine", GameSpine);
        this._item_mask0 = this.ResBase.getNode("item_mask0");
        this._item_mask1 = this.ResBase.getNode("item_mask1");
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._bg = this.ResBase.getComponent("bg", GameSprite);
        this._tittle_338 = this.ResBase.getComponent("tittle_338", GameLabel);
        this._box1 = this.ResBase.getComponent("box1", GameSprite);
        this._box2 = this.ResBase.getComponent("box2", GameSprite);


        this._originRuneItem.touchEnable = false;
        this._targetRuneItem.touchEnable = false;
    }

    initRunData(args?: any): void {
        super.initRunData(args);
        // this.updateCost()
        this._probar_spine.node.active = false;
        this._commonProgressBar.aniDuration = 0.1;
        this._commonProgressBar.maxValue = 100;
        this._commonProgressBar.curValue = 0;
        this.originUuid = ActivityModule.Ins.actOriginRuneUuid;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode;
    }

    addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.updateProgressBar, this);
        this._btn_displace.addListener(BtnEventType.OnTouchTap, this._onTouchDisplaceBtnHandler, this);
        this._originRuneItem.node.on(cc.Node.EventType.TOUCH_END, this._leftItemBtnopenView, this);
        this._targetRuneItem.node.on(cc.Node.EventType.TOUCH_END, this._rightItemBtnopenView, this);
        this._item_mask0.on(cc.Node.EventType.TOUCH_END, this._leftItemBtnopenView, this);
        this._item_mask1.on(cc.Node.EventType.TOUCH_END, this._rightItemBtnopenView, this);
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);
    }

    removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this._onDisplaceBtnCallBackHander, this);
        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.updateProgressBar, this);
        this._btn_displace.removeListener(BtnEventType.OnTouchTap, this._onTouchDisplaceBtnHandler, this);
        this._originRuneItem.node.off(cc.Node.EventType.TOUCH_END, this._leftItemBtnopenView, this);
        this._targetRuneItem.node.off(cc.Node.EventType.TOUCH_END, this._rightItemBtnopenView, this);
        this._item_mask0.off(cc.Node.EventType.TOUCH_END, this._leftItemBtnopenView, this);
        this._item_mask1.off(cc.Node.EventType.TOUCH_END, this._rightItemBtnopenView, this);
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._onHelpBtnHandler, this);
    }

    updateProgressBar() {
        this._commonProgressBar.curValue = 0;
        this.onDataUpdate();
    }

    private _onTouchDisplaceBtnHandler(): void {

        let uuid: string = this.originUuid;
        let code: number = this.targetCode;
        if (EntityDataLoader.Ins.checkEnough([[this._btn_displace.cost.type, this._btn_displace.cost.code, this._btn_displace.cost.num]], true, EntityGetWayType.Panel)) {

            if ((!this.originUuid && !this.drawingCode) || !this.targetCode) {
                PopMgr.Ins.show(i18n("请放入护身符或图纸"));
                return;
            }


            if (this.drawingCode) {
                if (this.drawingCode == this.targetCode) {
                    PopMgr.Ins.show(`不能置换相同图纸`)
                    return
                }
                ActivityModule.Ins.doCommonOperation({
                    code: this.code,
                    jsonArgs: JSON.stringify({ type: this._curEntityType, replacementInfo: [{ oldCode: this.drawingCode, newCode: this.targetCode, num: 1, chosenAttr: 0 }] })
                })
            } else {

                let originRuneInfo = RuneModule.Ins.getRuneByUuid(this.originUuid);
                let originRuneConfig = RuneLO.get(originRuneInfo.code);
                if (originRuneConfig.level >= 6 && !ActivityModule.Ins.actSelectAttr) {
                    PopMgr.Ins.show(`请先选择6级护身符自选属性`)
                    return
                }
                if (code == originRuneConfig.code) {
                    PopMgr.Ins.show(`不能置换同等级的同类护身符`)
                    return
                }

                if (RuneLO.get(code).level != originRuneConfig.level) {
                    PopMgr.Ins.show(`请选择相同等级的护身符`)
                    return
                }

                ActivityModule.Ins.doCommonOperation({
                    code: this.code,
                    jsonArgs: JSON.stringify({ type: this._curEntityType, replacementInfo: [{ uuid: uuid, code: code, chosenAttr: ActivityModule.Ins.actSelectAttr }] })
                })
            }

            this._probar_spine.node.active = true;
            this._probar_spine.setCompleteListener(() => {
                this._probar_spine.node.active = false;
                this._probar_spine.setCompleteListener(null);
            })
            this._commonProgressBar.curValue += 100;
            this._probar_spine.play("ui_wsjnanguajijiangli_1", false, true);

        }

    }

    private _onDisplaceBtnCallBackHander(args1, args2): void {
        PopMgr.Ins.show(i18n("置换成功"));
        EntityDataParser.Ins.handleClientRewardAndCost(args2[1].clientReward, args2[1].clientCost, true);
        this.originUuid = ActivityModule.Ins.actOriginRuneUuid = undefined;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode = undefined;
        this.drawingCode = ActivityModule.Ins.actTargetDrawingCode = 0;
        this.updateTween();
        this.updateCost();
        this.updateRuneItem();
    }

    onDataUpdate() {
        this.originUuid = ActivityModule.Ins.actOriginRuneUuid;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode;
        this.drawingCode = ActivityModule.Ins.actTargetDrawingCode;
        this.updateTween();
        this.updateCost();
        this.updateRuneItem();
    }

    updateView(args: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;

        // if (!info || !data) {
        //     console.error("没有活动数据，code:", this.code);
        //     return;
        // }

        if (this.code == EActivityType_Activity_Enum.Replacement) {
            this._bg.source = 'activity/ui/338/wsj_img_bg3'
            this._tittle_338.string = '女巫的实验室'
            this._box1.source = 'activity/ui/338/ui/wsj_img_nangua'
            this._box2.source = 'activity/ui/338/ui/wsj_img_nangua2'
        }
        else {
            this._bg.source = 'activity/ui/338/yr_img_shiyanshi'
            this._tittle_338.string = '护身符置换'
            this._box1.source = 'activity/ui/338/ui/yr_img_baoxiang1'
            this._box2.source = 'activity/ui/338/ui/yr_img_baoxiang2'
        }

        this.updateCost();
        this.updateTween();
        this.updateRuneItem();
    }

    updateTween() {
        cc.Tween.stopAllByTarget(this._img_add_0.node);
        cc.Tween.stopAllByTarget(this._img_add_1.node);
        UIUtils.blink(this._img_add_0.node, 1).start();
        UIUtils.blink(this._img_add_1.node, 1).start();
    }

    updateCost() {
        let cost = []
        if (!this.originUuid && !this.drawingCode) {
            let config = this.info.config[0];
            this._curConfig = config[1][0];
            this._curEntityType = config[0]
            cost = this._curConfig[1][0]
        } else {
            if (this.originUuid) {
                let config = this.info.config[0];
                this._curEntityType = config[0]
                let runeInfo = RuneModule.Ins.getRuneByUuid(this.originUuid);
                let runeConfig = RuneLO.get(runeInfo.code);
                for (let index in config[1]) {
                    let item = config[1][index]
                    if (item[0] == runeConfig.color) {
                        this._curConfig = item
                        break
                    }
                }
                if (runeConfig.special) {
                    cost = this._curConfig[1][1]
                } else {
                    cost = this._curConfig[1][0]
                }
            } else {
                let config = this.info.config[1];
                this._curEntityType = config[0]
                this._curConfig = config[1][0];
                cost = this._curConfig[1][0]
            }
        }
        let loader = EntityDataLoader.Ins.getDataLoader({ type: cost[0], code: cost[1], num: cost[2] });
        let resourceBarItem: IResourseBarItemData = {
            type: cost[0],
            code: cost[1],
            num: loader.hasNum,
        }
        this._resourceBarItem.setData(resourceBarItem);
        let data: IEntityData = {
            type: cost[0],
            code: cost[1],
            num: cost[2],
        }
        this._btn_displace.cost = data;//消耗道具数
    }

    updateRuneItem() {

        // this._item_mask1.active = true;

        // if(this.originUuid && RuneModule.Ins.getRuneByUuid(this.originUuid).heroUuid){
        //     this.originUuid = ActivityModule.Ins.actOriginRuneUuid = undefined;
        //     this.targetCode = ActivityModule.Ins.actTargetRuneCode = undefined;
        // }

        if (this.originUuid) {
            // this._item_mask0.active = false;
            cc.Tween.stopAllByTarget(this._img_add_0.node);
            let originRuneInfo = RuneModule.Ins.getRuneByUuid(this.originUuid)
            let originRuneItemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, originRuneInfo.code) as HeroRuneDataLoader;
            this._originRuneItem.loader = originRuneItemLoader;
            this._originRuneItem.isShowNumLabel = false;
            this._originRuneItem.isShowNameLabel = true;
            this._originRuneItem.itemNameBg = 'rank/ui/rank/phb_img_mingzik';
        }

        if (this.drawingCode) {
            cc.Tween.stopAllByTarget(this._img_add_0.node);

            this._originRuneItem.data = {
                type: EEntityType_Common_Enum.EEntityTypeItem,
                code: this.drawingCode
            };
            this._originRuneItem.isShowNumLabel = false;
            this._originRuneItem.isShowNameLabel = true;
            this._originRuneItem.itemNameBg = 'rank/ui/rank/phb_img_mingzik';
        }


        if (this.targetCode && (this.originUuid && RuneModule.Ins.getRuneByUuid(this.originUuid).code != this.targetCode)) {
            // this._item_mask1.active = false;
            cc.Tween.stopAllByTarget(this._img_add_1.node);
            let targetRuneItemLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, this.targetCode) as HeroRuneDataLoader;
            this._targetRuneItem.loader = targetRuneItemLoader;
            this._targetRuneItem.isShowNumLabel = false;
            this._targetRuneItem.isShowNameLabel = true;
            this._targetRuneItem.itemNameBg = 'rank/ui/rank/phb_img_mingzik';
        }
        if (this.targetCode && this.drawingCode) {
            // this._item_mask1.active = false;
            cc.Tween.stopAllByTarget(this._img_add_1.node);
            this._targetRuneItem.data = {
                type: EEntityType_Common_Enum.EEntityTypeItem,
                code: this.targetCode
            };
            this._targetRuneItem.isShowNumLabel = false;
            this._targetRuneItem.isShowNameLabel = true;
            this._targetRuneItem.itemNameBg = 'rank/ui/rank/phb_img_mingzik';
        }


        if (this.originUuid || this.drawingCode) {
            this._item_mask0.active = false;
            this._originRuneItem.node.active = true;
        } else {
            this._item_mask0.active = true;
            this._originRuneItem.node.active = false;
        }

        if (this.targetCode) {
            this._item_mask1.active = false;
            this._targetRuneItem.node.active = true;
        } else {
            this._item_mask1.active = true;
            this._targetRuneItem.node.active = false;

        }



    }

    _leftItemBtnopenView() {
        let data: ActView338RuneSelectData = {
            itemType: RuneSelect_Item_Type.Rune,
            runeData: null,
            pos: null,
            heroUUid: null,
            runeSelectType: RuneSelect_Type.Put_On
        }
        UIMgr.Ins.open(ActView338RuneSelect, UILayerType.View, data);
    }

    _rightItemBtnopenView() {
        if (!this.originUuid && !this.drawingCode) {
            PopMgr.Ins.show(i18n("请放入护身符或图纸"));
            return;
        }
        let data: ActView338RuneSelectData = {
            itemType: this.originUuid ? RuneSelect_Item_Type.Rune : RuneSelect_Item_Type.Drawing,
            runeData: null,
            pos: null,
            heroUUid: null,
            runeSelectType: RuneSelect_Type.Select
        }
        UIMgr.Ins.open(ActView338RuneSelect, UILayerType.View, data);
    }

    hide(): void {
        super.hide();
        this.originUuid = ActivityModule.Ins.actOriginRuneUuid = undefined;
        this.targetCode = ActivityModule.Ins.actTargetRuneCode = undefined;
        this.drawingCode = ActivityModule.Ins.actTargetDrawingCode = undefined;

    }

    /**
     * 打开玩法说明
     */
    private _onHelpBtnHandler(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: 100000 + this.code,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0))
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

}