/**
 * @description: 死亡表现
 * @author: chenxia
 */
import { EffectManager } from "../../../../core/behavior_tree/componets/effect/EffectManager";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { Fsm } from "../../../../extension/fsm/Fsm";
import { EBuffType_Battle_Enum } from "../../../../proxy/proto/BattleProto";
import { BattleEntityModel } from "../../component/BattleEntityModel";
import { BuffData } from "../../data/BattleDataDefine";
import { BattleUpdateFlowFlag } from "../../define/BattleClientDef";
import { BaseBattleExpressionDying } from "./BaseBattleExpressionDying";
 
 
@RefClass 
export class BattleExpressionDying0  extends BaseBattleExpressionDying {

    private _cd : number = 0.5;
    private _playEffetCD: number = 0.5;
    private _flag : number = 0;

    private target: BattleEntityModel;
    //通用表现
    initAndPlay(target: BattleEntityModel , effectMgr: EffectManager): void {
        super.initAndPlay(target, effectMgr);
        this.target = target;
        
        //复活
        let buffs = target._data.buffs;
        let willBlessing = false;
        for (let index = 0; index < buffs.length; index++) {
            let buff = buffs[index];
            if(buff.type == EBuffType_Battle_Enum.Blessing){
                //复活
                willBlessing = true;
                break;
            }
        }
        
        if(willBlessing){
            this._flag = 1;
            target._fsm.tigger("die");
            if(this.target.getUIInfo()){
                this.target.getUIInfo().playDieAnimation();
            }
            this._cd = 1;
            this._playEffetCD = 0.5;
            this.play();
        }else{
            this._flag = 0;
            target._buffMgr.clear();
            target.getComponent(Fsm).tigger("die");
            this._cd = 0.5;
            this._playEffetCD = -1;
            this.play();
        }
    }

    update(dt: number): void {
        if(this.playing && !this.isCompleted){
            if(this._flag == 0){
                //死亡动画阶段
                this._cd -= dt * this.timeScale;
                if(this._cd < 0){
                    this.target.playDieAnimation()
                    if(this.target.getUIInfo()){
                        this.target.getUIInfo().playDieAnimation();
                    }
                    this._flag = 1;
                    this.isCompleted = true;
                }
            }
            if(this._playEffetCD > 0){
                this._playEffetCD -= dt * this.timeScale;
                if(this._playEffetCD <= 0){
                    let data = this.target._data;
                    let buff = new BuffData({type: 10000, xId: 10000});
                    data.updateFlag |= BattleUpdateFlowFlag.BUFF;
                    data.buffs.clear();
                    data.buffs.push(buff);
                    this.target.updateWhenDataChanged();
                    this.isCompleted = true;
                }
            }
        }
    }

    reset(): void {
        this.target = undefined;
        this._cd = 1;
        this._flag = 0;
        super.reset();
    }

    clear(): void {
        this.target = undefined;
        this._cd = 1;
        this._flag = 0;
        super.clear();
    }
}