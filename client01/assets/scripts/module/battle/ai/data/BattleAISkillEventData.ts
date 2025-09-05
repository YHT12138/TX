import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { EAttrType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleAIDamageType } from "../../define/BattleClientDef";


@RefClass
export class BattleAISkillEventData implements IPoolInstance
{
    public sourceID: number = 0;
    public entityID: number = 0;
    public skillID: number = 0;
    public effectID: number = 0;
    public buffType: number = 0;
    private _damageType: BattleAIDamageType = BattleAIDamageType.NONE;
    private _initDamage: number = 0;
    public damage: number = 0;
    public extendTargetNum : number = 0;
    public status: number = 0;
    public shield: number = 0;

    public init(damageType: BattleAIDamageType, value: number){
        this._damageType = damageType;
        this._initDamage = value;
        this.damage = value;
    }

    public get damageType(): BattleAIDamageType{
        return this._damageType;
    }

    public get initDamage(): number{
        return this._initDamage;
    }
    
    public impl(): void {
        
    }

    public recover(): void {
        this.sourceID = 0;
        this.skillID = 0;
        this.effectID = 0;
        this.buffType = 0;
        this.shield = 0;
        this._damageType =  BattleAIDamageType.NONE;
        this._initDamage = 0;
        this.damage = 0;
    }
}
