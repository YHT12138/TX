import { PosUtils } from "../../../../core/utils/PosUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";

export interface IBattleDamageJumpDataConfig {
    name: string;
    namecolor: string;
    icon:string;
    color: string;
}

@RefClass
export class BattleDamageJumpData implements IPoolInstance {
    public msg: string = "";
    public style : IBattleDamageJumpDataConfig;
    public pos: cc.Vec3;

    public init(msg: string, style: IBattleDamageJumpDataConfig, pos: cc.Vec3){
        this.msg = msg;
        this.style = style;
        this.pos = PosUtils.Ins.impl(pos);
    }

    public impl(): void {
        
    }
    public recover(): void {
        this.msg = ""
        this.style = undefined;
        PosUtils.Ins.recover(this.pos);
        this.pos = undefined;
    }
}
