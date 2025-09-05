import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { GameSpine } from "../../../../extension/game/GameSpine";


const { ccclass, property } = cc._decorator;

export interface ActView385ItemData {
    /**步数1或者2代表是特殊奖励 */
    step: number
    itemInfo: number[][]
    useId: number
    isGet: boolean

    topClickFun: Function
}


@ccclass
export class ActView385Item extends cc.Component implements IListItem {

    index: number;

    @property(cc.Node)
    rewNode: cc.Node = null;

    @property(GameSpine)
    spineUse: GameSpine = null;

    @property(GameSpine)
    frameSpine: GameSpine = null;


    @property(cc.Node)
    specialNodeTip: cc.Node = null;


    private _data: ActView385ItemData = undefined

    get data() {
        return this._data
    }
    set data(value: ActView385ItemData) {
        this._data = value;
        this.spineUse.setCompleteListener(null);
        let baseComp = this.rewNode.getComponent(BaseItem);
        if (this._data.topClickFun && this._data.isGet) {
            this.spineUse.node.active = true;
            this.spineUse.source = 'activity/ui/348/spine/ui_migong_chuansongmen';
            this.spineUse.play('ui_migong_chuansongmen', true, true);
            this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);
            baseComp.touchEnable = false;
        }
        else {
            this.spineUse.node.active = false;
            this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
            baseComp.touchEnable = true;
        }

        baseComp.data = {
            type: this._data.itemInfo[0][0],
            code: this._data.itemInfo[0][1],
            num: this._data.itemInfo[0][2],
        };
        let gray = this._data.isGet;
        if (this._data.topClickFun) gray = false;
        UIUtils.setGrey(this.node, gray);

        if (this._data.step == 1 || this._data.step == 2) {
            this.frameSpine.node.active = true;
            this.frameSpine.source = 'resources/spine/newui/ui_wupinkuang/ui_wupinkuang.json';
            this.frameSpine.play('ui_wupinkuang', true, true);
            this.specialNodeTip.active = true;
        }
        else {
            this.frameSpine.node.active = false;
            this.specialNodeTip.active = false;
        }
    }



    protected onDisable(): void {
        this.spineUse.setCompleteListener(null);
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
    }

    private _click() {
        //跳关
        if (this._data.topClickFun && this._data.isGet) {
            this._data.topClickFun();
            this._data.topClickFun = undefined;
        }
    }

    public playGetSpine(newData: ActView385ItemData) {
        if (newData) {
            this.spineUse.source = 'activity/ui/385/spine/ui_jfcc';
            this.spineUse.node.active = true;
            this.spineUse.setCompleteListener(() => {
                this.spineUse.setCompleteListener(null);
                this.data = newData;
            })
            this.spineUse.play('ui_jfcc', false, true);
        }
    }




}
