import { ListItemRenderComponent } from "../../../component/ui/list/ListItemRenderComponent";
import { IChosenItemDataInfo } from "../../../core/view/interfaces/IChosenItemDataInfo";
import { GameSpine } from "../../../extension/game/GameSpine";

const { ccclass, property } = cc._decorator;

@ccclass
export class SelectFilterItemDataComponent extends ListItemRenderComponent<IChosenItemDataInfo> {


    @property(GameSpine)
    sp_effect: GameSpine = undefined

    public dataChanged(): void {
        super.dataChanged()
        if (this.sp_effect) {
            this.sp_effect.source = this.data.effect || ""
            if (this.data.effect) {
                this.sp_effect.enabled = true
                let paths = this.data.effect.split("/")
                this.sp_effect.play(paths[paths.length - 1], true)
            } else {
                this.sp_effect.enabled = false
                this.sp_effect.source = ""
            }
        }
    }


    icon() {
        return { source: this.data?.iconSource }
    }

    chosenImg() {
        return {
            source: this.data?.choseSource,
            active: !!this.data?.chosen
        }
    }

    text() {
        return { string: this.data?.text || "" }
    }


    vo() {
        return { data: this.data?.vo }
    }

    setGrey() {
        return { "setGrey": this.data.setGrey }
    }
    setBlack() {
        return { "setBlack": this.data.setBlack }
    }

}
