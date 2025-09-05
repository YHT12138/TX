import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../../../extension/pool/IPoolInstance";
import { ChessItem } from "../../ChressView/ChessItem";

/**
 * @description: 
 * @author: Zeros  okkkk
 */
@RefClass
export class ChessGridVo implements IPoolInstance {
    public IsoPosition: cc.Vec2;
    public Position: cc.Vec3;
    public Item: ChessItem;
    public HitId: number = 0;

    public impl() {

    }

    public recover() {
        this.Item = null;
    }
}