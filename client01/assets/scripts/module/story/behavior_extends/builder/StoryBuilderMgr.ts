import { BehaviorTreeParserFactory } from "../../../../core/behavior_tree/BehaviorTreeParserFactory";
import { SequenceBtNodeVo } from "../../../../core/behavior_tree/data/composite/SequenceBtNodeVo";
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { StoryBTDataLoader } from "../../StoryBTDataLoader";
import { SStoryEndBtNodeVo } from "../data/action/SStoryEndBtNodeVo";
import { SStoryStartBtNodeVo } from "../data/action/SStoryStartBtNodeVo";

/**
 * 行为树构建
 *
 * @export
 * @class StoryBuilderMgr
 */
export class StoryBuilderMgr {
    private static _instance: StoryBuilderMgr;
    public static get getInstance(): StoryBuilderMgr {
        if (this._instance == null) {
            this._instance = new StoryBuilderMgr();
        }
        return this._instance;
    }

    private constructor() {

    }
    
    /**
     *
     *构建剧情ID
    * @param {number} storyID
    * @return {*} 
    * @memberof StoryBuilderMgr
    */
    public buildWithID(storyID: number) {

        console.log("构建剧情ID", storyID);
        let root = BehaviorTreeParserFactory.instance.createParser(new SequenceBtNodeVo());
        let startNode = this.buildStartParser();
        root.addChild(startNode);

        let storyVo = StoryBTDataLoader.Ins.getStoryVo(storyID.toString());
        let p = BehaviorTreeParserFactory.instance.createParser(storyVo.Node);
        root.addChild(p);

        let endNode = this.buildEndParser();
        root.addChild(endNode);
        return root;
    }

    public buildStartParser(): IBtNodeParser{
        let rn = new SStoryStartBtNodeVo();
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }

    public buildEndParser() : IBtNodeParser{
        let rn = new SStoryEndBtNodeVo();
        let node = BehaviorTreeParserFactory.instance.createParser(rn);
        return node;
    }
}