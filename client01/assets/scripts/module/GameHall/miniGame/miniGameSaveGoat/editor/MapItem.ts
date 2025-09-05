
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { GridConfig } from "../GridConfig";

const { ccclass, property } = cc._decorator;

@ccclass()
export class MapItem extends cc.Component {

    @property(GameSprite)
    sp: GameSprite = null;

    size: cc.Size = null;

    grid: number[] = [1, 1];

    isBrush: boolean = false;
    isDelete: boolean = false;
    isRotate: boolean = false;
    isDraw: boolean = false;

    init(name: string, size?: cc.Size, source?: string) {
        this.isBrush = (name.indexOf("brick") != -1);

        if (name.indexOf("delete") != -1) {
            this.isDelete = true;
            this.sp.source = "miniGameSaveGoat/ui/editor/delete";
        }
        else if (name.indexOf("rotate") != -1) {
            this.isRotate = true;
            this.sp.source = "miniGameSaveGoat/ui/editor/rotate";
        }
        else if (name.indexOf("line") != -1) {
            this.isDraw = true;
            this.sp.source = "miniGameSaveGoat/ui/editor/draw";
        }

        const sprite = this.sp.node;
        sprite.name = name;

        if (source) {
            this.sp.source = source;
        }
        if (!size) {
            size = this.node.getContentSize();
        }
        this.size = size;

        sprite.setContentSize(size);

        const max = Math.max(size.width, size.height);

        const scale = 62 / max;

        sprite.setScale(scale, scale);

        this.grid[0] = Math.max(1, Math.round(size.width / GridConfig.size));
        this.grid[1] = Math.max(1, Math.round(size.height / GridConfig.size));

    }


}

