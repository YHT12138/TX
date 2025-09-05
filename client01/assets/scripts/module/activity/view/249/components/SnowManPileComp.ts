import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { ISnowManCompData } from "./SnowManComp";

const { ccclass, property } = cc._decorator;

@ccclass
export class SnowManPileComp extends BaseComponent {
    @property(GameSprite)
    public img_pile: GameSprite = undefined;
    @property(GameSprite)
    public lb_bg: GameSprite = undefined;
    @property(GameLabel)
    public lb_level: GameLabel = undefined;
    @property(GameSpine)
    public pile_spine: GameSpine = undefined;

    private _data: ISnowManCompData;

    get data() {
        return this._data;
    }
    updateData(data) {
        if (!data) return
        this._data = data
        if (this.img_pile) {
            let level = data.level;
            this.img_pile.source = "activity/ui/249/ui/sdj_img_xuechang1.png"
            this.lb_bg.source = "activity/ui/249/ui/sdj_img_djdk.png";
            if (level > 0) {
                this.lb_level.node.active = true;
                this.lb_bg.node.active = true;
            } else {
                this.lb_level.node.active = false;
                this.lb_bg.node.active = false;
            }
            this.lb_level.string = level > 0 ? i18n(`Lv.${level}`) : "";
        }
    }

    refresh() {
        if (this.img_pile) {
            let level = this._data.level;
            this.img_pile.source = "activity/ui/249/ui/sdj_img_xuechang1.png"
            this.lb_bg.source = "activity/ui/249/ui/sdj_img_djdk.png";
            if (level > 0) {
                this.lb_level.node.active = true;
                this.lb_bg.node.active = true;
            } else {
                this.lb_level.node.active = false;
                this.lb_bg.node.active = false;
            }
            this.lb_level.string = level > 0 ? i18n(`Lv.${level}`) : "";
        }
    }
}