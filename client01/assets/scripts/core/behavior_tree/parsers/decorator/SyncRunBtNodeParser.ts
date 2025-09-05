import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { SkillVo } from "../../BehaviorGloableDef";
import { SyncRunBtNodeVo } from "../../data/decorator/SyncRunBtNodeVo";
import { DecoratorBtNodeParser } from "../base/DecoratorBtNodeParser";


@RefClass
export class SyncRunBtNodeParser extends DecoratorBtNodeParser<SyncRunBtNodeVo>
{
    public init(data:SyncRunBtNodeVo, skillVo:SkillVo):void
    {
        super.init(data, skillVo);
    }

    public play(){
        super.play();
        if(this._parser){
            // this.blackboard?.addSyncRun(this._parser);
            this._parser = undefined;
        }
    }
}