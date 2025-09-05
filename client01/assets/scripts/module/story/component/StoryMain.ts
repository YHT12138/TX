import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BehaviorTree } from "../../../core/behavior_tree/BehaviorTree";
import { StoryBuilderMgr } from "../behavior_extends/builder/StoryBuilderMgr";
import { StoryBlackboard } from "./StoryBlackboard";

const { ccclass, property } = cc._decorator;

@ccclass
export class StoryMain extends BaseComponent {

    @property(BehaviorTree)
    behaviorTree: BehaviorTree = undefined

    @property(StoryBlackboard)
    blackboard: StoryBlackboard = undefined

    _isPause: boolean = false;

    _speed: number = 1;

    onLoad() {

    }

    start() {

    }

    onEnable() {

    }

    onDisable() {
        
    }


    onButtonSpeed() {
        console.log("点击信息按钮")
        this._speed  = this._speed % 3 + 1;
        this.blackboard.setTimeScale(this._speed)
    }

    onButtonPause() {
        console.log("点击暂停按钮");
    }

    onSkip() {
        this.clear();
    }

    onReplay(){

    }

    //行为树相关
    pushStoryID(storyID: number) {
        let parser = StoryBuilderMgr.getInstance.buildWithID(storyID);
        this.behaviorTree.add(parser);
        // this.behaviorTree.play();
    }

    clear() {
        this.behaviorTree.clear();
        this.blackboard.clear();
    }

    onDestroy() {
        
    }

}