/*
 * @Author: jinkyle.li
 * @Date: 2022-11-08 22:21:01
 * @Last Modified by:   jinkyle.li
 * @Last Modified time: 2022-11-08 22:21:01
 */


import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { UseBait_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { EPropType_Prop_Enum } from "../../../proxy/proto/PropProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { BagModule } from "../../bag/BagModule";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { FishBaitItemComponent } from "../component/FishBaitItemComponent";
import { FishingEventType } from "../FishingEventType";
import { FishingModule } from "../FishingModule";

@RefClass
export class FishingBaitView extends BasePanel {

    private _content: ScrollerListComponent<any>;

    private _curInfo: FishBaitItemComponent;
    private _baitLoader: any;
    private _btn_close: GameButton;


    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingBaitView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._content.setItemComponent(FishBaitItemComponent);
        this._curInfo = this.ResBase.getComponent("gp_cur_item", FishBaitItemComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        FishingModule.Ins.setNoticeNewBait(false);
        FishingModule.Ins.addListener(FishingEventType.FishingBaitUpdate, this.updateView, this);
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        FishingModule.Ins.removeListener(FishingEventType.FishingBaitUpdate, this.updateView, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public initRunData(args: any) {
        super.initRunData();
    }

    private _onItemTap(code: number) {
        if(code > 0){
            let c2s = new UseBait_Fishing_C2S();
            c2s.code = code
            FishingProxy.Ins.UseBaitRequest(c2s);
        }
        this.close();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let defaultBait = new ItemDataLoader();
        let defaultCode = Number(ConstLO.get('FishingNormalBait').constValue)
        defaultBait.init({
            type: EEntityType_Common_Enum.EEntityTypeItem,
            code: defaultCode,
            num: 1,
        })

        //当前

        let curCode = FishingModule.Ins.fishingInfo.bait;
        let curNum = BagModule.Ins.getItemNumByID(curCode);

        let curLoader = EntityDataLoader.Ins.getDataLoader({type: EEntityType_Common_Enum.EEntityTypeItem, code: FishingModule.Ins.fishingInfo.bait, num : curNum})

        this._curInfo.data = {loader: curLoader, isDefault: curLoader.code == defaultCode, cb: this._onItemTap.bind(this)}

        let items = BagModule.Ins.getItemByType(EPropType_Prop_Enum.EPropTypeFishBait);

        let dataList: any[] = [];

        if(this._curInfo.data.loader.code != defaultBait.code){
            dataList.push({ loader: defaultBait, isDefault: true, cb: this._onItemTap.bind(this)});
        }

        items.forEach((item: ItemDataLoader) => {
            if(item.hasNum > 0 && this._curInfo.data.loader.code != item.code){
                dataList.push({ loader: item, isDefault: item.code == defaultCode, cb: this._onItemTap.bind(this)})
            }
        })
        // for (let index = dataList.length; index < 20; index++) {
        //     dataList.push({ loader: undefined })
        // }
        this._content.dataProvider = dataList;
    }
}