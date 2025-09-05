import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { RoleSpine } from "../../extension/game/RoleSpine";


@RefClass
export class HangupSectionPassView extends BasePanel {

	private bg_img!: cc.Node;
	private model!: GameSpine;

	private lb_tip!: cc.Label;

	constructor() {
		super();
		this.skinName = "hangup/prefabs/view/hangup_section_pass_view";
	}

	public init(root: cc.Node) {
		super.init(root);

		this.bg_img = this.ResBase.getNode("bg_img");
		//this.model = this.ResBase.getComponent("model", GameSpine);
		// this.lb_tip = this.ResBase.getComponent("lb_tip", cc.Label);

	}

	private _countdownHandle: NodeJS.Timer = undefined;
	//在此处初始化界面数据
	public initRunData(args: any) {
		super.initRunData();
		// this.lb_tip.string = args.tip;
		// 自动关闭相关
		this._countdownHandle = setTimeout(() => {
			clearInterval(this._countdownHandle);
			this._countdownHandle = undefined
			this.close();
		}, 3000);

		//this.model.play("ui_tongguanla_1_01", false, true);
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
	}


	public onClose() {
		if(this._countdownHandle){
			clearInterval(this._countdownHandle);
			this._countdownHandle = undefined;
		}
		super.onClose();
	}
	
}
