// /*
//  * @Author: jinkyle.li
//  * @Date: 2022-11-08 22:21:01
//  * @Last Modified by: jinkyle.li
//  * @Last Modified time: 2022-12-24 16:27:28
//  */


// import { ListView } from "../../../component/ui/list/ListView";
// import { FishHandbookLO } from "../../../config/FishHandbookLO";
// import { ATTR_TYPE } from "../../../core/constant/ClientEnum";
// import { UIMgr } from "../../../core/manager/UIMgr";
// import { BasePanel } from "../../../core/view/compoment/BasePanel";
// import { RefClass } from "../../../extension/basecore/RefDecorator";
// import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
// import { GameLabel } from "../../../extension/game/GameLabel";
// import { GameSprite } from "../../../extension/game/GameSprite";
// import { UILayerType } from "../../../extension/view/types/UILayerType";
// import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
// import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
// import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
// import { FishingModule } from "../FishingModule";
// import { FishingMainView } from "./FishingMainView";


// @RefClass
// export class FishingPreView extends BasePanel {
//     private _level: GameLabel;
//     private _handBookColor: GameSprite;
//     private _fishingBoxColor: GameSprite;
//     private _list_base_attr: ListView;
//     private _list_percent_attr: ListView;
//     private _list_handbook: ListView;
//     private _btn_gofishing: CommonButtonComponent;
//     private _crossline: GameSprite;
//     private _lb_empty_fishlist: GameLabel;
//     private _lb_empty_handbook: GameLabel;
//     private _bgImg: GameSprite;

//     public constructor() {
//         super();
//         this.skinName = "fishing/prefabs/fishingPreView";
//     }

//     public init(root: cc.Node): void {
//         super.init(root);
//         this._level = this.ResBase.getComponent("level", GameLabel);
//         this._handBookColor = this.ResBase.getComponent("handBookColor", GameSprite);
//         this._fishingBoxColor = this.ResBase.getComponent("fishingBoxColor", GameSprite);
//         this._list_base_attr = this.ResBase.getComponent("list_base_attr", ListView);
//         this._list_percent_attr = this.ResBase.getComponent("list_percent_attr", ListView);
//         this._list_handbook = this.ResBase.getComponent("list_handbook", ListView);
//         this._btn_gofishing = this.ResBase.getComponent("btn_gofishing", CommonButtonComponent);
//         this._crossline = this.ResBase.getComponent("crossline", GameSprite);
//         this._lb_empty_fishlist = this.ResBase.getComponent("lb_empty_fishlist", GameLabel);
//         this._lb_empty_handbook = this.ResBase.getComponent("lb_empty_handbook", GameLabel);
//         this._bgImg = this.ResBase.getComponent("bgImg", GameSprite);
//     }

//     protected addEvents(): void {
//         super.addEvents();
//         this._btn_gofishing.addListener(BtnEventType.OnTouchTap, this._onGoFishingClick, this)
//     }

//     protected removeEvents(): void {
//         super.removeEvents();
//         this._btn_gofishing.removeListener(BtnEventType.OnTouchTap, this._onGoFishingClick, this)
//     }

//     private async _onGoFishingClick() {
//         await UIMgr.Ins.showCloud()
//         this.close()
//         UIMgr.Ins.open(FishingMainView, UILayerType.View)
//     }

//     public initRunData(args: any) {
//         super.initRunData();
//         let fishInfo = args || FishingModule.Ins.fishingInfo
//         this._bgImg.node.height = !args ? 1063 : 1005
//         this._btn_gofishing.node.active = !args
//         this._level.string = `Lv.${fishInfo.level}`
//         this._fishingBoxColor.source = EQUIP_COLOR_CONFIG[fishInfo.level].colorIcon
//         this._handBookColor.source = EQUIP_COLOR_CONFIG[fishInfo.level].colorIcon
//         let baseAttrData = []
//         let percentAttrData = []
//         let baseAttrHub = {}
//         let percentAttrHub = {}
//         fishInfo.fishList?.forEach((fish) => {
//             fish.attr.foreach((type, value) => {
//                 if (type < 500) {
//                     if (!baseAttrHub[type]){
//                         baseAttrHub[type] = value
//                     }else{
//                         baseAttrHub[type] = baseAttrHub[type] + value
//                     }
//                 } else {
//                     if (!percentAttrHub[type]){
//                         percentAttrHub[type] = value
//                     }else{
//                         percentAttrHub[type] = percentAttrHub[type] + value
//                     }
//                 }
//             })
//         })
//         fishInfo.attr?.foreach((type, value) => {//别人的进来是是算好的
//             if (type < 500) {
//                 if (!baseAttrHub[type]){
//                     baseAttrHub[type] = value
//                 }else{
//                     baseAttrHub[type] = baseAttrHub[type] + value
//                 }
//             } else {
//                 if (!percentAttrHub[type]){
//                     percentAttrHub[type] = value
//                 }else{
//                     percentAttrHub[type] = percentAttrHub[type] + value
//                 }
//             }
//         })
//         for(let type in baseAttrHub){
//             let value = baseAttrHub[type]
//             baseAttrData.push({ type: type, value: value, toFixed: 2, attrType: ATTR_TYPE.Player });
//         }

//         for(let type in percentAttrHub){
//             let value = percentAttrHub[type]
//             percentAttrData.push({ type: type, value: value, appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Player });
//         }

//         this._list_base_attr.setItemComponent(SimpleAttrComponent)
//         this._list_base_attr.dataProvider = baseAttrData;
//         this._crossline.node.active = this._list_base_attr.node.active = baseAttrData.length > 0

//         this._list_percent_attr.setItemComponent(SimpleAttrComponent)
//         this._list_percent_attr.dataProvider = percentAttrData;

//         this._lb_empty_fishlist.node.active = baseAttrData.length == 0 && percentAttrData.length == 0

//         let specAttrData = []
//         let fishAttrHub = {}
//         fishInfo.handbookRecord?.forEach((code) => {
//             let handbookCfg = FishHandbookLO.get(code)
//             handbookCfg.rewardAttr.forEach((attr) => {
//                 let type = attr[0]
//                 let value = attr[1]
//                 if (!fishAttrHub[type]) {
//                     fishAttrHub[type] = value
//                 } else {
//                     fishAttrHub[type] = fishAttrHub[type] + value
//                 }

//             })
//         })
//         for (let type in fishAttrHub) {
//             specAttrData.push({ type: type, value: fishAttrHub[type], appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Player });
//         }

//         this._list_handbook.setItemComponent(SimpleAttrComponent)
//         this._list_handbook.dataProvider = specAttrData;

//         this._lb_empty_handbook.node.active = specAttrData.length == 0
//     }

//     public updateView(arg?: { info: Fish_GameDef_S2C }): void {
//         super.updateView(arg);
//     }
// }