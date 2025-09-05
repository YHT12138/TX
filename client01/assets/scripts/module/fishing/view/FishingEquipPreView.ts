// /*
//  * @Author: jinkyle.li
//  * @Date: 2022-11-08 22:21:01
//  * @Last Modified by:   jinkyle.li
//  * @Last Modified time: 2022-11-08 22:21:01
//  */


// import { ListView } from "../../../component/ui/list/ListView";
// import { BasePanel } from "../../../core/view/compoment/BasePanel";
// import { Dictionary } from "../../../extension/basecore/Dictionary";
// import { RefClass } from "../../../extension/basecore/RefDecorator";
// import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
// import { GameSprite } from "../../../extension/game/GameSprite";
// import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
// import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
// import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";

// export interface IEquipPreViewData {
//     icon: string;
//     bgIcon: string;
//     level: string;
//     name: string;
//     attr: Dictionary<number, number>;
//     attrType: number;
//     clickCallBack: Function;
// }

// @RefClass
// export class FishingEquipPreView extends BasePanel {

//     private _equipBg: GameSprite;
//     private _equipIcon: GameSprite;
//     private _equipName: cc.Label;
//     private _equipLevel: cc.Label;
//     private _listView: ListView;
//     private _selectBtn: CommonButtonComponent;

//     private _params: IEquipPreViewData;

//     public constructor() {
//         super();
//         this.skinName = "fishing/prefabs/fishingEquipPreView";
//     }

//     public init(root: cc.Node): void {
//         super.init(root);
//         this._equipBg = this.ResBase.getComponent("equipBg", GameSprite);
//         this._equipIcon = this.ResBase.getComponent("equipIcon", GameSprite);
//         this._equipName = this.ResBase.getComponent("equipName", cc.Label);
//         this._equipLevel = this.ResBase.getComponent("equipLevel", cc.Label);
//         this._listView = this.ResBase.getComponent("listView", ListView);
//         this._selectBtn = this.ResBase.getComponent("selectBtn", CommonButtonComponent);
//     }

//     protected addEvents(): void {
//         super.addEvents();
//         this._selectBtn.addListener(BtnEventType.OnTouchTap, this._onSelect, this);

//     }

//     protected removeEvents(): void {
//         super.removeEvents();
//         this._selectBtn.removeListener(BtnEventType.OnTouchTap, this._onSelect, this);
//     }

//     public initRunData(args: IEquipPreViewData) {
//         super.initRunData();
//         this._params = args;
//         // this._equipBg.source = ITEM_COLOR_2_FRAME[args.color]
//         // this._equipIcon.source =
//         this._equipName.string = this._params.name
//         this._equipLevel.string = this._params.level

//         let attrList: any[] = [];
//         this._params.attr.foreach((key, attrValue) => {
//             let type = Number(key);
//             let value = Number(attrValue);
//             attrList.push({ type: type, value: value, valuePrefix: '+', toFixed: 2, attrType: this._params.attrType });
//         })
//         this._listView.setItemComponent(SimpleAttrComponent)
//         this._listView.dataProvider = attrList;
//     }

//     public updateView(arg?: { info: Fish_GameDef_S2C }): void {
//         super.updateView(arg);
//     }

//     private _onSelect() {
//         this.close()
//         this._params?.clickCallBack()
//     }
// }