// import { ListView } from "../../component/ui/list/ListView";
// import { GeneralConfig } from "../../core/constant/GeneralConfig";
// import { PopMgr } from "../../core/popMessage/PopMgr";
// import { BaseView } from "../../core/view/compoment/BaseView";
// import { RefClass } from "../../extension/basecore/RefDecorator";
// import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
// import { GameLabel } from "../../extension/game/GameLabel";
// import { GameSpine } from "../../extension/game/GameSpine";
// import { HaloProxy } from "../../proxy/proxy/HaloProxy";
// import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
// import { PopAttrMgr } from "../popAttr/PopAttrMgr";
// import { HaloModule } from "./HaloModule";
// import { HaloEventType, HaloItemCompData, HaloStatus } from "./comp/HaloEventType";
// import { HaloUpStarAttrItemComp, HaloUpStarAttrItemCompData } from "./comp/HaloUpStarAttrItemComp";

// import { IHeroAttrItemComponentData } from "../common/component/HeroAttrItemComponent";
// import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
// import { HaloProViewItemComp, HaloProViewItemCompData } from "./comp/HaloProViewItemComp";
// import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
// import { HaloLO } from "../../config/HaloLO";
// import { List } from "../../extension/basecore/List";
// import { UpGradeBless_Halo_C2S } from "../../proxy/proto/HaloProto";


// export interface HaloProSubViewData {
//     haloData: HaloItemCompData

// }
// @RefClass
// export class HaloProSubView extends BaseView {
//     private _heroAttrs: ListView;
//     protected _haloList: ScrollerListComponent<HaloProViewItemCompData>;

//     private _allProgressNum: GameLabel;
//     private _useSpine11: GameSpine;
//     private _barmark: cc.Node;

//     private _maxLevelTips: GameLabel;
//     private _changeIndex: number = undefined;
//     private _toggle_skip: cc.Toggle;
//     private _damageNum: GameLabel;
//     private _tips: GameLabel;
//     private _viewData: HaloProSubViewData = undefined;
//     private _useBtn: CommonButtonComponent;
//     private MaxBlessPoint: number = 0;
//     private curBlessPoint: number = 0;
//     private uuidlist: List<string> = new List<string>();

//     public constructor() {
//         super()
//         this.skinName = 'halo/prefabs/haloProSubView'
//     }
//     public init(root: cc.Node) {
//         super.init(root, false)
//         this._heroAttrs = this.ResBase.getComponent("heroAttrs", ListView);
//         this._heroAttrs.setItemComponent(HaloUpStarAttrItemComp);


//         this._haloList = this.ResBase.getComponent("content", ScrollerListComponent);
//         this._haloList.setItemComponent(HaloProViewItemComp);
//         this._maxLevelTips = this.ResBase.getComponent("maxLevelTips", GameLabel);

//         this._allProgressNum = this.ResBase.getComponent("allProgressNum", GameLabel);
//         this._useSpine11 = this.ResBase.getComponent("useSpine11", GameSpine);
//         this._tips = this.ResBase.getComponent("tips", GameLabel);
//         this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
//         this._barmark = this.ResBase.getNode("barmark");
//         this._damageNum = this.ResBase.getComponent("damageNum", GameLabel);
//         this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
//         this.MaxBlessPoint = HaloModule.Ins.getHaloMaxBlessLv();
//         this._toggle_skip.isChecked = false;
//     }

//     public updateView(args: HaloProSubViewData): void {
//         if (!args) return;
//         this._viewData = args;
//         this._updateList();
//         this._updatePro()
//         // this._updateBtn();
//         // this._updateLevelAttr();
//     }

//     private _updateList() {
//         let data = this._getHaloLevelConifg();
//         let refineC = HaloModule.Ins.getHaloBlessConfig(data.level);
//         let cur: number[][] = JSON.parse(refineC.attr);
//         let dataList: HaloUpStarAttrItemCompData[] = [];
//         cur.forEach((value) => {
//             let type = value[0];
//             let num = value[1];
//             let attName = GeneralConfig.getAttrName(type);
//             let endNum = num ? GeneralConfig.getAttrValue(type, num) : 0;
//             let dd = GeneralConfig.getAttrSuffix(type);
//             let ccc: HaloUpStarAttrItemCompData = {
//                 iconSource: GeneralConfig.getAttrIcon(type),
//                 iconName: attName,
//                 midString: '',
//                 endNum: endNum,
//                 addNum: 0,
//                 suffix: dd
//             };
//             dataList.push(ccc);
//         })

//         let halolistdata: HaloProViewItemCompData[] = [];
//         let halolist = HaloModule.Ins.getHaloList();
//         halolist.foreach((key, value) => {
//             if (value.uuid == this._viewData.haloData.haloProxyData.uuid) return;
//             let c: HaloProViewItemCompData = {
//                 halo: {
//                     type: EEntityType_Common_Enum.EEntityTypeHalo,
//                     code: value.code,
//                     uuid: value.uuid,
//                 },
//                 onSelect: this._onHaloSelect.bind(this),
//                 color: HaloLO.get(value.code).color,
//             }
//             halolistdata.push(c);
//         })

//         halolistdata.sort((a, b) => {
//             return b.color - a.color
//         })

//         this._haloList.dataProvider = halolistdata;
//         this._heroAttrs.dataProvider = dataList;
//     }

//     private toggleCallBack() {
//         if (this._toggle_skip.isChecked) {
//             let halolistdata: HaloProViewItemCompData[] = [];
//             this.uuidlist = new List<string>();
//             this.curBlessPoint = 0
//             this._haloList.dataProvider.forEach((value) => {

//                 let maxBless = HaloModule.Ins.getHaloMaxBlessLv();
//                 if (this.curBlessPoint < maxBless) {
//                     this.uuidlist.push(value.halo.uuid);
//                     let halo = HaloModule.Ins.getHaloByUuid(value.halo.uuid)
//                     let haloConfig = HaloLO.get(halo.code);
//                     this.curBlessPoint += haloConfig.blessingNumber;
//                     let c: HaloProViewItemCompData = {
//                         halo: {
//                             type: EEntityType_Common_Enum.EEntityTypeHalo,
//                             code: value.halo.code,
//                             uuid: value.halo.uuid,
//                         },
//                         onSelect: this._onHaloSelect.bind(this),
//                         color: value.color,
//                         click: true
//                     }

//                     halolistdata.push(c);
//                 }
//                 else {
//                     let c: HaloProViewItemCompData = {
//                         halo: {
//                             type: EEntityType_Common_Enum.EEntityTypeHalo,
//                             code: value.halo.code,
//                             uuid: value.halo.uuid,
//                         },
//                         onSelect: this._onHaloSelect.bind(this),
//                         color: value.color
//                     }

//                     halolistdata.push(c);
//                 }

//             })
//             this._updatePro()

//             this._haloList.dataProvider = halolistdata;
//         } else {
//             this._updateList()
//             this.curBlessPoint = 0
//             this._updatePro()
//             this.uuidlist = new List<string>();
//         }
//         HaloModule.Ins.uuidBless = this.curBlessPoint;
//     }


//     private _getHaloLevelConifg(): { code: number, level: number, isGet: boolean } {
//         let haloCode = this._viewData.haloData.haloConfig.code;
//         let c = {
//             code: haloCode,
//             level: this._viewData.haloData.haloProxyData.blessPoint,
//             isGet: false,
//         }
//         if (HaloModule.Ins.getHaloByCode(haloCode)) {
//             c.isGet = true;
//         }
//         return c;
//     }

//     private _OnBtn() {
//         if (this.uuidlist.length == 0) {
//             PopMgr.Ins.show('请选择材料光环')
//             return;
//         }
//         let c: UpGradeBless_Halo_C2S = {
//             haloUuid: this._viewData.haloData.haloProxyData.uuid,
//             uuidList: this.uuidlist
//         }
//         HaloProxy.Ins.UpGradeBlessRequest(c);
//         this._toggle_skip.isChecked = false;
//     }

//     private _haloUpdate() {
//         if (this._changeIndex != undefined) {
//             let data = this._getHaloLevelConifg();
//             let config = HaloModule.Ins.getHaloBlessConfig(data.level);
//             let attr: number[][] = JSON.parse(config.attr)
//             let value = attr[this._changeIndex];
//             let ccc: HaloUpStarAttrItemCompData = this._heroAttrs.dataProvider[this._changeIndex];
//             let type = value[0];
//             let num = value[1];
//             let endNum = num ? GeneralConfig.getAttrValue(type, num) : 0;
//             let dd = GeneralConfig.getAttrSuffix(type);
//             ccc.endNum = endNum;
//             ccc.suffix = dd;


//             let comp = this._heroAttrs.content.node.children[this._changeIndex].getComponent(HaloUpStarAttrItemComp);
//             let pos = comp.endNum.node.convertToWorldSpaceAR(cc.Vec3.ZERO);
//             // pos.y -= 50;

//             let configPre = HaloModule.Ins.getHaloBlessConfig(data.level - 1);
//             let attrPre: number[][] = JSON.parse(configPre.attr)
//             let prevalue = attrPre[this._changeIndex];

//             PopAttrMgr.Ins.showAttrTips(type, num - prevalue[1], pos, 50, 0.7);
//             this._heroAttrs.updateOneItem(this._changeIndex, ccc);
//         }
//         this._updateLevelAttr();
//     }

//     protected addEvents(): void {
//         this._useBtn.addListener(BtnEventType.OnTouchEnd, this._OnBtn, this);
//         HaloModule.Ins.addListener(HaloEventType.haloUpdate, this._haloUpdate, this);

//         this._toggle_skip.node.on('toggle', this.toggleCallBack, this)

//     }

//     protected removeEvents(): void {
//         this._useBtn.removeListener(BtnEventType.OnTouchEnd, this._OnBtn, this);
//         HaloModule.Ins.removeListener(HaloEventType.haloUpdate, this._haloUpdate, this);
//         this._toggle_skip.node.off('toggle', this.toggleCallBack, this)
//         this._useSpine11.setCompleteListener(null);
//         HaloModule.Ins.uuidBless = 0
//     }



//     private _getHaloUpLevelConifg(): { code: number, level: number, isGet: boolean, star: number } {
//         let haloCode = this._viewData.haloData.haloConfig.code;
//         let status = this._viewData.haloData.status;

//         let c = {
//             code: haloCode,
//             level: HaloModule.Ins.haloMainLevel,
//             isGet: false,
//             star: 0
//         }
//         if (status == HaloStatus.weared || status == HaloStatus.actived) {
//             c.isGet = true;
//             c.star = this._viewData.haloData.haloProxyData.starLevel;
//         }
//         return c
//     }

//     private _updateLevelAttr() {
//         let haloInfo = this._getHaloUpLevelConifg();
//         let upLevelConfig = HaloModule.Ins.getHaloUpLevelDataByCodeAndLevel(haloInfo.level);
//         let configArr: number[][] = JSON.parse(upLevelConfig.attr);
//         let dataList: IHeroAttrItemComponentData[] = [];
//         // this._haloLevelUse.string = `Lv.${haloInfo.level}`;
//         configArr.forEach((value) => {
//             let type = value[0];
//             let num = value[1];
//             let c: IHeroAttrItemComponentData = {
//                 type: type,
//                 value: num,
//                 formatValue: true
//             }
//             dataList.push(c);
//         })
//         this._heroAttrs.dataProvider = dataList;
//     }

//     private _updatePro() {
//         let endwidth = 480 * this.curBlessPoint / this.MaxBlessPoint;
//         if (endwidth > 480) {
//             endwidth = 480
//         }
//         this._barmark.width = endwidth
//         this._allProgressNum.string = `${this.curBlessPoint}/${this.MaxBlessPoint}`;
//     }

//     private _onHaloSelect(uuid: string) {

//         if (this.uuidlist.indexOf(uuid) != -1) {
//             this.uuidlist.remove(uuid);
//         } else {
//             this.uuidlist.push(uuid);

//         }
//         this.curBlessPoint = 0
//         this.uuidlist.forEach((value) => {
//             let halo = HaloModule.Ins.getHaloByUuid(value)
//             let haloConfig = HaloLO.get(halo.code);
//             this.curBlessPoint += haloConfig.blessingNumber;
//         })
//         HaloModule.Ins.uuidBless = this.curBlessPoint;
//         this._updatePro()
//     }





// }