import { PosUtils } from "../../../../core/utils/PosUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";

@RefClass
export class BattleMsgJumpData implements IPoolInstance {
    public msg: string = "";
    public style: number = 0;
    public pos: cc.Vec3;

    public init(msg: string, style: number, pos: cc.Vec3){
        this.msg = msg;
        this.style = style;
        this.pos = PosUtils.Ins.impl(pos);
    }

    public impl(): void {
        
    }
    public recover(): void {
        this.msg = ""
        this.style = 0;
        PosUtils.Ins.recover(this.pos);
        this.pos = undefined;
    }
}
