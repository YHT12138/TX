import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CanRecord_Friend_S2C } from "../../proxy/proto/FriendProto";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { FriendCanRecordItemComponent } from "./FriendCanRecordItemComponent";
import { FriendModule } from "./FriendModule";
import { FriendEventType } from "./types/FriendEventType";

@RefClass
export class FriendCanRecordPanel extends BasePanel {
    private _list: ScrollerListComponent<CanRecord_Friend_S2C>
    private _btn_close: CommonButtonComponent;
    private _module: FriendModule = FriendModule.Ins

    public constructor() {
        super()
        this.skinName = `friend/prefabs/friendCanRecordPanel`
    }

    public init(root: cc.Node) {
        super.init(root)

        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent)
        this._list = this.ResBase.getComponent("list", ScrollerListComponent)
        this._list.setItemComponent(FriendCanRecordItemComponent)
    }

    protected addEvents() {
        super.addEvents()
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        FriendModule.Ins.addListener(FriendEventType.CAN_RECORD_UPDATE, this._onRecordsUpdateHandler, this)
    }

    protected removeEvents() {
        super.removeEvents()
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        FriendModule.Ins.removeListener(FriendEventType.CAN_RECORD_UPDATE, this._onRecordsUpdateHandler, this)
    }

    public initRunData() {
        super.initRunData()
        this.getList()
    }

    public updateView(params?: any) {
        super.updateView(params)
        FriendProxy.Ins.GetCanRecordsRequest([]);
        FriendModule.Ins.addRecordFlag = false
    }

    /**
     * 刷新记录列表
     * @returns 
     */
    private _onRecordsUpdateHandler() {
        this.getList();
    }

    getList() {
        if (this._module.records) {
            this._list.dataProvider = this._module.records.getArray()
        } else {
            FriendProxy.Ins.GetCanRecordsRequest([]);
        }
    }

    protected onClose(): void {
        super.onClose();
    }
}