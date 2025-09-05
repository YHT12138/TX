import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import { NoticeType } from "../notice/NoticeType";
import { ToyTransformView } from "../toyTransform/ToyTransformView";
import { HeroTransformModule } from "./HeroTransformModule";
import { HeroTransformView } from "./HeroTransformView";

export interface ITransformMainViewData {
	/** 打开的界面，默认是队士特训 */
	subViewType?: TransformSubViewType;
}

export enum TransformSubViewType {
	/** 队员特训 */
	HeroTransform,
	/** 风物志祭炼 */
	ToyTransform
}

@RefClass
export class TransformMainView extends BaseView {
	private _tabBar: TabBarComponent;
	private _subViewContent: ViewStackComponent;
	private _closeBtn: GameButton;
	
    /* ---------- ---------- 一些自用变量 part ---------- ---------- */
	private _curViewType: TransformSubViewType;

	private _data: ITransformMainViewData;
    public set data(data: ITransformMainViewData) { this._data = data; }
    public get data(): ITransformMainViewData { return this._data; }
	
    /* ---------- ---------- 生命周期函数相关 part ---------- ---------- */
	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/transformMainView";
	}
	public init(root: cc.Node): void {
		super.init(root);
		this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
		this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
		this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
		this._closeBtn = this.ResBase.getComponent('closeBtn', GameButton);
	}
	public initRunData(): void {
		super.initRunData();

        let arr: ITabBarItemData[] = [
			{
				icon: "heroTransform/ui/mainView/auto/kfjjc_btn_lan",
				//backgroundSelected: "season_arena/ui/ui/kfjjc_btn_zi",
				index: 0,
				//text: "队员特训",
				//fontFixedColor: "#2a2a36",
				notice: NoticeType.HeroTransform,
			},
			{
				icon: "heroTransform/ui/mainView/auto/kfjjc_btn_zi",
				//backgroundSelected: "season_arena/ui/ui/kfjjc_btn_zi1",
				index: 1,
				//text: "神器祭炼",
				//fontFixedColor: "#2a2a36",
				notice: NoticeType.EnergyTransform,
			},
		];

		this._tabBar.setData(arr);
	}
	protected addEvents(): void {
		super.addEvents();
		this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
	}
	protected removeEvents(): void {
		super.removeEvents();
		this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
	}
	protected onClose(): void {
		super.onClose();
		this._curViewType = undefined;
	}
	public destroy(): void {
		if (this._subViewContent != null) {
			this._subViewContent.dispose();
			this._subViewContent = null;
		}
		super.destroy();
	}
	public updateView(arg?: ITransformMainViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;

		let subViewType = this._getSubViewType(arg?.subViewType);
		this._tabBar.setIndex(subViewType);

		if (HeroTransformModule.Ins.checkIsOpenTransform() && (HeroArtifactModule.Ins.checkIsOpenTransform() || MagicalModule.Ins.checkIsOpenTransform())) {
			this._tabBar.node.active = true;
		} else {
			this._tabBar.node.active = false;
		}
	}

	private _getSubViewType(subViewType?: TransformSubViewType): TransformSubViewType {
		if (subViewType == undefined) {
			if (!HeroTransformModule.Ins.checkIsOpenTransform()) {
				return TransformSubViewType.ToyTransform;
			} else {
				return TransformSubViewType.HeroTransform;
			}
		} else {
			return subViewType;
		}
	}

    /* ---------- ---------- 事件回调 part begin ---------- ---------- */
	/** 关闭界面 */
	private _onClickCloseBtn() {
		this.close();
	}


	/** tabbar 点击回调（设置下标） */
	private _openSubView(index: number, data?: ITabBarItemData) {
		if (this._curViewType == index) return;

		switch (index) {
			case TransformSubViewType.HeroTransform: {
				this._subViewContent.open(HeroTransformView);
				break;
			}
			case TransformSubViewType.ToyTransform: {
				this._subViewContent.open(ToyTransformView);
				break;
			}
		}
		this._curViewType = index;

		for (let i = 0; i < this._tabBar.data.length; i++) {
			UIUtils.setBlack(this._tabBar.node.children[i], true);
		}
		UIUtils.setBlack(this._tabBar.node.children[index], false);
	}
}
