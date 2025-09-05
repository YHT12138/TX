import { IListItem } from "../../../component/ui/list/ListView";
import { EightDiagramFeatureLO } from "../../../config/EightDiagramFeatureLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SBuff_EightDiagram_S2C } from "../../../proxy/proto/EightDiagramProto";
import { EightDBuffDetailView } from "../EightDBuffDetailView";
import { EightDiagramModule } from "../EightDiagramModule";


const { ccclass, property } = cc._decorator;

@ccclass
export class EightDBuffItem extends cc.Component implements IListItem {

    index: number;

    @property(GameSprite)
    icon: GameSprite = null;

    @property(GameLabel)
    cdNum: GameLabel = null;

    private _data: SBuff_EightDiagram_S2C = undefined;

    get data() {
        return this._data;
    }

    set data(value: SBuff_EightDiagram_S2C) {
        this._data = value;
        let info = EightDiagramFeatureLO.get(this._data.code);
        if (info.icon) {
            this.icon.source = EightDiagramModule.Ins.getEightDAuto2Source(info.icon);
        }

        if (this._data.times) {
            this.cdNum.node.active = true;
            this.cdNum.string = this._data.times.toString();
        }
        else {
            this.cdNum.node.active = false;
        }
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._click, this);

    }


    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._click, this);
    }


    private _click() {
        UIMgr.Ins.open(EightDBuffDetailView, UILayerType.View, { info: this._data });
    }


}
