import { BaseComponent } from "../../extension/components/BaseComponent";
import { BaseItem } from "../../component/ui/item/BaseItem";
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { BagModule } from "./BagModule";
import { BagModuleEventType } from "./types/BagModuleEventType";

const { ccclass, property } = cc._decorator;


export interface BagItemUseCompData {
    type: number,
    code: number,
    num: number,
    isSelect: boolean,
    color: number,
    index: number,
    isShowToggle: boolean
}

@ccclass
export class BagItemUseComp extends BaseComponent {
    @property(cc.Toggle)
    toggle: cc.Toggle = undefined

    @property(BaseItem)
    baseItem: BaseItem = undefined

    @property(cc.Label)
    names: cc.Label = undefined

    @property(cc.Label)
    nums: cc.Label = undefined


    @property(cc.Node)
    clickNode_1?: cc.Node = undefined

    private _nodeEnable: boolean = false;


    private _data: BagItemUseCompData = null
    set data(value: BagItemUseCompData) {
        this._data = value

        this.updateItem();
    }
    get data() {
        return this._data
    }

    updateItem() {

        if (!this._nodeEnable || !this._data) { return }

        this.baseItem.isShowNameLabel = false
        this.baseItem.data = { type: this._data.type, code: this._data.code, num: this._data.num };


        let canTouch = [
            EEntityType_Common_Enum.EEntityTypeHero,
            EEntityType_Common_Enum.EEntityTypeRune,
            EEntityType_Common_Enum.EEntityTypeHeroArtifact,
            EEntityType_Common_Enum.EEntityTypeMagical,
            EEntityType_Common_Enum.EEntityTypeItem
        ].some((type) => this._data.type == type);
        this.baseItem.touchEnable = canTouch;

        //数量
        this.nums.string = 'x' + this._data.num
        //名字
        let loader = EntityDataLoader.Ins.getDataLoader({ type: this._data.type, code: this._data.code, num: this._data.num });
        this.names.string = loader.name;
        let color = COLOR_2_FONT_COLOR[loader.color];
        this.names.node.color = (new cc.Color()).fromHEX(color)


        if (this._data.isShowToggle) {
            this.updateToggle()
            this.toggle.node.active = true;
        }
        else {
            this.toggle.node.active = false;

        }


    }


    protected onEnable(): void {
        this.toggle.node.on('toggle', this.toggleStateChange, this);
        BagModule.Ins.addListener(BagModuleEventType.BagItemUseCheck, this.updateDataList, this)

        this.clickNode_1?.on(cc.Node.EventType.TOUCH_END, this.clickFun_1, this)
        this._nodeEnable = true;
        this.data = this._data;

    }
    protected onDisable(): void {
        this.toggle.node.off('toggle', this.toggleStateChange, this);
        BagModule.Ins.removeListener(BagModuleEventType.BagItemUseCheck, this.updateDataList, this)

        this.clickNode_1?.off(cc.Node.EventType.TOUCH_END, this.clickFun_1, this)


        this._nodeEnable = false;
    }

    clickFun_1() {
        this._data.isSelect = !this._data.isSelect
        this.updateToggle()

        BagModule.Ins.dispatchEvent(BagModuleEventType.BagItemUseCheck, { index: this._data.index, isSelect: this._data.isSelect })
    }

    toggleStateChange(event) {

        this._data.isSelect = event.isChecked;
        this.updateToggle()

        BagModule.Ins.dispatchEvent(BagModuleEventType.BagItemUseCheck, { index: this._data.index, isSelect: this._data.isSelect })
    }

    updateToggle() {
        if (this._data.isSelect) {
            this.toggle.check();
            this.toggle.isChecked = true
        }
        else {
            this.toggle.uncheck()
            this.toggle.isChecked = false
        }
    }

    updateDataList(args1, args2) {

        let info = args2[0];
        let index = info.index;

        if (info.isSelect && index == this._data.index) {
            this._data.isSelect = true;
        }
        else {
            this._data.isSelect = false
        }
        this.updateToggle()



        // // let isSelect = info.isSelect
        // if (this._data.index == index) return;
        // //除了自己以外选择的
        // if (this._data.isSelect) {
        //     this._data.isSelect = false;
        //     this.updateToggle()
        // }


    }




}
