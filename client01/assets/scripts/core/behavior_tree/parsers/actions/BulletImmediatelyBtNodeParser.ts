/**
 * @description: 
 * @author: Zeros
 */
import { BulletImmediatelyBtNodeVo } from "../../data/action/bullets/BulletImmediatelyBtNodeVo";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BaseBulletBtNodeParser } from "./BaseBulletBtNodeParser";
import { BtParserStatusType } from "../../types/BtParserStatusType";


@RefClass
export class BulletImmediatelyBtNodeParser extends BaseBulletBtNodeParser<BulletImmediatelyBtNodeVo>
{
    public doActionOnce(){
        // this.log("结算Res", this._skillVoList);
        this.intHitData();
        if(this._data.IsAoe){
            this.triggerAoeHitEffect();
        }else{
            this.triggerAllHitEffectOneByOne();
        }
        this.playSound();
        this.playShake();

        this._duration = 0//this._data.Duration;
    };
    

    public onUpdate(dt: number){
        if(this._status == BtParserStatusType.Active){
            this._duration -= dt;
            if(this._duration < 0){
                this.onUpdateHit(dt);
            }
        }
    }
}