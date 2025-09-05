/**
 * @description: buff特殊表现
 * @author: chenxia
 */
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BaseBattleExpressionBuff } from "./BaseBattleExpressionBuff";
 
 
@RefClass 
export class BattleExpressionBuff54  extends BaseBattleExpressionBuff {


    private target: cc.Node;
    //通用表现
    initAndPlay(target: cc.Node): void {
        super.initAndPlay(target);
        this.target = target;
        this.target.opacity = 153
        this.play();
    }

    update(dt: number): void {

    }

    reset(): void {
        this.target.opacity = 255;
        this.target = undefined;
        super.reset();
    }
}