/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-16 11:20:31
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-06 14:44:13
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";
import { StoryMain } from "./component/StoryMain";
import { ResPathUtils } from "../../core/utils/ResPathUtils";

@RefClass
export class StoryView extends BaseView {

    private story_main: StoryMain;
    private _delayHandle;
    private _delayID : number = 0;

    constructor(){
        super();
        this.skinName = "guide/prefabs/story/story_view";
        this.isPlayDefaultCloseSound = false;
    }
    
    public init(root: cc.Node) {
        super.init(root);
        this.story_main = this.ResBase.getComponent("main", StoryMain);
        //此处写法及其蛋疼 要区分是普通的node还是挂在node上的compoment
    }

    //在此处初始化界面数据
    public initRunData() {
        //得把东西都还原到初始状态 不然再次打开会混乱
    }

    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        // this.btn_skip.addListener(BtnEventType.OnTouchEnd, this.battle_main.onSkip, this.battle_main);
    }
    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        // this.btn_skip.removeListener(BtnEventType.OnTouchEnd, this.battle_main.onSkip, this.battle_main);
    }


    public player(){
        if(this._delayID> 0){
            this.story_main.pushStoryID(this._delayID);
            this._delayID = 0
        }
        if(this._delayHandle){
            clearTimeout(this._delayHandle);
            this._delayHandle = undefined;
        }
    }

    public updateView(args: any) {
        // console.log("这里", args);
        if(args && args.storyID) {
            this._delayID = args.storyID;
            this._delayHandle = setTimeout(this.player.bind(this), 500);
        }
    }

    public onClose(){
        if(this.story_main){
            this.story_main.clear();
        }
        super.onClose();
    }

}