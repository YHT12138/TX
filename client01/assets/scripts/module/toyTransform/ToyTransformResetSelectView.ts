import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameLabel } from "../../extension/game/GameLabel";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import ToyTransformSelectViewItem, { IToyTransformSelectViewItemData } from "./items/ToyTransformSelectViewItem";

const enum ViewType {
	/**风物志 */
	Toy,
	/**武器 */
	Magical,
}

@RefClass
export class ToyTransformResetSelectView extends BasePanel {
    private _ScrollView: ScrollerListComponent<IToyTransformSelectViewItemData>;
    private _tabBar: TabBarComponent;
    private _title: GameLabel;

    private _curViewType: ViewType;

    private _param: { toy: IToyTransformSelectViewItemData[], magical: IToyTransformSelectViewItemData[] };

    public constructor() {
        super();
        this.skinName = 'toyTransform/prefabs/toyTransformResetSelectView'
    }

    protected init(root: cc.Node): void {
        super.init(root)

        this._ScrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._ScrollView.setItemComponent(ToyTransformSelectViewItem);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
        this._title = this.ResBase.getComponent("title", GameLabel);
    }

    public updateView(arg: { toy: IToyTransformSelectViewItemData[], magical: IToyTransformSelectViewItemData[] }): void {
        this._param = arg;

        this._initTabbar();
        let trueType = this._getTrueType();
        this._tabBar.setIndex(trueType);
        this._tabBar.node.active = this._tabBar.data?.length > 1;
    }

    private _updateList(listData: IToyTransformSelectViewItemData[]): void {
        this._ScrollView.dataProvider = listData;
    }

    private _initTabbar(): void {
		let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
		let listDatas: ITabBarItemData[] = [];
        if (HeroArtifactModule.Ins.checkIsOpenTransform()) {
            listDatas.push({ index: ViewType.Toy, text: '挑选风物志', icon: icon });
        }
        if (MagicalModule.Ins.checkIsOpenTransform()) {
            listDatas.push({ index: ViewType.Magical, text: '挑选武器', icon: icon });
        }
		this._tabBar.setData(listDatas);
	}

    private _getTrueType(type?: ViewType): ViewType {
        if (type != undefined) {
            if (this._tabBar.data.findIndex(data => data.index === type) >= 0) {
                return type;
            }
        }
        return HeroArtifactModule.Ins.checkIsOpenTransform() ? ViewType.Toy : ViewType.Magical;
    }

    private _openSubView(index: number, data?: ITabBarItemData): void {
		this._curViewType = index;

		// 打开相应界面
		switch (this._curViewType) {
			case ViewType.Toy: {
                this._title.string = '选择风物志';
                this._updateList(this._param?.toy ?? []);
				break;
			}
			case ViewType.Magical: {
                this._title.string = '选择武器';
				this._updateList(this._param?.magical ?? []);
				break;
			}
		}
	}
}