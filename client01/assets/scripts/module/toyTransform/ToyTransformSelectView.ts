import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { MagicalLO } from "../../config/MagicalLO";
import { COLOR_CONFIG } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalUtil } from "../magical/utils/MagicalUtil";
import { NoticeType } from "../notice/NoticeType";
import ToyTransformSelectViewItem, { IToyTransformSelectViewItemData } from "./items/ToyTransformSelectViewItem";
import { ToyTransformUtil } from "./utils/ToyTransformUtil";

const ToyStepConfig: { [step: number]: string } = {
    [3]: '蓝色',
    [4]: '紫色',
    [5]: '橙色',
    [6]: '红色',
    [7]: '红色专属',
    [8]: '金色',
}

export interface IToyTransformSelectViewData {
    isShowAll?: boolean,
    toyInfo?: HeroArtifact_GameDef_S2C,
    magicalInfo?: Magical_GameDef_S2C,
    onClick?(info: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C): void,
    selectedUuids?: string[];
    confirmSelect?(selectUuids: string[]): void,

    /**子界面类型，默认风物志 */
	subViewType?: ToyTransformSelectViewSubViewType;
    /**是否不展示tabBar */
    noShowTabBar?: boolean;
    /**界面标题 */
    showTitle?: string;
    /**一个页签展示可改造风物志和武器 */
    showToyAndMagical?: boolean;
}

export const enum ToyTransformSelectViewSubViewType {
	/**风物志 */
	Toy,
	/**武器 */
	Magical,
}

@RefClass
export class ToyTransformSelectView extends BasePanel {

    private _btnSure: CommonButtonComponent;
    private _btnClose: GameButton;
    private _scrollView: ScrollerListComponent<IToyTransformSelectViewItemData>;

    private _nodeBtn: cc.Node;
    private _chooseNumtips: GameLabel;
    private _labelTip: GameLabel;

    private _tabBar: TabBarComponent;
    private _title: GameLabel;


    private _curSelectUuids: string[] = [];

    private _curViewType: ToyTransformSelectViewSubViewType;

    private _data: IToyTransformSelectViewData;
    public set data(data: IToyTransformSelectViewData) {
        this._data = data;
    }
    public get data(): IToyTransformSelectViewData {
        return this._data;
    }

    public constructor() {
        super();
        this.skinName = "toyTransform/prefabs/toyTransformSelectView";
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._btnSure = this.ResBase.getComponent("btnSure", CommonButtonComponent);

        this._nodeBtn = this.ResBase.getNode("btnNode");
        this._chooseNumtips = this.ResBase.getComponent("chooseNumtips", GameLabel);
        this._labelTip = this.ResBase.getComponent("labelTip", GameLabel);


        this._scrollView = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._scrollView.setItemComponent(ToyTransformSelectViewItem);

        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
        this._title = this.ResBase.getComponent("title", GameLabel);
    }

	public initRunData(): void {
		super.initRunData();
	}

    protected addEvents(): void {
        this._btnClose.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._btnSure.addListener(BtnEventType.OnTouchTap, this._OnClickSureBtn, this);
    }

    protected removeEvents(): void {
        this._btnClose.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._btnSure.removeListener(BtnEventType.OnTouchTap, this._OnClickSureBtn, this);
    }

	public updateView(arg?: IToyTransformSelectViewData): void {
		super.updateView(arg);
        if (arg) this.data = arg;
        this._curSelectUuids = [].concat(arg?.selectedUuids ?? []);

        let tabBarData = this._getTabBarData();
        let showTabBar = !arg?.noShowTabBar && tabBarData.length > 1;
        if (!showTabBar) {
            // 传递notice，然后立刻隐藏TabBar节点，在界面销毁后再次打开时红点会报错
            tabBarData.forEach(data => data.notice = undefined);
        }
        this._tabBar.setData(tabBarData);
        this._tabBar.node.active = showTabBar;
        let trueType = this._getTrueType(arg?.subViewType);
        this._tabBar.setIndex(trueType);
	}

    private _getTabBarData(): ITabBarItemData[] {
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
		let listDatas: ITabBarItemData[] = [];
        if (HeroArtifactModule.Ins.checkIsOpenTransform()) {
            listDatas.push({ index: ToyTransformSelectViewSubViewType.Toy, text: i18n('挑选风物志'), icon: icon });
        }
        if (MagicalModule.Ins.checkIsOpenTransform()) {
            listDatas.push({ index: ToyTransformSelectViewSubViewType.Magical, text: i18n('挑选武器'), icon: icon, notice: NoticeType.MagicalTransformSelectViewTab });
        }
        return listDatas;
    }

    private _getTrueType(type?: ToyTransformSelectViewSubViewType): ToyTransformSelectViewSubViewType {
        if (type != undefined) {
            if (this._tabBar.data.findIndex(data => data.index === type) >= 0) {
                return type;
            }
        }
        return HeroArtifactModule.Ins.checkIsOpenTransform() ? ToyTransformSelectViewSubViewType.Toy : ToyTransformSelectViewSubViewType.Magical;
    }

    private _openSubView(index: number, data?: ITabBarItemData): void {
		this._curViewType = index;

		// 打开相应界面
		switch (this._curViewType) {
			case ToyTransformSelectViewSubViewType.Toy: {
                this._title.string = this.data.showTitle ?? i18n('挑选风物志)';
                this._updateView();
				break;
			}
			case ToyTransformSelectViewSubViewType.Magical: {
                this._title.string = this.data.showTitle ?? i18n('挑选武器');
				this._updateView();
				break;
			}
		}
	}

    private _getCanTransformToyListData(): IToyTransformSelectViewItemData[] {
        let configToy = HeroArtifactLO.store;
        let artifactList = HeroArtifactModule.Ins.artifactList;
        let dataList: IToyTransformSelectViewItemData[] = [];
        for (let i = 0; i < artifactList.length; i++) {
            let value = artifactList[i];
            let nextConfig = ToyTransformUtil._getUpSectionConfig(value, true); // 筛选出还没改造完的
            if (nextConfig == undefined) continue;

            let data: IToyTransformSelectViewItemData = {
                toyInfo: value,
                cb: this._onClickToyCallback.bind(this),
                isShowOnPosImg: false,
                haveHero: value.heroUuid.length > 0 ? 1 : 0,
                color: configToy[value.code].color
            }
            dataList.push(data);
        }

        dataList.sort((a, b) => {
            if (a.color == b.color) {
                return b.toyInfo.level - a.toyInfo.level;
            }
            return b.color - a.color;
        });
        return dataList;
    }

    private _getCanTransformMagicalListData(): IToyTransformSelectViewItemData[] {
        let dataList: IToyTransformSelectViewItemData[] = [];
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            if (!MagicalUtil.isMagicalCanTransform(magical)) return;
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid });
            // 筛选出还没改造完且满星的
            let data: IToyTransformSelectViewItemData = {
                magicalInfo: magical,
                cb: this._onClickMagicalCallback.bind(this),
                isShowOnPosImg: false,
                haveHero: magical.heroUuid.length > 0 ? 1 : 0,
                color: loader.color
            }
            dataList.push(data);
        })

        dataList.sort((a, b) => {
            if (a.color == b.color) {
                return (b.magicalInfo.reformLevel ?? 0) - (a.magicalInfo.reformLevel ?? 0);
            }
            return b.color - a.color;
        });
        return dataList;
    }

    private _updateView(): void {
        let dataList: IToyTransformSelectViewItemData[] = [];
        let configToy = HeroArtifactLO.store;
        let artifactList = HeroArtifactModule.Ins.artifactList;

        if (this.data.isShowAll) {
            // 选择需要改造的风物志或武器
            if (this.data.showToyAndMagical) {
                // 展示全部
                dataList = this._getCanTransformToyListData();
                if (MagicalModule.Ins.checkIsOpenTransform()) {
                    dataList = dataList.concat(this._getCanTransformMagicalListData());
                }
                this._labelTip.string = i18n('满星红色或者金色风物志方可进行祭炼\n满星红色武器方可进行祭炼');
            } else if (this._curViewType == ToyTransformSelectViewSubViewType.Toy) {
                // 显示全部满星风物志，不需要考虑是否上阵
                // 获得满星的风物志列表（且不是已经改造完成了）
                dataList = this._getCanTransformToyListData();
                this._labelTip.string = i18n('满星红色或者金色风物志方可进行祭炼');
            } else if (this._curViewType == ToyTransformSelectViewSubViewType.Magical) {
                dataList = this._getCanTransformMagicalListData();
                this._labelTip.string = i18n('满星红色武器方可进行祭炼');
            }

            this._labelTip.node.active = true;
            this._nodeBtn.active = false;
        } else if (this.data.toyInfo || this.data.magicalInfo) {
            // 选择进阶消耗
            if (this.data.toyInfo && this._curViewType == ToyTransformSelectViewSubViewType.Toy) {
                let toyInfo = this.data.toyInfo;
                let curSecLevel = toyInfo.sectionLevel ?? 0;
                let costCfg = ToyTransformUtil.getToySecCfg(toyInfo.code, curSecLevel);
                if (costCfg) {
                    let costConditions = JSON.parse(costCfg.costs);
                    let originToyUuid = toyInfo.uuid;
                    artifactList.forEach((toy, index) => {
                        if (toy.uuid != originToyUuid && ToyTransformUtil.checkCondition(costConditions, toy) && toy.isInit) {
                            let toyNum = toy.num ?? 1;
                            for (let i = 0; i < toyNum; ++i) {
                                let fakeUuid = `${toy.uuid}#${i}`;
                                let data: IToyTransformSelectViewItemData = {
                                    toyInfo: toy,
                                    cb: this._onClickToyCallback.bind(this),
                                    isShowOnPosImg: true,
                                    haveHero: toy.heroUuid.length > 0 ? 1 : 0,
                                    color: configToy[toy.code].color,
                                    canSelect: true,
                                    selected: this._curSelectUuids.indexOf(fakeUuid) >= 0,
                                    fakeUuid: fakeUuid
                                }
                                dataList.push(data);
                            }
                        }
                    })
                    dataList.sort((a, b) => {
                        if (a.haveHero == b.haveHero) {
                            if (a.color == b.color) {
                                return b.toyInfo.level - a.toyInfo.level;
                            }
                            return b.color - a.color;
                        }
                        return a.haveHero - b.haveHero;
                    })
                }
            } else if (this.data.magicalInfo && this._curViewType == ToyTransformSelectViewSubViewType.Magical) {
                let magicalInfo = this.data.magicalInfo;
                let curSecLevel = magicalInfo.reformSection ?? 0;
                let costCfg = MagicalUtil.getMagicalTransformSectionCfg(magicalInfo.code, curSecLevel + 1);
                if (costCfg) {
                    let costConditions = JSON.parse(costCfg.costs);
                    let originMagicalUuid = magicalInfo.uuid;
                    MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
                        if (magical.uuid != originMagicalUuid && MagicalUtil.checkTransformCondition(costConditions, magical.code, magical.starLevel, magical.entry) && !magical.reformLevel) {
                            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid });
                            let magicalNum = magical.num ?? 1;
                            for (let i = 0; i < magicalNum; ++i) {
                                let fakeUuid = `${magical.uuid}#${i}`;
                                let data: IToyTransformSelectViewItemData = {
                                    magicalInfo: magical,
                                    cb: this._onClickMagicalCallback.bind(this),
                                    isShowOnPosImg: true,
                                    haveHero: magical.heroUuid.length > 0 ? 1 : 0,
                                    color: loader.color,
                                    canSelect: true,
                                    selected: this._curSelectUuids.indexOf(fakeUuid) >= 0,
                                    fakeUuid: fakeUuid
                                }
                                dataList.push(data);
                            }
                        }
                    })
                    dataList.sort((a, b) => {
                        if (a.haveHero == b.haveHero) {
                            if (a.color == b.color) {
                                return (b.magicalInfo.reformLevel ?? 0) - (a.magicalInfo.reformLevel ?? 0);
                            }
                            return b.color - a.color;
                        }
                        return a.haveHero - b.haveHero;
                    })
                }
            }
            

            this._labelTip.node.active = false;
            this._nodeBtn.active = true;
            this._updateShow();
        }
        
        dataList.forEach((data, index) => data.index = index);
        this._scrollView.dataProvider = dataList;
    }

    private _updateShow(): void {
        if (this._curViewType == ToyTransformSelectViewSubViewType.Toy && this.data.toyInfo) {
            let curInfo = this.data.toyInfo;
            let config = ToyTransformUtil._getUpSectionConfig(curInfo, true);
            if (config) {
                let costConfigs = JSON.parse(config.costs);
                let costConfig = costConfigs[0];
                if (costConfig) {
                    let step = costConfig[0];
                    let starNum = costConfig[1];
                    let needNum = costConfig[2];

                    let type = ToyStepConfig[step];
                    let haveNum = this._curSelectUuids.length;

                    this._chooseNumtips.string = `需放入${starNum}星${type}品质风物志：${haveNum}/${needNum}`;
                }
            }
        } else if (this._curViewType == ToyTransformSelectViewSubViewType.Magical &&this.data.magicalInfo) {
            let curInfo = this.data.magicalInfo;
            let curSecLevel = curInfo.reformSection ?? 0;
            let config = MagicalUtil.getMagicalTransformSectionCfg(curInfo.code, curSecLevel + 1);
            if (config) {
                let costConfigs = JSON.parse(config.costs);
                let costConfig = costConfigs[0];
                if (costConfig) {
                    let color = costConfig[0];
                    let starNum = costConfig[1];
                    let needNum = costConfig[2];

                    let haveNum = this._curSelectUuids.length;

                    this._chooseNumtips.string = `需放入${starNum}星${COLOR_CONFIG[color]?.name ?? ''}品质武器：${haveNum}/${needNum}`;
                }
            }
        } else {
            this._nodeBtn.active = false;
        }
    }

    public close(isDestroy: boolean = false) {
        super.close(isDestroy);
    }

    protected onClose() {
		super.onClose();
        this._curSelectUuids = [];
	}

    /* ---------- ---------- 事件回调 part begin ---------- ---------- */

    private _OnClickSureBtn() {
        if (this.data.confirmSelect) this.data.confirmSelect(this._curSelectUuids);
        this.close();
    }
    
    private _onClickCloseBtn() {
        this.close();
    }

    private _onClickToyCallback(toyInfo: HeroArtifact_GameDef_S2C, itemIndex: number, fakeUuid?: string) {
        let curInfo = this.data.toyInfo;
        if (curInfo) {
            if (!fakeUuid) return;
            let index = this._curSelectUuids.indexOf(fakeUuid);
            if (index >= 0) {
                // 取消选中
                this._curSelectUuids.splice(index, 1);
                let itemData = this._scrollView.dataProvider[itemIndex];
                itemData.selected = false;
                this._scrollView.updateItem(itemIndex, itemData);
            } else {
                if (toyInfo.heroUuid) {
                    PopMgr.Ins.show(`当前风物志已穿戴`);
                } else {
                    let curSecLevel = curInfo.sectionLevel ?? 0;
                    let costCfg = ToyTransformUtil.getToySecCfg(curInfo.code, curSecLevel);
                    if (costCfg) {
                        let costConditions = JSON.parse(costCfg.costs);
                        if (this._curSelectUuids.length < costConditions[0][2]) {
                            this._curSelectUuids.push(fakeUuid);
                            let itemData = this._scrollView.dataProvider[itemIndex];
                            itemData.selected = true;
                            this._scrollView.updateItem(itemIndex, itemData);
                        } else {
                            PopMgr.Ins.show(`已选满`);
                        }
                    }
                }
            }

            this._updateShow();
        } else {
            this.data.onClick(toyInfo);
            this.close();
        }
    }

    private _onClickMagicalCallback(magicalInfo: Magical_GameDef_S2C, itemIndex: number, fakeUuid?: string) {
        let curInfo = this.data.magicalInfo;
        if (curInfo) {
            if (!fakeUuid) return;
            let index = this._curSelectUuids.indexOf(fakeUuid);
            if (index >= 0) {
                // 取消选中
                this._curSelectUuids.splice(index, 1);
                let itemData = this._scrollView.dataProvider[itemIndex];
                itemData.selected = false;
                this._scrollView.updateItem(itemIndex, itemData);
            } else {
                if (magicalInfo.heroUuid) {
                    PopMgr.Ins.show(`当前武器已穿戴`);
                } else {
                    let curSecLevel = curInfo.reformSection ?? 0;
                    let costCfg = MagicalUtil.getMagicalTransformSectionCfg(curInfo.code, curSecLevel + 1);
                    if (costCfg) {
                        let costConditions = JSON.parse(costCfg.costs);
                        if (this._curSelectUuids.length < costConditions[0][2]) {
                            this._curSelectUuids.push(fakeUuid);
                            let itemData = this._scrollView.dataProvider[itemIndex];
                            itemData.selected = true;
                            this._scrollView.updateItem(itemIndex, itemData);
                        } else {
                            PopMgr.Ins.show(`已选满`);
                        }
                    }
                }
            }

            this._updateShow();
        } else {
            this.data.onClick(magicalInfo);
            this.close();
        }
    }
}
