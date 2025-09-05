import { BaseItem } from "../../../component/ui/item/BaseItem";
import { TabBarComponent, ITabBarItemData } from "../../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../../component/ui/tabbar/TabBarItemComponent";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel"
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { GameLabel } from "../../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { ToyBaptizeUpLevelView } from "./ToyBaptizeUpLevelView";
import { ToyBaptizeView } from "./ToyBaptizeView";


export interface ToyBaptizeEntranceData {

    uuid: string,
    subViewType?: ToyBaptizeEntranceType
}


export enum ToyBaptizeEntranceType {
    baptize,
    baptizeUpLevel,
}

@RefClass
export class ToyBaptizeEntrance extends BasePanel {
    private _label: GameLabel;
    private _toyItem: BaseItem;
    private _toyName: GameLabel;
    private _subViewContent: ViewStackComponent;
    private _tabBar: TabBarComponent;
    private _curViewType: ToyBaptizeEntranceType = ToyBaptizeEntranceType.baptize;
    private _viewData: ToyBaptizeEntranceData = undefined;
    public constructor() {
        super()
        this.skinName = 'toyMain/prefabs/view/toyBaptizeEntrance';
    }
    public init(root: cc.Node) {
        super.init(root)
        this._toyItem = this.ResBase.getComponent("toyItem", BaseItem);
        this._toyItem.touchEnable = false;
        this._toyItem.isShowNumLabel = false;
        this._toyItem.isShowLevelLabel = false;
        this._toyName = this.ResBase.getComponent("toyName", GameLabel);
        this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._tabBarClick.bind(this);
        this._label = this.ResBase.getComponent("label", GameLabel);

    }

    public updateView(args: ToyBaptizeEntranceData): void {
        this._viewData = args;
        this._curViewType = args?.subViewType;
        this._initTabBar();
        this._updateToyInfo();
        this._updateRed();
    }

    private _updateRed() {
        let chi = this._tabBar.node?.children;
        if (chi && chi.length > 0) {
            for (let i = 0; i < chi.length; i++) {
                let one = chi[i];
                let comp = one.getComponent(TabBarItemComponent);
                let redNode = one.children[2];
                if (redNode) {
                    if (comp && comp.data.index == ToyBaptizeEntranceType.baptizeUpLevel) {
                        redNode.active = HeroArtifactModule.Ins.checkToyCanBatizeUpLevel(this._viewData.uuid);
                    }
                    else {
                        redNode.active = false;
                    }
                }
            }
        }
    }

    private _updateToyInfo(): void {
        let toy = HeroArtifactModule.Ins.getArtifact(this._viewData.uuid);
        if (!toy) return;

        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: toy.code, uuid: toy.uuid });
        this._toyItem.loader = loader;
        this._toyName.string = i18n(loader.name);
        this._toyName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
    }


    private _initTabBar() {
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
        let listDatas: ITabBarItemData[] = [
            { index: ToyBaptizeEntranceType.baptize, text: '洗练', icon: icon },
            { index: ToyBaptizeEntranceType.baptizeUpLevel, text: '精炼', icon: icon },
        ];
        let useIndex = this._curViewType ?? ToyBaptizeEntranceType.baptize;
        this._curViewType = undefined;
        this._tabBar.currentIndex = useIndex;
        this._tabBar.setData(listDatas);
        this._tabBarClick(useIndex);
    }

    private _tabBarClick(index: number, data?: ITabBarItemData) {

        if (index == this._curViewType) return;
        this._curViewType = index;

        switch (index) {
            case ToyBaptizeEntranceType.baptize:
                this._subViewContent.open(ToyBaptizeView, { uuid: this._viewData.uuid });
                this._label.string = '洗练';
                break
            case ToyBaptizeEntranceType.baptizeUpLevel:
                this._subViewContent.open(ToyBaptizeUpLevelView, { uuid: this._viewData.uuid });
                this._label.string = '精炼';
                break

        }
    }


    protected addEvents(): void {
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyBatizeUpLevel, this._updateRed, this);


        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._updateRed, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._updateRed, this);
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._updateRed, this);

    }
    protected removeEvents(): void {
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyBatizeUpLevel, this._updateRed, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._updateRed, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._updateRed, this);
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeResetRResponse, this._updateRed, this);
    }

}