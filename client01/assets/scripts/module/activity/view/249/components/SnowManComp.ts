import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface ISnowManCompData {
    index: number;
    level: number;
    lastTime: number;
}
@ccclass
export class SnowManComp extends BaseComponent {
    @property(GameSprite)
    public img_snowMan: GameSprite = undefined;
    @property(GameSpine)
    public gp_spine: GameSpine = undefined;
    @property(GameSprite)
    public img_float: GameSprite = undefined;
    @property(GameLabel)
    public lb_float: GameLabel = undefined;

    private _data: ISnowManCompData;
    get data() {
        return this._data;
    }

    updateData(data) {
        if (!data) return
        this._data = data;
        this.gp_spine.source = ``;
        this.gp_spine.setCompleteListener(null);
        if (this.img_snowMan) {
            let level = data.level;
            this.img_snowMan.node.x = 67.5;
            if (level > 0) {
                this.img_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level}.png`;
            } else {
                this.img_snowMan.source = ``
                this.img_float.node.active = false;
                this.lb_float.node.active = false;
            }
            this.changeSnowManLocation(level);
        }
    }

    refresh() {
        if (this.img_snowMan) {
            let level = this._data.level;
            if (level > 0) {
                this.img_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level}.png`;
            } else {
                this.img_snowMan.source = ``
                this.img_float.node.active = false;
                this.lb_float.node.active = false;
            }
            this.changeSnowManLocation(level);
        }
    }

    upgrade() {
        this._data.level++;
        if (this.img_snowMan) {
            let level = this._data.level;
            if (level > 0) {
                this.img_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level}.png`;
            } else {
                this.img_snowMan.source = ``
                this.img_float.node.active = false;
                this.lb_float.node.active = false;
            }
            this.changeSnowManLocation(level);
            this._data.level--;
        }
    }

    changeSnowManLocation(level) {
        switch (level) {
            case 1:
            case 2:
            case 3:
                this.img_snowMan.node.y = -51.5;
                break;
            case 4:
            case 5:
            case 6:
            case 7:
            case 8:
            case 9:
            case 11:
            case 14:
                this.img_snowMan.node.y = -46.5;
                break;
            case 10:
            case 12:
            case 13:
            case 15:
                this.img_snowMan.node.y = -36.5;
                break;
            default:
                this.img_snowMan.node.y = -51.5;
                break;
        }
    }

}