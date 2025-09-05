/**
 * @description: buff特殊表现
 * @author: chenxia
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BaseBattleExpressionBuff } from "./BaseBattleExpressionBuff";
 
 
@RefClass 
export class BattleExpressionBuff103  extends BaseBattleExpressionBuff {


    private target: cc.Node;
    //通用表现
    initAndPlay(target: cc.Node): void {
        super.initAndPlay(target);
        this.target = target;
        this.play();
    }

    update(dt: number): void {

    }

    reset(): void {
        this.target = undefined;
        super.reset();
    }
}