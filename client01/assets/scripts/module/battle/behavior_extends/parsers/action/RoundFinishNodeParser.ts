import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { RoundFinishBtNodeVo } from "../../data/action/RoundFinishBtNodeVo";
const { ccclass, property } = cc._decorator;

/**
 * 回合开始行为
 * chenxia
 * @export
 * @class RoundStartBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@ccclass("RoundFinishNodeParser")
export class RoundFinishNodeParser extends ActionBtNodeParser<RoundFinishBtNodeVo>
{
    public doActionOnce()
    {

        if(this._data.ext && this._data.ext.dyingEntityID){
            this._duration = 2;
            this.blackboard.updateEntityLife(this._data.ext.dyingEntityID, 0);
        }
    }
    
    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            this._duration -= deltaTime;
            if(this._duration < 0){
                this._status = BtParserStatusType.Complete;
                this.onDestory();
            }
        }
    }

    public onDestory(): void {
        this.blackboard?.playBattleEnd();
        super.onDestory()
    }
}
