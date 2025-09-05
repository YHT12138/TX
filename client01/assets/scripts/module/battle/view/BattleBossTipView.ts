import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";

@RefClass
export class BattleBossTipView extends BaseView {

	private bossTips: cc.Node;

	constructor() {
		super();
		this.skinName = "battle/prefabs/view/battle_boss_tip_view";
		this.isPlayDefaultCloseSound = false;
		//真实全屏，忽略那个刘海屏
		this.ignoreWidgetTopAdjust = true;
		this.ignoreWidgetBottomAdjust = true;
	}

	public init(root: cc.Node) {
		super.init(root);

		this.bossTips = this.ResBase.getNode("content_boss_come");
		let canvasSize = cc.view.getCanvasSize();
		this.ResBase.getNode("bg_spine1").scaleY = Math.max(1, canvasSize.height / 1280);
		this.ResBase.getNode("bg_spine2").scaleY = - Math.max(1, canvasSize.height / 1280)
	}

	//在此处初始化界面数据
	public initRunData(args: any) {
		super.initRunData();

		let name = args[0];
		//将来袭spine替换为图片
		let bossSpine = this.bossTips.getChildByName("bg_effect").getComponent(GameSprite);
		bossSpine.source = name
		//bossSpine.play(name, false, true);
	}

	//添加监听 在这里添加的监听会在界面隐藏时候移除
	protected addEvents() {
		super.addEvents();
	}

	//移除监听 界面隐藏时就会调用
	protected removeEvents() {
		super.removeEvents();
	}

	protected onClose() {
		super.onClose();
	}
}
