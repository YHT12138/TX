/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:01 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-30 17:52:25
 */


import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { FishLO } from "../../../config/FishLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { FishDebugItemComponent } from "../component/FishDebugItemComponent";

@RefClass
export class FishDebugView extends BasePanel {

    private _content: ScrollerListComponent<any>;
    private btn_close: GameButton;

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingDebugView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this.btn_close = this.ResBase.getComponent("btn_close", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public initRunData(args: any) {
        super.initRunData();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let dataList = []
        FishLO.store.foreach((key, value) => {
            dataList.push(value.code)
        })
        this._content.setItemComponent(FishDebugItemComponent);
        this._content.dataProvider = dataList;
    }
}