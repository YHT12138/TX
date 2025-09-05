import { ListView } from "../../component/ui/list/ListView";
import { EightDiagramCreepLO } from "../../config/EightDiagramCreepLO";
import { EightDiagramFeatureLO } from "../../config/EightDiagramFeatureLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { EightDBuffItem } from "./comp/EightDBuffItem";
import { EightDItemCompData } from "./comp/EightDItemComp";





@RefClass
export class EightDBossDetailView extends BasePanel {

    private _desc: GameLabel;

    private _buffName: GameLabel;
    private _actNum: GameLabel;
    private _hpNUm: GameLabel;
    private _bossSpine: GameSpine;
    private _buffListNode: ListView;
    private _titleLb: GameLabel;

    protected init(root: cc.Node): void {
        super.init(root)

        this._buffName = this.ResBase.getComponent("buffName", GameLabel);
        this._desc = this.ResBase.getComponent("desc", GameLabel);

        this._hpNUm = this.ResBase.getComponent("hpNUm", GameLabel);
        this._actNum = this.ResBase.getComponent("actNum", GameLabel);
        this._titleLb = this.ResBase.getComponent("titleLb", GameLabel);
        this._buffListNode = this.ResBase.getComponent("buffListNode", ListView);
        this._buffListNode.setItemComponent(EightDBuffItem);
        this._bossSpine = this.ResBase.getComponent("bossSpine", GameSpine);

    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDBossDetailView';
    }

    public updateView(bossData: EightDItemCompData): void {
        let bossConfig = EightDiagramCreepLO.get(bossData.eventCode);
        let buff = [];
        let name = '';
        let desc = '该怪物无特性'
        if (bossConfig.features) {
            let arr = JSON.parse(bossConfig.features);
            if (arr && arr.length > 0) {
                arr = arr[0];
                let fea = EightDiagramFeatureLO.get(arr);
                desc = fea.desc
                name = fea.name

            }
        }
        this._desc.string = desc;
        this._buffName.string = name;

        let add = JSON.parse(bossData.additionInfo);

        this._hpNUm.string = add.life;
        this._actNum.string = add.atk;


        this._bossSpine.qualityLevel = MODEL_QUALITY.LOW;
        this._bossSpine.source = `model/${bossConfig.model}/${bossConfig.model}`;
        this._bossSpine.play(ROLE_ACTION.DJ, true, true);
        this._bossSpine.node.scale = 0.6;
        this._bossSpine.node.y = -70;

        this._titleLb.string = bossConfig.name;
        if (bossData.buffs) {
            buff = bossData.buffs.getArray();
        }
        this._buffListNode.dataProvider = buff;

    }
}