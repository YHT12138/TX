import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";

export interface IMaintainedTipsDialogView {
	tipStr: string;
	comfirmCB?: () => void;
	cancelCB?: () => void;
	isClickMaskerToClose?: boolean;
}

@RefClass
export class MaintainedTipsDialogView extends BasePanel {
	public lbWithImage!: cc.Label;
	public btn_cancle!: CommonButtonComponent;
	public btn_confirm!: CommonButtonComponent;

	private params: IMaintainedTipsDialogView;

	public constructor() {
		super();
		this.skinName = `login/prefabs/view/login/MaintainedTipsDialogView`;
	}

	/**
	 * @description: 初始化
	 * @param root
	 */
	public init(root: cc.Node): void {
		super.init(root);

		this.btn_cancle = this.ResBase.getComponent("btn_cancle", CommonButtonComponent) as CommonButtonComponent;
		this.btn_confirm = this.ResBase.getComponent("btn_confirm", CommonButtonComponent) as CommonButtonComponent;

		this.lbWithImage = this.ResBase.getComponent("lbWithImage", cc.Label) as cc.Label;
	}

	public initRunData(args?: IMaintainedTipsDialogView): void {
		super.initRunData(args);

		this.params = args;
		this.lbWithImage.string = args.tipStr;

		this.isClickMaskerToClose = this.params.isClickMaskerToClose ?? true;
	}

	protected addEvents(): void {
		super.addEvents();
		this.btn_cancle.addListener(BtnEventType.OnTouchEnd, this._onCancel, this);
		this.btn_confirm.addListener(BtnEventType.OnTouchEnd, this._onConfirm, this);
	}

	private _onCancel() {
		this.close();
		let cancelCB = this.params.cancelCB;
		this.params.cancelCB = null;
		cancelCB && cancelCB();
	}

	private _onConfirm() {
		this.close();
		let comfirmCB = this.params.comfirmCB;
		this.params.comfirmCB = null;
		comfirmCB && comfirmCB();
	}

	protected removeEvents(): void {
		super.removeEvents();
		this.btn_cancle.removeListener(BtnEventType.OnTouchEnd, this._onCancel, this);
		this.btn_confirm.removeListener(BtnEventType.OnTouchEnd, this._onConfirm, this);
	}

	public updateView(params: IMaintainedTipsDialogView): void {
		this.params = params;
	}
}
