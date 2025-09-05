import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { HeroTransformModule } from "./HeroTransformModule";
import { HeroTransformTaskPanelItem, IHeroTransformTaskPanelItemData } from "./HeroTransformTaskPanelItem";
import { HeroTransformEventType } from "./types/HeroTransformEventType";

export interface IHeroTransformTaskPanelData { }

@RefClass
export class HeroTransformTaskPanel extends BasePanel {

    private _scrollViewList: ScrollerListComponent<IHeroTransformTaskPanelItemData>;
    private _taskAllProgressLabel: GameLabel;
    private _closeBtn: GameButton;

    /* ---------- ---------- 一些自用变量 part ---------- ---------- */

	private _data: IHeroTransformTaskPanelData;
    public set data(data: IHeroTransformTaskPanelData) { this._data = data; }
    public get data(): IHeroTransformTaskPanelData { return this._data; }

    /* ---------- ---------- 生命周期函数相关 part ---------- ---------- */
	public constructor() {
		super();
		this.skinName = "heroTransform/prefabs/heroTransformTaskPanel";
	}
	public init(root: cc.Node): void {
		super.init(root);

        this._scrollViewList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._scrollViewList.setItemComponent(HeroTransformTaskPanelItem);

        this._taskAllProgressLabel = this.ResBase.getComponent("taskAllProgressLabel", GameLabel);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
	}
	public initRunData(): void {
		super.initRunData();
	}
	protected addEvents(): void {
		super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.ProgressFinish, this._onProgressFinish, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.UpdateTransformInfo, this._updateView, this);
	}
	protected removeEvents(): void {
		super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.ProgressFinish, this._onProgressFinish, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.UpdateTransformInfo, this._updateView, this);
	}
	public updateView(arg?: IHeroTransformTaskPanelData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._updateView();
	}


    private _updateView() {
        let heroTransformInfo = HeroTransformModule.Ins.getCurTransformHero();
        if (heroTransformInfo == undefined) {
            PopMgr.Ins.show(i18n`无特训队士`);
            this.close();
            return;
        }

        let transInfo = HeroTransformModule.Ins.getTransformInfo();
        let cfgList = JSON.parse(transInfo.transformTaskKey);

        let dataList: IHeroTransformTaskPanelItemData[] = [];
        for (let i = 0; i < cfgList.length; i++) {
            let data: IHeroTransformTaskPanelItemData = {
                taskCode: cfgList[i].code,
                key: cfgList[i].key,
                isTarget: cfgList[i].isTarget
            }
            dataList.push(data);
        }

        dataList.sort((a, b) => {
            if (a.isTarget == true && b.isTarget == false) {
                return 1;
            }
            else if (a.isTarget == false && b.isTarget == true) {
                return -1;
            }
            else return 0;
        })

        this._scrollViewList.replaceAll(dataList);

        let cnt = 0;
        for (let i = 0; i < cfgList.length; i++) {
            if (cfgList[i].isTarget == true) {
                cnt++;
            }
        }

        this._taskAllProgressLabel.string = `${cnt}/${cfgList.length}`;
    }
    
    private _onClickCloseBtn() {
        this.close();
    }

    private _onProgressFinish() {
        PopMgr.Ins.show(i18n`进度已完成`);
        this.close();
    }
}
