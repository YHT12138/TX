import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";


const { ccclass, property } = cc._decorator;

/**
 * 卡牌信息
 */
export interface TrapCardItemCompData {
    iconSource: string
    costNum: number
    module: string
    name: string
    desc: string

    /**伤害 */
    damage: number

    /**攻击范围 */
    attackRadius:number,

    //攻击间隔
    attSpanTime:number

}

/**
 * 陷阱大师卡牌组件
 */
@ccclass
export class TrapCardItemComp extends cc.Component {


    @property(cc.Node)
    public chooseNode: cc.Node = undefined;

    @property(GameSprite)
    public icon: GameSprite = undefined;

    @property(GameLabel)
    public costLb: GameLabel = undefined;



    private _date: TrapCardItemCompData = undefined;


    get data() {
        return this._date
    }

    set data(value: TrapCardItemCompData) {
        this._date = value;
        this.costLb.string = `${value.costNum}`;
        this.icon.source = value.iconSource
    }


}
