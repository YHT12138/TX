
import { EightDiagramFeatureLO } from "../../config/EightDiagramFeatureLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { SBuff_EightDiagram_S2C } from "../../proxy/proto/EightDiagramProto";



export interface EightDBuffDetailViewData {
    info?: SBuff_EightDiagram_S2C
    desc?: string
    name?: string

}


@RefClass
export class EightDBuffDetailView extends BasePanel {



    private _desc: GameLabel;
    private _buffName: GameLabel;

    private _cdNum: GameLabel;

    protected init(root: cc.Node): void {
        super.init(root)
        this._desc = this.ResBase.getComponent("desc", GameLabel);
        this._buffName = this.ResBase.getComponent("buffName", GameLabel);
        this._cdNum = this.ResBase.getComponent("cdNum", GameLabel);


    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDBuffDetailView';
    }


    public updateView(data: EightDBuffDetailViewData): void {
        if (data?.info) {
            let info = EightDiagramFeatureLO.get(data.info.code);
            this._desc.string = info.buffDesc;
            this._buffName.string = info.name;
            if (data.info.times) {
                this._cdNum.string = `(剩余回合:${data.info.times})`;
            }
            else {
                this._cdNum.string = '';
            }
        }
        else {
            this._desc.string = data?.desc ?? '';
            this._buffName.string = data?.name ?? '';
            this._cdNum.string = '';
        }
    }


}