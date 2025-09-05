/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-01 13:57:39
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-02 19:43:23
 */
import { BaseComponent } from "../../../extension/components/BaseComponent";

const {ccclass, property} = cc._decorator;

@ccclass
export default class GuideTips1 extends BaseComponent {

    @property(cc.Label)
    label: cc.Label = undefined;

    @property
    dir: number = 0;

    @property
    tip_str: string = "";

    static Config = [
        [0.5, 0.5], //0 中
        [0.5, 0], //1 上
        [0.5, 1], //2 下
        [1, 0.5], //3 左
        [0, 0.5], //4 右
    ];

    private _isStart = false;

    start () {
        // this._isStart = true;
        // this.updateTips();
    }

    onEnable(){
        this._isStart = true;
        this.updateTips();
    }

    onDisable(){
        this._isStart = false;
    }
    
    __callabel(){
        let ret = 0;
        for (let i = 0; i < this.tip_str.length; i++) {
            let sub = this.tip_str.substr(0, i);
            this.label.string = sub;
            (<any>this.label)._forceUpdateRenderData(true);
            if(this.label.node.width > 270){
                return ret;
            }
            ret = this.label.node.width;
        }
        return ret;
    }

    _forceUpdateRenderData(){
        // (<any>this.label).setVertsDirty();
        // (<any>this.label)._resetAssembler();
        (<any>this.label)._forceUpdateRenderData(true);
        // console.log("asddsa", this.label);
    }


    updateTips(){
        if(this._isStart){

            let config = GuideTips1.Config[this.dir];
            this.node.anchorX = config[0];
            this.node.anchorY = config[1];

            this.label.overflow = cc.Label.Overflow.NONE;
            this.label.node.width = 0;
            this.label.string = this.tip_str;
            // console.log("数据1", this.label.node.width);
            this._forceUpdateRenderData();
            if(this.label.node.width >= 270){
                // let width = this.__callabel();
                let width = 270;
                this.label.overflow = cc.Label.Overflow.RESIZE_HEIGHT;
                this.label.node.width = width;
                this.label.string = this.tip_str;
                this.label.node.height = 0;
                this._forceUpdateRenderData();
                // console.log("数据1", this.label.node.width, (<any>this.label)._forceUpdateRenderData);
                this.node.width = this.label.node.width + 20;
                this.node.height = this.label.node.height + 20;
                this.label.node.position = cc.v3(10 + (0.5 - config[0])*this.node.width,5 + (0.5 - config[1])*this.node.height,0);
            }else{
                this.label.node.height = 40;
                this.node.width = this.label.node.width + 20;
                this.node.height = this.label.node.height + 20;
                this.label.node.position = cc.v3((0.5 - config[0])*this.node.width,2+ (0.5 - config[1])*this.node.height,0);
            }
        }
    }
}
