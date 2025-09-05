import { GameSprite } from "../../../extension/game/GameSprite";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";


export interface ToyColorData {
    icon: string,
    key: number,
    chosenImg: string
    isSelect: boolean
    index: number
}

const { ccclass, property } = cc._decorator;
@ccclass
export class ToyColorItemComp extends cc.Component {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(GameSprite)
    selectSprite: GameSprite = undefined;

    private _data: ToyColorData = null;

    get data(): any {
        return this._data;
    }

    set data(d: ToyColorData) {
        this._data = d;
        this.updateNode();
    }

    updateNode() {
        this.selectSprite.node.active = this._data.isSelect
        if (this._data.isSelect) this.selectSprite.source = this._data.chosenImg
        this.icon.source = this._data.icon
    }


    onClick() {
      
        HeroArtifactModule.Ins.dispatchEvent(HeroArtifactEventType.ToyColorClick, this._data)
    }


    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this)

    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this)

    }




}





