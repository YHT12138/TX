import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { GameSpine } from "../../../extension/game/GameSpine";
import { IEntityData } from "../../common/entites/base/IEntityData";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView345RewardComp extends ListItemRenderComponent<IChosenItemDataInfo> {
    @property(GameSpine)
    spine: GameSpine = undefined;

    public dataChanged(): void {
        super.dataChanged();
        if (this.spine) {
            this.spine.source = this.data.effect || "";
            if (this.data.effect) {
                this.spine.enabled = true;
                let paths = this.data.effect.split("/");
                this.spine.play(paths[paths.length - 1], true);
            } else {
                this.spine.enabled = false;
                this.spine.source = ""
            }
        }
    }

    vo() {
        return { data: this.data?.vo }
    }

    setGrey() {
        return { "setGrey": this.data.setGrey }
    }
}