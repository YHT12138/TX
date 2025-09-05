// /*
//  * @Author: jinkyle.li
//  * @Date: 2022-11-08 22:21:01
//  * @Last Modified by:   jinkyle.li
//  * @Last Modified time: 2022-11-08 22:21:01
//  */


// import { BaseItem } from "../../../component/ui/item/BaseItem";
// import { ListView } from "../../../component/ui/list/ListView";
// import { ATTR_TYPE } from "../../../core/constant/ClientEnum";
// import { BasePanel } from "../../../core/view/compoment/BasePanel";
// import { RefClass } from "../../../extension/basecore/RefDecorator";
// import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
// import { UseBait_Fishing_C2S } from "../../../proxy/proto/FishingProto";
// import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
// import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
// import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
// import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
// import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
// import { FishingModule } from "../FishingModule";

// @RefClass
// export class FishingBaitDetailView extends BasePanel {

//     private _selectBtn: CommonButtonComponent;
//     private _base_item: BaseItem;
//     private _lb_desc: cc.Label;
//     private _lb_name: cc.Label;
//     private _listView: ListView;

//     private _baitLoader: ItemDataLoader;

//     public constructor() {
//         super();
//         this.skinName = "fishing/prefabs/fishingBaitDetailView";
//     }

//     public init(root: cc.Node): void {
//         super.init(root);
//         this._selectBtn = this.ResBase.getComponent("selectBtn", CommonButtonComponent);
//         this._base_item = this.ResBase.getComponent("base_item", BaseItem);
//         this._lb_desc = this.ResBase.getComponent("lb_desc", cc.Label);
//         this._lb_name = this.ResBase.getComponent("lb_name", cc.Label);
//         this._listView = this.ResBase.getComponent("listView", ListView);
//     }

//     protected addEvents(): void {
//         super.addEvents();
//         this._selectBtn.addListener(BtnEventType.OnTouchTap, this._onSelect, this)
//     }

//     protected removeEvents(): void {
//         super.removeEvents();
//         this._selectBtn.removeListener(BtnEventType.OnTouchTap, this._onSelect, this)
//     }

//     public initRunData(args: { data: ItemDataLoader }) {
//         super.initRunData();
//         this._baitLoader = args.data;
//         this._base_item.loader = this._baitLoader;
//         this._lb_name.string = this._baitLoader.name
//         this._lb_desc.string = this._baitLoader.desc

//         this._selectBtn.getComponent(CommonButtonComponent).enabled = this._baitLoader.code != FishingModule.Ins.fishingInfo.bait
//         this._selectBtn.isGrey = this._baitLoader.code == FishingModule.Ins.fishingInfo.bait

//         let dataList: any[] = [];
//         let effect = JSON.parse(this._baitLoader.config.effect)
//         effect.forEach((attrValue: number[]) => {
//             let type = attrValue[0]
//             let value = attrValue[1]
//             dataList.push({ type: type, value: value, valuePrefix: '+', toFixed: 2, attrType: ATTR_TYPE.Fishing });
//         })
//         this._listView.setItemComponent(SimpleAttrComponent)
//         this._listView.dataProvider = dataList;
//     }

//     public updateView(arg?: { info: Fish_GameDef_S2C }): void {
//         super.updateView(arg);
//     }

//     private _onSelect() {
//         this.close()
//         let c2s = new UseBait_Fishing_C2S();
//         c2s.code = this._baitLoader.code
//         FishingProxy.Ins.UseBaitRequest(c2s)
//     }
// }