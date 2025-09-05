import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { IListItem } from "../../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { HeroHaloType_Hero_Enum } from "../../../../proxy/proto/HeroProto";

const { ccclass, property, menu } = cc._decorator;

@ccclass
@menu("业务组件/Battle/BattleHaloIcon")
export class BattleHaloIcon extends BaseComponent implements IListItem {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(GameSpine)
    public haloEffect: GameSpine = undefined;

    @property
    _haloID: number = 0;

    _start: boolean = false;

    _data?: number[] = undefined;

    public index: number = 0;

    onLoad() {
    }

    start() {

        this._start = true;
        this.updateIcon();
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    set data(data: number[]) {
        this._data = data;
        this.updateIcon();
    }

    get data(): number[] {
        return this._data;
    }

    updateIcon() {

        if (this._start && this._data) {
            let img = "zd_img_gh0";
            this._haloID = 0;
            this.icon.source = `battle/ui3/${img}`;
            if (this.haloEffect) {
                let isActive = !!this._haloID;
                this.haloEffect.node.active = isActive;
                if (isActive) {
                    let effectName = '';
                    this.haloEffect.source = ResPathUtils.getOldUIEffectPath(effectName);
                    this.haloEffect.play(effectName, true, true);
                }
            }
        }
    }

    private _onClick(): void {

    }
}