

import { EightDiagramItemLO } from "../../config/EightDiagramItemLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { SItem_EightDiagram_S2C } from "../../proxy/proto/EightDiagramProto";
import { EightDiagramModule } from "./EightDiagramModule";


export interface EightDPerfectViewData {
    itemList?: List<SItem_EightDiagram_S2C>

    fun?(oriPos?: cc.Vec3, sourceIcon?: string): void
}


/**完美通关界面 */
@RefClass
export class EightDPerfectView extends BasePanel {
    private _icon: GameSprite;

    private _buffName: GameLabel;

    private _viewData: EightDPerfectViewData = undefined;
    private _black: cc.Node;



    protected init(root: cc.Node): void {
        super.init(root)

        this._icon = this.ResBase.getComponent("icon", GameSprite);

        this._buffName = this.ResBase.getComponent("buffName", GameLabel);
        this._black = this.ResBase.getNode("black");

    }
    protected addEvents(): void {
        this._black.on(cc.Node.EventType.TOUCH_END, this._useClose, this);
    }

    protected removeEvents(): void {
        this._black.off(cc.Node.EventType.TOUCH_END, this._useClose, this);

    }
    private _useClose() {
        if (this._viewData && this._viewData?.fun) {
            let pos = this._icon.node.parent.convertToWorldSpaceAR(this._icon.node.position);
            this._viewData.fun(pos, this._icon.source);
        }
        this.close();
    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDPerfectView';
    }

    public updateView(args: EightDPerfectViewData): void {
        this._viewData = args;
        if (args) {
            let one = args.itemList.get(0);
            let info = EightDiagramItemLO.get(one.code);
            if (info.showInPropWarehouse) {
                this._icon.node.active = true;
                this._buffName.node.active = false;
                this._icon.source = EightDiagramModule.Ins.getEightDAuto2Source(info.img);
            }
            else {
                this._icon.node.active = false;
                this._buffName.node.active = true;
                this._buffName.string = info.desc;
                if (args?.fun) args.fun = undefined;
                //buff的话，直接清除
                EightDiagramModule.Ins.perfectItems = undefined;
            }
        }
        else {
            this._icon.node.active = false;
            this._buffName.node.active = true;
            this._buffName.string = '击败本层所有敌人即为完美探索，完美探索可获得额外奖励'
        }
    }



}