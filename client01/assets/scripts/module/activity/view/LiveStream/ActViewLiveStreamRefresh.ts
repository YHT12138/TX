// import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
// import { UIMgr } from "../../../../core/manager/UIMgr";
// import { ConstListRender } from "../../../../core/render/ConstListRender";
// import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
// import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
// import { BasePanel } from "../../../../core/view/compoment/BasePanel";
// import { BaseView } from "../../../../core/view/compoment/BaseView";
// import { RefClass } from "../../../../extension/basecore/RefDecorator";
// import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
// import { GameButton } from "../../../../extension/game/GameButton";
// import { GameSprite } from "../../../../extension/game/GameSprite";
// import { UIEventType } from "../../../../extension/view/types/UIEventType";
// import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
// import { EColorType_Common_Enum } from "../../../../proxy/proto/CommonProto";
// import { BagModule } from "../../../bag/BagModule";
// import { IEntityData } from "../../../common/entites/base/IEntityData";
// import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
// import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
// import { ActivityModule } from "../../ActivityModule";

// export interface LiveStreamRefreshData {
//     id: number;
//     costArr: Array<Array<number>>;
//     showArr: Array<Array<number>>;
// }

// @RefClass
// export class ActViewLiveStreamRefresh extends BasePanel {
//     private _ScrollView: ScrollerListComponent<any>;
//     private _content_main: ConstListRender;
//     private _showItemNode: cc.Node;
//     private _contentNode: cc.Node;
//     private _name_bg_2: GameSprite;
//     private _itemBg: GameSprite;
//     private _itemDesc: cc.Label;
//     private _btnUse: GameButton;
//     private _itemIcon: GameSprite;
//     private _itemName: cc.Label;
//     private _img_arr: GameSprite;
//     private _itemNum: cc.Label;
//     private _btnUseLab: cc.Label;
//     private _close_btn: GameButton;
//     private _touchNode: GameButton;

//     private _params: Array<LiveStreamRefreshData> = null
//     private _curClickCode = 0
//     private _curClickIndex = 0
//     private code: number;

//     constructor() {
//         super()
//         this.skinName = "activity/prefabs/views/ActViewLiveStreamRefresh";
//     }

//     init(root: cc.Node) {
//         super.init(root);
//         this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent) as ScrollerListComponent<IEntityData>;
//         this._content_main = this.ResBase.getComponent("content_main", ConstListRender);
//         this._showItemNode = this.ResBase.getNode("showItemNode");
//         this._contentNode = this.ResBase.getNode("contentNode");
//         this._name_bg_2 = this.ResBase.getComponent("name_bg_2", GameSprite);
//         this._itemBg = this.ResBase.getComponent("itemBg", GameSprite);
//         this._itemDesc = this.ResBase.getComponent("itemDesc", cc.Label);
//         this._itemName = this.ResBase.getComponent("itemName", cc.Label);
//         this._itemNum = this.ResBase.getComponent("itemNum", cc.Label);
//         this._btnUse = this.ResBase.getComponent("btnUse", GameButton);
//         this._itemIcon = this.ResBase.getComponent("itemIcon", GameSprite);
//         this._img_arr = this.ResBase.getComponent("img_arr", GameSprite);
//         this._close_btn = this.ResBase.getComponent("close_btn", GameButton);
//         this._touchNode = this.ResBase.getComponent("touchNode", GameButton);
//     }

//     initRunData(args?: Array<LiveStreamRefreshData>) {
//         super.initRunData();
//         this._params = args;
//         this.code = EActivityType_Activity_Enum.LiveRefreshShop;
//         this.updateList();
//     }

//     updateList() {
//         let dataList = [];

//         for (let i = 0; i < this._params.length; i++) {
//             let cfg = this._params[i];
//             let id = cfg.id;
//             let cost = cfg.costArr;
//             let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0][0], cost[0][1]);
//             let pushData = {
//                 info: EntityDataLoader.Ins.getDataLoader({ type: cost[0][0], code: cost[0][1], num: loader.hasNum }),
//                 isChoose: false,
//                 id: id,
//             }
//             dataList.push(pushData);
//         }

//         dataList.sort((a, b) => {
//             if (a.info.hasNum == b.info.hasNum) {
//                 return a.id - b.id
//             } else {
//                 return b.info.hasNum - a.info.hasNum;
//             }
//         })

//         if (dataList.length > 0) {
//             if (this._curClickCode > 0) {
//                 let targetCode = this._curClickCode
//                 this._curClickCode = 0;
//                 this._curClickIndex = 0;
//                 for (let i = 0; i < dataList.length; i++) {
//                     let t = dataList[i];
//                     if (t.id == targetCode) {
//                         this._curClickCode = targetCode;
//                         this._curClickIndex = i;
//                         t.isChoose = true;
//                         break;
//                     }
//                 }
//             }
//             if (this._curClickCode <= 0) {
//                 this._curClickIndex = 0;
//                 this._curClickCode = dataList[this._curClickIndex].id;
//                 dataList[this._curClickIndex].isChoose = true;
//             }
//         }
//         this._ScrollView.replaceAll(dataList)
//         this.updateDescPart();
//     }

//     /** 更新道具描述 */
//     updateDescPart() {
//         if (this._ScrollView.dataProvider.length <= 0) {
//             this._btnUse.node.active = false;
//             this._contentNode.opacity = 0;
//             return;
//         }
//         let data = this._ScrollView.dataProvider[this._curClickIndex];
//         let info = data.info as ItemDataLoader;
//         this._itemDesc.string = info.config.desc;
//         this._itemBg.source = this.getColorBg(info.color);
//         this._itemIcon.source = info.icon;
//         this._itemNum.string = `x${NumberFormatUtils.formatNumStyle1(info.hasNum)}`
//         this._itemName.string = info.name;

//         if (info.hasNum <= 0) {
//             this._btnUse.getComponentInChildren(cc.Label).string = '获 取'
//         } else {
//             this._btnUse.getComponentInChildren(cc.Label).string = '使 用'
//         }
//     }

//     /** 道具品质颜色 */
//     getColorBg(color: number) {
//         switch (color) {
//             case EColorType_Common_Enum.EColorTypeGreen:
//                 return ResPathUtils.getTexturePath('common/item_frame/common_img_newpinzhikuang_1')
//             case EColorType_Common_Enum.EColorTypeBlue:
//                 return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_2")
//             case EColorType_Common_Enum.EColorTypePurple:
//                 return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_3")
//             case EColorType_Common_Enum.EColorTypeOrange:
//                 return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_4")
//             case EColorType_Common_Enum.EColorTypeRed:
//                 return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
//             case EColorType_Common_Enum.EColorTypeLegend:
//                 return ResPathUtils.getTexturePath("common/item_frame/common_img_newpinzhikuang_5")
//             default:
//                 return "";
//         }
//     }

//     protected addEvents() {
//         super.addEvents();

//         for (let i = 0; i < this._ScrollView.dataProvider.length; i++) {
//             let config = this._ScrollView.dataProvider[i];
//             BagModule.Ins.addItemListen(config.info.code, this.updateList, this);
//         }

//         this._ScrollView.addItemTouchEvent(this.touchItemCallBack, this);
//         this._btnUse.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
//         this._close_btn.addListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
//         this._touchNode.node.on(cc.Node.EventType.TOUCH_END, this._onClickDark, this);
//     }

//     protected removeEvents() {
//         super.removeEvents();

//         for (let i = 0; i < this._ScrollView.dataProvider.length; i++) {
//             let config = this._ScrollView.dataProvider[i];
//             BagModule.Ins.removeItemListen(config.info.code, this.updateList, this);
//         }
//         this._ScrollView.removeItemTouchEvent(this.touchItemCallBack, this);
//         this._btnUse.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
//         this._close_btn.removeListener(BtnEventType.OnTouchTap, this.clickCloseHandler, this);
//         this._touchNode.node.off(cc.Node.EventType.TOUCH_END, this._onClickDark, this);
//     }

//     /**
//      * 点击事件回调
//      * @param args 
//      * @param index 
//      * @param data 
//      */
//     private touchItemCallBack(args, index, data) {
//         if (this._curClickIndex == index) return
//         let dataList = this._ScrollView.dataProvider;
//         /** 重置状态 */
//         let preData = dataList[this._curClickIndex];
//         preData.isChoose = false;
//         this._ScrollView.updateItem(this._curClickIndex, preData);

//         /** 选中当前 */
//         this._curClickIndex = index;
//         let curData = dataList[this._curClickIndex];
//         curData.isChoose = true;
//         this._curClickCode = curData.id;
//         this._ScrollView.updateItem(this._curClickIndex, curData);
//         this.updateDescPart();
//     }

//     private _onClickUseBtn() {
//         let data = this._ScrollView.dataProvider[this._curClickIndex];
//         if (!data) return

//         let code = data.id;
//         if (EntityDataLoader.Ins.checkEnough([[data.info.type, data.info.code, data.info.hasNum]], true)) {
//             ActivityModule.Ins.doCommonOperation({
//                 code: this.code,
//                 jsonArgs: JSON.stringify({ oper: 2, refreshId: code })
//             })
//         }
//     }

//     private clickCloseHandler() {
//         this.close();
//     }

//     private _onClickDark(event) {
//         let pos = event.getLocation();
//         UIMgr.Ins.dispatchEvent(UIEventType.Close, pos);
//     }
// }