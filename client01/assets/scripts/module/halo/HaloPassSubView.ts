
// import { BaseView } from "../../core/view/compoment/BaseView";
// import { RefClass } from "../../extension/basecore/RefDecorator";

// import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

// import { UIMgr } from "../../core/manager/UIMgr";
// import { UILayerType } from "../../extension/view/types/UILayerType";
// import { HaloProSelectItemCompData } from "./comp/HaloProSelectItemComp";
// import { BaseItem } from "../../component/ui/item/BaseItem";
// import { EntityActionType } from "../common/entites/types/EntityActionType";
// import { ResPathUtils } from "../../core/utils/ResPathUtils";
// import { GameLabel } from "../../extension/game/GameLabel";
// import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
// import { HaloModule } from "./HaloModule";
// import { EntityDataLoader } from "../common/entites/EntityDataLoader";
// import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
// import { PopMgr } from "../../core/popMessage/PopMgr";
// import { HaloDataLoader } from "../common/entites/loader/HaloDataLoader";
// import { HaloEventType } from "./comp/HaloEventType";


// export interface HaloPassSubViewData {
//     originUuid: string;

// }
// @RefClass
// export class HaloPassSubView extends BaseView {

//     private _viewData: HaloPassSubViewData = undefined;
//     protected _tips: cc.Label;
//     protected _originHaloItem: BaseItem;
//     protected _targetHaloItem: BaseItem;

//     protected _okBtn: CommonButtonComponent;
//     protected item_mask: cc.Node;
//     private _damageNum: GameLabel;
//     protected targetUuid: string = "";
//     private _targetitem: cc.Node;

//     public constructor() {
//         super()
//         this.skinName = 'halo/prefabs/haloPassSubView'
//     }

//     public init(root: cc.Node) {
//         super.init(root)
//         this._tips = this.ResBase.getComponent("tips", cc.Label);
//         this._originHaloItem = this.ResBase.getComponent("originHaloItem", BaseItem);
//         this._targetHaloItem = this.ResBase.getComponent("targetHaloItem", BaseItem);

//         this._okBtn = this.ResBase.getComponent("okBtn", CommonButtonComponent);
//         this.item_mask = this.ResBase.getNode("item_mask");

//         this._originHaloItem.touchEnable = true;
//         this._originHaloItem.actionType = EntityActionType.Detial;
//         this._originHaloItem.isShowNameLabel = true;
//         this._originHaloItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
//         this._originHaloItem.isShowNumLabel = false;

//         this._targetHaloItem.touchEnable = true;
//         this._targetHaloItem.actionType = EntityActionType.Detial;
//         this._targetHaloItem.isShowNameLabel = true;
//         this._targetHaloItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
//         this._targetHaloItem.isShowNumLabel = false;
//         this._targetitem = this.ResBase.getNode("targetitem");

//         this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);
//     }

//     public updateView(args: HaloPassSubViewData): void {
//         if (!args) return;
//         this._viewData = args;
//         // this._updateList();
//         // this._updateBtn();
//         // this._updateLevelAttr();

//         this._damageNum.string = `光环传承`;
//     }


//     private _updateHaloItem() {
//         let originHalo = HaloModule.Ins.getHaloByUuid(this._viewData.originUuid);
//         let originHaloLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHalo, code: originHalo.code, originData: originHalo }) as HaloDataLoader;
//         let originHaloName = originHaloLoader.name;
//         this._originHaloItem.loader = originHaloLoader;

//         let targetHaloInfo = HaloModule.Ins.getHaloByUuid(this.targetUuid);

//         if (targetHaloInfo) {
//             this.item_mask.active = false;
//             this._targetHaloItem.node.active = true;

//             let targetHaloLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHalo, code: targetHaloInfo.code, originData: targetHaloInfo }) as HaloDataLoader;
//             let targetHaloName = targetHaloLoader.name;
//             this._targetHaloItem.loader = targetHaloLoader;

//             // this._tips.string = `将<color=#e74e35>${originHaloName}</c>的等级装备无损转换至<color=#e74e35>${targetHaloName}</color>`;
//             this._tips.string = i18n`将${originHaloName}的等级培养度技能100%转移至${targetHaloName}`;
//         } else {
//             this.item_mask.active = true;
//             this._targetHaloItem.node.active = false;
//             this._tips.string = "";
//         }
//     }

//     private _onHaloSelect(info:HaloProSelectItemCompData) {
//         this.targetUuid = info.haloData.uuid;
//         this._updateHaloItem()
//     }

//     protected addEvents(): void {

//         this._okBtn.addListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
//         HaloModule.Ins.addListener(HaloEventType.haloPassSelect, this._onHaloSelect, this);
//         this._targetitem.on(cc.Node.EventType.TOUCH_END, this._onclick, this);
//     }

//     protected removeEvents(): void {

//         this._okBtn.removeListener(BtnEventType.OnTouchTap, this._onClickOkBtn, this);
//         HaloModule.Ins.removeListener(HaloEventType.haloPassSelect, this._onHaloSelect, this);
//         this._targetitem.off(cc.Node.EventType.TOUCH_END, this._onclick, this);

//         this.targetUuid = "";
//     }

//     private _onClickOkBtn(): void {
//         if (!this.targetUuid) {
//             PopMgr.Ins.show(i18n("未选中光环！"));
//             return;
//         }
//     }

//     private _onclick() {
//         let Sdata: HaloSelectViewdata = {
//             type: HaloEventType.haloPassSelect
//         }
//         UIMgr.Ins.open(HaloSelectView, UILayerType.View,Sdata);
//     }


// }