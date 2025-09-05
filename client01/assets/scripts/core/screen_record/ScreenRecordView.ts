import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { DeviceUtils } from "../../extension/utils/DeviceUtils";
import { BaseView } from "../view/compoment/BaseView";
import { SceenRecordMgr } from "./SceenRecordMgr";

/**
 * @description: 
 * @author: Zeros
 */
@RefClass
export class ScreenRecordView extends BaseView {
    
    private ColorBtn : GameButton;
    private content: cc.Node;
    private bottom_black: cc.Node;

    constructor() {
        super();
        this.skinName = "resources/prefabs/view/scene_record/scene_record_view"
        this.isBlockInputEvents = false;
        this.isPlayDefaultCloseSound = false;
    }

    public init(root: cc.Node) {
        super.init(root);
        this.ColorBtn = this.ResBase.getComponent("ColorBtn",GameButton);
        this.bottom_black = this.ResBase.getNode("bottom_black" );
        this.content = this.ResBase.getNode("content")
        this.content.height = 140 + DeviceUtils.Ins.statusBottomHeight;
        this.bottom_black.height = this.content.height
    }
	//在此处初始化界面数据
	public initRunData() {

	
	}
    private onClick(){
        //结束
        SceenRecordMgr.Ins.stopRecord();
    }


	public addEvents() {
        this.ColorBtn.addListener(BtnEventType.OnTouchTap, this.onClick, this);
	}

	public removeEvents() {
        this.ColorBtn.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
	}

}