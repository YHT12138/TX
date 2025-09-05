import { BaseItem } from "../../../component/ui/item/BaseItem";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { BagMagicalDetailView, BagMagicalDetailViewData } from "./BagMagicDetailView";
import { BagConverSelectView, BagConverSelectViewData } from "./BagConvertSelectView";
import { BagConverSelectItemCompData } from "./BagConvertSelectItemComp";
import { MagicalModule } from "../../magical/MagicalModule";
import { RuneModule } from "../../rune/RuneModule";
import { RuneLO } from "../../../config/RuneLO";
import { Magical_GameDef_S2C, Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BagProxy } from "../../../proxy/proxy/BagProxy";
import { BagModule } from "../BagModule";
import { BagModuleEventType } from "../types/BagModuleEventType";
import { EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";

import { GameButton } from "../../../extension/game/GameButton";
import { CommonRulerHelperViewVo, CommonRulerHelperView } from "../../common/CommonRulerHelperView";

@RefClass
export class ItemBeItemView extends BasePanel {
    private _ColorBtn: CommonButtonComponent;
    private _leftItem: BaseItem;
    private _rightItem: BaseItem;
    private _leftEmpty: cc.Node;
    private _img_add_0: cc.Node;
    private _pushName: GameLabel;
    private _btn_help: CommonButtonComponent;
    private _tittle_338: GameLabel;
    private _btnClose: GameButton;

    private _rightLoader: IEntityDataLoader = undefined

    private _viewItemLoader: ItemDataLoader = undefined

    private _curLeftUUid: string = undefined

    public constructor() {
        super()
        this.skinName = 'bag/prefabs/view/itemBeItemView'
    }
    public init(root: cc.Node) {
        super.init(root)
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._leftItem = this.ResBase.getComponent("originRuneItem", BaseItem);

        this._rightItem = this.ResBase.getComponent("targetRuneItem", BaseItem);

        this._leftEmpty = this.ResBase.getNode("item_mask0");
        this._img_add_0 = this.ResBase.getNode("img_add_0");
        this._pushName = this.ResBase.getComponent("pushName", GameLabel);

        this._tittle_338 = this.ResBase.getComponent("tittle_338", GameLabel);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);

    }

    public updateView(args: ItemDataLoader): void {
        if (!args) {
            return
        }
        this._leftEmpty.active = true;
        this._leftItem.node.parent.active = false
        this._rightItem.node.parent.active = true
        this._viewItemLoader = args
        let rightType = undefined
        let rightCode = undefined

        this._curLeftUUid = undefined
        let config = JSON.parse(args.config.effect)

        rightCode = config[0]
        if (args.config.type == EPropType_Prop_Enum.EPropTypeMagicalExchange) {
            //武器转换
            this._tittle_338.string = i18n('武器转换')
            this._pushName.string = i18n('请选择武器')
            rightType = EEntityType_Common_Enum.EEntityTypeMagical
            this._rightItem.touchEnable = false
        }
        else if (args.config.type == EPropType_Prop_Enum.EPropTypeRuneExchange) {
            //护身符转换
            this._tittle_338.string = i18n('护身符转化')
            this._pushName.string = i18n('请选择护身符')
            rightType = EEntityType_Common_Enum.EEntityTypeRune
            this._rightItem.touchEnable = true
        }
        cc.Tween.stopAllByTarget(this._img_add_0);
        UIUtils.blink(this._img_add_0, 1).start();





        this._rightLoader = EntityDataLoader.Ins.getDataLoader({ type: rightType, code: rightCode })
        this._rightItem.loader = this._rightLoader
        this._leftItem.touchEnable = false

        this._leftItem.isShowNameLabel = true
        this._rightItem.isShowNameLabel = true
        this._leftItem.isShowNumLabel = false
        this._rightItem.isShowNumLabel = false
        this._leftItem.isShowLevelLabel = false
    }

    private _leftClick() {
        this._leftEmptyClick()
        // if (this._leftItem.data.type == EEntityType_Common_Enum.EEntityTypeRune) {

        //     // if (this._leftItem.loader) {
        //     //     let worldPos = this._leftItem.node.parent.convertToWorldSpaceAR(this._leftItem.node.position);
        //     //     this._leftItem.loader.showDetails(this._leftItem.actionType, new cc.Vec4(worldPos.x, worldPos.y, this._leftItem.node.width, this._leftItem.node.height));
        //     // }
        //     this._leftEmptyClick()

        // }
        // else if (this._leftItem.data.type == EEntityType_Common_Enum.EEntityTypeMagical) {
        //     this._leftEmptyClick()
        //     // return
        //     // let cfg = MagicalLO.get(this._leftItem.data.code);
        //     // if (cfg.type == MagicalType_Magical_Enum.Normal) {
        //     //     let param: IMagicalDetailPanelData = {
        //     //         myMagicalUuid: this._leftItem.data.uuid,
        //     //         notShowOperateBtn: true,
        //     //         notShowHero: true,
        //     //     }
        //     //     UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
        //     // }
        // }
    }


    protected addEvents(): void {
        this._rightItem.node.on(cc.Node.EventType.TOUCH_END, this._rightClick, this)
        this._leftItem.node.on(cc.Node.EventType.TOUCH_END, this._leftClick, this)
        this._leftEmpty.on(cc.Node.EventType.TOUCH_END, this._leftEmptyClick, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this._openHelpView, this)
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._proxyFun, this)
        BagModule.Ins.addListener(BagModuleEventType.UseBagItem, this.close, this)
        this._btnClose.addListener(BtnEventType.OnTouchEnd, this.close, this)
    }

    protected removeEvents(): void {
        cc.Tween.stopAllByTarget(this._img_add_0);
        this._rightItem.node.off(cc.Node.EventType.TOUCH_END, this._rightClick, this)
        this._leftItem.node.off(cc.Node.EventType.TOUCH_END, this._leftClick, this)

        this._leftEmpty.off(cc.Node.EventType.TOUCH_END, this._leftEmptyClick, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this._openHelpView, this)
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._proxyFun, this)
        BagModule.Ins.removeListener(BagModuleEventType.UseBagItem, this.close, this)
        this._btnClose.removeListener(BtnEventType.OnTouchEnd, this.close, this)

        this._curLeftUUid = undefined

    }

    private _proxyFun() {
        if (this._curLeftUUid && this._leftItem.node.parent.active) {
            let arr = [this._curLeftUUid]
            BagProxy.Ins.UsePropRequest({ code: this._viewItemLoader.code, num: 1, ext: JSON.stringify(arr) })
        }
        else {
            if (this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeMagical) {
                PopMgr.Ins.show(i18n("请先选择需要消耗的武器"))
            }
            else if (this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeRune) {
                PopMgr.Ins.show(i18n("请先选择需要消耗的护身符"))
            }
        }
    }

    private _openHelpView() {

        let moduleId = MODULE_Common_Enum.ExchangeRune

        if (this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            moduleId = MODULE_Common_Enum.ExchangeMagical
        }

        let vo: CommonRulerHelperViewVo = {
            moduleId: moduleId,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)

    }


    private _chooseFun(info: Magical_GameDef_S2C | Rune_GameDef_S2C, type: EEntityType_Common_Enum) {


        UIMgr.Ins.close(BagConverSelectView)
        if (this._curLeftUUid) {
            if (this._curLeftUUid == info.uuid) {
                //取消
                this._curLeftUUid = undefined;
                this._leftEmpty.active = true;
                this._leftItem.node.parent.active = false
                return
            }

        }
        this._curLeftUUid = info.uuid
        this._leftEmpty.active = false
        this._leftItem.data = { type: type, code: info.code, uuid: info.uuid }
        this._leftItem.node.parent.active = true
    }


    private _leftEmptyClick() {
        let dataList: BagConverSelectItemCompData[] = []
        let data: BagConverSelectViewData = {
            list: dataList,
            type: this._rightLoader.type
        }
        if (this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            let limit = JSON.parse(this._viewItemLoader.config.effect)[1]
            let limitLevel: number = limit[0]
            let magicMap = MagicalModule.Ins.uuid2MagicalMap
            magicMap.foreach((key, value) => {

                if (this._rightItem.data.code && value.code == this._rightItem.data.code) {
                    return
                }
                let loader = EntityDataLoader.Ins.getDataLoader({
                    type: EEntityType_Common_Enum.EEntityTypeMagical,
                    code: value.code,
                    uuid: value.uuid,
                    num: value.num,
                });

                let isLevelPass = loader.color == limitLevel

                //经验等于0，升星进度等于0
                if (isLevelPass && !value.heroUuid && value.level == 1 && value.starLevel == 0) {
                    let sortIndex = 0
                    if (this._curLeftUUid && this._curLeftUUid == value.uuid) {
                        sortIndex = 1
                    }

                    let isGary = false;
                    if (value.exp != 0 || !this._isOriMagic(value)) {
                        isGary = true
                    }


                    let magicData: BagConverSelectItemCompData = {
                        itemInfo: value,
                        type: this._rightLoader.type,
                        onClick: this._chooseFun.bind(this),
                        curChooseUUid: this._curLeftUUid,
                        sortIndex: sortIndex,
                        isGary: isGary
                    }
                    data.list.push(magicData)
                }
            })

        }
        else if (this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeRune) {
            //选择界面
            let limit = JSON.parse(this._viewItemLoader.config.effect)[1]
            let limitType = limit[0]
            let limitLevel = limit[1]

            let runeListInfo = RuneModule.Ins.runeList
            runeListInfo.forEach((value) => {

                if (this._rightItem.data.code && value.code == this._rightItem.data.code) {
                    return
                }
                if (!value.heroUuid) {
                    let config = RuneLO.get(value.code);
                    let isLevelPass = config.type == limitType
                    if (limitType == 0) {
                        //预留不限制等级
                        isLevelPass = true
                    }
                    if (isLevelPass && config.level == limitLevel) {
                        let sortIndex = 0
                        if (this._curLeftUUid && this._curLeftUUid == value.uuid) {
                            sortIndex = 1
                        }
                        let runData: BagConverSelectItemCompData = {
                            itemInfo: value,
                            type: this._rightLoader.type,
                            onClick: this._chooseFun.bind(this),
                            curChooseUUid: this._curLeftUUid,
                            sortIndex: sortIndex,
                            isGary: false
                        }
                        data.list.push(runData)
                    }
                }
            })
        }
        if (data.list.length > 1) {
            data.list.sort((a, b) => {
                if (a.sortIndex != b.sortIndex) {
                    return b.sortIndex - a.sortIndex;
                }
                let originDataA = a.isGary;
                let originDataB = b.isGary;

                if ((originDataA && !originDataB) || (originDataB && !originDataA)) {
                    if (originDataA) {
                        return 1
                    }
                    if (originDataB) {
                        return -1

                    }

                }


            })

        }



        UIMgr.Ins.open(BagConverSelectView, UILayerType.View, data)
    }


    private _isOriMagic(val: Magical_GameDef_S2C) {
        let entry = val.entry
        for (let i = 0; i < entry?.length; ++i) {
            let entryInfo = entry.getValueByIndex(i);
            if (entryInfo.level != 0) {
                return false
            }
        }
        return true;

    }

    private _rightClick() {
        if (this._rightLoader && this._rightLoader.type == EEntityType_Common_Enum.EEntityTypeMagical) {
            let data: BagMagicalDetailViewData = {
                itemInfo: this._rightLoader,
                leftMagic: undefined
            }
            if (this._curLeftUUid && this._leftItem.node.parent.active) {
                //左边属性放在右边
                let magic = MagicalModule.Ins.getMagical(this._curLeftUUid)
                data.leftMagic = magic
            }
            UIMgr.Ins.open(BagMagicalDetailView, UILayerType.View, data)
        }
    }

}

