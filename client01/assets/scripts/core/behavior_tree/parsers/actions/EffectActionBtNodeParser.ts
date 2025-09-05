/**
 * @description: 
 * @author: Zeros
 */
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SkillEffect } from "../../componets/effect/effects/SkillEffect";
import { BaseActionBtNodeVo } from "../../data/base/BaseActionBtNodeVo";
import { ActionBtNodeParser } from "../base/ActionBtNodeParser";

@RefClass
export abstract class EffectActionBtNodeParser<T extends BaseActionBtNodeVo> extends ActionBtNodeParser<T>
{
    /**
     * @description: 添加一个特效引用
     * @param effect
     */

    private _effectlst : List<number> = new List<number>();

    protected addEffect(effect:SkillEffect)
    {
        // console.log("addEffect ---", effect);
        this.blackboard?.effectMgr.addEffect(effect);
        this._effectlst.push(effect.id);
    }

    protected removeEffect(effectID:number)
    {
        this.blackboard?.effectMgr.removeEffect(effectID);
        this._effectlst.removeAt(effectID);
    }


    protected removeAllEffect(){
        for (let i = 0; i < this._effectlst.length; i++) {
            let id = this._effectlst.get(i);
            this.blackboard?.effectMgr.removeEffect(id);
        }
        this._effectlst.clear();
    }
    

    public abstract doActionOnce();

    public onDestory(){
        super.onDestory()
    }

    public recover()
    {
        this.onDestory();
        super.recover();
    }
}