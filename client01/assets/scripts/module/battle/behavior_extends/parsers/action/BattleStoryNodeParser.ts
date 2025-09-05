import { ActionBtNodeParser } from "../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { BtParserStatusType } from "../../../../../core/behavior_tree/types/BtParserStatusType";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { StoryMgrEventType } from "../../../../story/behavior_extends/types/StoryMgrEventType";
import { StoryMgr } from "../../../../story/StoryMgr";
import { BattleStoryBtNodeVo } from "../../data/action/BattleStoryBtNodeVo";


/**
 * 战斗剧情
 * chenxia
 * @export
 * @class BattleStoryNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class BattleStoryNodeParser extends ActionBtNodeParser<BattleStoryBtNodeVo>
{
    private _playDone : boolean = false;

    public doActionOnce()
    {
        // this.log("设置回合数")
        StoryMgr.Ins.playStory(this._data.storyID);
        this._playDone = false;
        StoryMgr.Ins.addListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);
    }

    private onStoryEnd(){
        this._playDone = true;
    }

    public onUpdate(deltaTime:number){
        if(this._status == BtParserStatusType.Active){
            if(this._playDone){
                this._status = BtParserStatusType.Complete;
                this.onDestory();
            }
        }
    }
    
    public onDestory(){
        StoryMgr.Ins.removeListener(StoryMgrEventType.StoryEnd, this.onStoryEnd, this);
        super.onDestory();
    }
}