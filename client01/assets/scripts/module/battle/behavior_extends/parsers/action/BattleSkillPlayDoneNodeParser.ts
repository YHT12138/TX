import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BattleSkillPlayDoneBtNodeVo } from "../../data/action/BattleSkillPlayDoneBtNodeVo";

/**
 * 等待客户端表现完毕
 * chenxia
 * @export
 * @class BattleClientWaitNodeParser
 * @extends {BattleClientWaitBtNodeVo}
 */
@RefClass
export class BattleSkillPlayDoneNodeParser extends ActionBtNodeParser<BattleSkillPlayDoneBtNodeVo>
{

    private queue = []
    public doActionOnce()
    {

        let mark = {}
        for (let i = 0; i < this._skillVoList.length; i++) {
            let skillVo = this._skillVoList.get(i);

            if(skillVo.skillId > 0 && skillVo.sourceId > 0){
                if(!mark[skillVo.sourceId]){
                    mark[skillVo.sourceId] = {}
                }
                if(!mark[skillVo.sourceId][skillVo.skillId]){
                    this.queue.push({entityID: skillVo.sourceId, skillID : skillVo.skillId})
                    mark[skillVo.sourceId][skillVo.skillId] = true;
                }
            }
        }
    }
    
    public onDestory(){
        for (let i = 0; i < this.queue.length; i++) {
            const tmp = this.queue[i];
            if(this._blackboard){
                this._blackboard.skillPlayDone(tmp.entityID, tmp.skillID);
            }
        }
        this.queue.length = 0;
        super.onDestory();
    }
}