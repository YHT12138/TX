import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";

// 选拔券 ID
const xuanBaQuan_code = 30000016;
// 勾玉 ID
const gouYu_code = 1;
// 魂火 ID list = [34200001,34200002,34200003,34200004,34200005]
const hunHuo_code_prefix = 3420000;

const { ccclass, property } = cc._decorator;

export interface ActView352ItemCompData {
    loader_1: IEntityDataLoader,
    /**是否展示锁图标 */
    isShowLock: boolean,
    /**是否展示选中框 */
    isShowChooseFrame: boolean,

    clickCb(itemData: ActView352ItemCompData): void,
    index: number
}

@ccclass
export  class ActView352ItemComp extends BaseComponent implements IListItem {

    @property(GameLabel)
    name_1: GameLabel = null;

    @property(cc.Node)
    lockIcon: cc.Node = null;

    @property(cc.Node)
    chooseFrame: cc.Node = null;

    @property(GameSprite)
    bg: GameSprite = null;

    @property(GameSprite)
    item_Icon: GameSprite = null;

    public index: number;

    private _data: ActView352ItemCompData = undefined
    private originY: number = 0
    private tween_1: cc.Tween<cc.Node> = undefined
    get data() {
        return this._data
    }

    set data(value: ActView352ItemCompData) {
        this._data = value
        let loader_1 = value.loader_1
        this.item_Icon.source = loader_1.icon
        this.stoptween()
        this.node.y = this.originY
        this.lockIcon.opacity = value.isShowLock ? 255 : 0
        if (value.isShowChooseFrame) {
            this.chooseFrame.opacity = 255
            let time = 0.5;
            let offectY = 15;
            this.tween_1 = cc
                .tween<cc.Node>(this.node)
                .to(time, { y: this.originY + offectY })
                .to(time, { y: this.originY })
                .union()
                .repeatForever();
            this.tween_1.start();
        }
        else {
            this.chooseFrame.opacity = 0
        }

        let code = loader_1.code;
        if (code == xuanBaQuan_code) {
            this.name_1.string = i18n('选拔悬赏')
            this.bg.source = 'activity/ui/352/auto/sjbz_img_xk1'
        } else if (code == gouYu_code) {
            this.name_1.string = i18n('勾玉悬赏')
            this.bg.source = 'activity/ui/352/auto/sjbz_img_xk3'
        } else if (~~(code / 10) == hunHuo_code_prefix) {
            this.name_1.string = i18n('魂火悬赏')
            this.bg.source = 'activity/ui/352/auto/sjbz_img_xk2'
        } else {
            console.error("352Item 数据异常");
            this.name_1.string = 'ERROR';
            this.bg.source = 'activity/ui/352/auto/sjbz_img_xk3';
        }
    }

    stoptween() {
        if (this.tween_1) {
            this.tween_1.stop();
            this.tween_1 = undefined
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickFun, this)

    }

    protected onDisable(): void {
        this.stoptween()
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickFun, this)
    }

    clickFun() {
        if (this._data.clickCb) {
            this._data.clickCb(this._data)
        }
    }
}
