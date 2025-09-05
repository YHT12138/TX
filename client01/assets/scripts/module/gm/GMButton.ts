/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-08-31 15:26:39
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:43:12
 */
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GMMain } from "./GMMain";
import { BaseView } from "../../core/view/compoment/BaseView";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { GMView } from "./GMView";
import { UILayerType } from "../../extension/view/types/UILayerType";

@RefClass
export class GMButton extends BaseView {
    private main_view : cc.Node;
    private Button: GameButton;

    constructor(){
        super()
        this.skinName = "gm/prefabs/gm_button"
        this.isBlockInputEvents = false;
    }
    
    public init(root: cc.Node) {
        super.init(root);
        this.main_view = this.ResBase.getNode("main_view")
        this.Button = this.ResBase.getComponent("Button", GameButton);
    }

    //在此处初始化界面数据
    public initRunData() {
    }

    //添加监听 在这里添加的监听会在界面隐藏时候移除
    public addEvents() {
        this.Button.addListener(BtnEventType.OnTouchTap, this._onBtnClick, this);
    }

    //移除监听 界面隐藏时就会调用
    public removeEvents() {
        this.Button.removeListener(BtnEventType.OnTouchTap, this._onBtnClick, this);
    }

    private _onBtnClick() {
        //应该在module里处理 协议没通先放这里
        UIMgr.Ins.open(GMView, UILayerType.GM);
    }

    public close(){
        // this.main_view.getComponent(GMMain).onButton();
    }

    public updateView(args: any) {

    }
}