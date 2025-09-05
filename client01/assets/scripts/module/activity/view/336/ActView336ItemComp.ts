import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { ComponentListener } from "../../../../extension/eventListener/ComponentListener";
import { NoticeMgr } from "../../../notice/NoticeMgr";


const { ccclass, property } = cc._decorator;

export interface ActView336ItemCompData {
    day: number
    choose: boolean
    /**任务是否完成 */
    complete: boolean
    /**奖励领取了吗 */
    isReceive: boolean
}

export enum ActView336ItemCompEvent {
    clickEvent
}


@ccclass
export class ActView336ItemComp extends ComponentListener<ActView336ItemCompEvent, ActView336ItemComp> {


    @property(cc.Label)
    dayLb: cc.Label = null;

    @property(cc.Node)
    light_node: cc.Node = null;

    @property(cc.Node)
    choose_node: cc.Node = null;


    private _data: ActView336ItemCompData = undefined

    get data() {
        return this._data
    }

    set data(value: ActView336ItemCompData) {
        this._data = value
        this.dataChange()
    }

    dataChange() {
        let data = this._data
        this.light_node.active = data.complete
        this.dayLb.string = i18n`第${data.day}天`
        this.choose_node.active = data.choose

        if (data.isReceive || data.choose || data.complete) {
            this.dayLb.node.color = (new cc.Color()).fromHEX('ffe46e')
        }
        else {
            this.dayLb.node.color = (new cc.Color()).fromHEX('d19543')
        }

        if (!data.isReceive && data.complete) {
            let pos = new cc.Vec3(50, -20)
            NoticeMgr.Ins.addNoticeImg(this.dayLb.node, pos)
        }
        else {
            NoticeMgr.Ins.removeNoticeImg(this.dayLb.node)
        }

    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickFunc, this)
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickFunc, this)
    }

    clickFunc() {
        this.dispatchEvent(ActView336ItemCompEvent.clickEvent, this._data.day)
    }


}
