/*
 * @Author: yg
 * @Date: 2022/09/26
 * @Description: 多队伍改变映射窗口
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { HeroModule } from "../../hero/HeroModule";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { BattleFormationModule } from "../BattleFormationModule";
import { BattleFormationMapChangePanelHeroItem, IBattleFormationMapChangePanelHeroItemData } from "../items/BattleFormationMapChangePanelHeroItem";

export interface IBattleFormationMapChangePanelData {
    teamId: number;
    /**左边固定选右边 */
    leftUuid?: string;
    /**可选item初始显示uuid */
    chooseItemInitUuid?: string;

    /**右边固定选左边 */
    rightUuid?: string;
}

@RefClass
export class BattleFormationMapChangePanel extends BasePanel {
    private _heroList: ScrollerListComponent<IBattleFormationMapChangePanelHeroItemData>;
    private _filterTabBar: TabBarComponent;
    private _closeBtn: CommonButtonComponent;
    private _tips: cc.Label;
    private _leftHeroItem: BaseItem;
    private _rightHeroItem: BaseItem;
    private _leftBtn: CommonButtonComponent;
    private _rightBtn: CommonButtonComponent;
    private _rightItemMask: cc.Node;
    private _leftItemMask: cc.Node;
    private _mapHeroName: cc.Label;
    private _title: cc.Label;
    private _heroListTips: cc.Label;

    private _curFilter: number;
    private _allHero: Hero_GameDef_S2C[] = [];

    private _param: IBattleFormationMapChangePanelData;
    private targetUuid: string = "";

    public constructor() {
        super();
        this.skinName = "battleFormation/prefabs/battleFormationMapChangePanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._heroList.setItemComponent(BattleFormationMapChangePanelHeroItem);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._tips = this.ResBase.getComponent("tips", cc.Label);
        this._leftHeroItem = this.ResBase.getComponent("originHeroItem", BaseItem);
        this._rightHeroItem = this.ResBase.getComponent("targetHeroItem", BaseItem);
        this._leftBtn = this.ResBase.getComponent("leftBtn", CommonButtonComponent);
        this._rightBtn = this.ResBase.getComponent("rightBtn", CommonButtonComponent);
        this._rightItemMask = this.ResBase.getNode("rightItemMask");
        this._leftHeroItem.touchEnable = false;
        this._leftHeroItem.actionType = EntityActionType.Detial;
        this._leftHeroItem.isShowNameLabel = true;
        this._leftHeroItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
        this._leftHeroItem.isShowNumLabel = false;
        this._rightHeroItem.touchEnable = false;
        this._rightHeroItem.actionType = EntityActionType.Detial;
        this._rightHeroItem.isShowNameLabel = true;
        this._rightHeroItem.itemNameBg = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
        this._rightHeroItem.isShowNumLabel = false;
        this._leftItemMask = this.ResBase.getNode("leftItemMask");
        this._mapHeroName = this.ResBase.getComponent("mapHeroName", cc.Label);
        this._title = this.ResBase.getComponent("title", cc.Label);
        this._heroListTips = this.ResBase.getComponent("heroListTips", cc.Label);

        this._mapHeroName.node.parent.active = false;

        this._initFilterTabBar();
    }

    private _initFilterTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._filterTabBar.canDisselect = true;
        this._filterTabBar.onItemSelectCallback = this._updateFilterTab.bind(this);
        this._filterTabBar.setData(dataList);
    }

    private _updateFilterTab(index: number): void {
        this._curFilter = index;
        this._updateHeroList();
    }

    private _updateAllHero(sortByTeamHero: boolean): void {
        this._allHero = HeroModule.Ins.heroList.getArray();
        this._allHero.sort((a, b) => {
            if (sortByTeamHero) {
                a = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, a.uuid);
                b = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, b.uuid);
            }
            let cfgA = HeroLO.get(a.code);
            let cfgB = HeroLO.get(b.code);

            if (sortByTeamHero) {
                if (a.originalUuid || b.originalUuid) {
                    if (a.originalUuid && b.originalUuid) {
                        if (a.pos != b.pos) return a.pos && b.pos ? a.pos - b.pos : b.pos - a.pos;
                    } else if (a.originalUuid) {
                        if (a.pos) return -1;
                    } else {
                        if (b.pos) return 1;
                    }
                }
            }
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (a.starLevel != b.starLevel) return b.starLevel - a.starLevel;
            if (a.level != b.level) return b.level - a.level;
            return a.code - b.code;
        });
    }

    protected addEvents(): void {
        super.addEvents();
        this._leftBtn.addListener(BtnEventType.OnTouchTap, this._onClickLeftBtn, this);
        this._rightBtn.addListener(BtnEventType.OnTouchTap, this._onClickRightBtn, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._leftBtn.removeListener(BtnEventType.OnTouchTap, this._onClickLeftBtn, this);
        this._rightBtn.removeListener(BtnEventType.OnTouchTap, this._onClickRightBtn, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IBattleFormationMapChangePanelData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateHeroItem();
        this._updateBtnState();
        let isRight = !this._param.leftUuid;
        this._updateAllHero(!isRight);
        this._filterTabBar.setIndex(TabBarComponent.NONE);
        this._title.string = i18n`${this._param.teamId}队共鸣`;
        this._heroListTips.string = `${isRight ? i18n('主') : this._param.teamId}队宠物库`;
    }

    private _updateHeroItem(): void {
        // 更新左侧item，左侧显示的肯定是主队英雄数据
        if (this._param.leftUuid) {
            // 左侧固定选右边，这里对应改映射
            this._leftItemMask.active = false;
            this._leftHeroItem.node.active = true;

            let leftHeroInfo = HeroModule.Ins.getHero(this._param.leftUuid);
            let leftHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: leftHeroInfo.code, originData: leftHeroInfo }) as HeroDataLoader;
            this._leftHeroItem.loader = leftHeroLoader;
        } else {
            // 右侧固定选左边，这里对应选映射上阵
            if (this.targetUuid) {
                this._leftItemMask.active = false;
                this._leftHeroItem.node.active = true;

                let leftHeroInfo = HeroModule.Ins.getHero(this.targetUuid);
                let leftHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: leftHeroInfo.code, originData: leftHeroInfo }) as HeroDataLoader;
                this._leftHeroItem.loader = leftHeroLoader;
            } else {
                this._leftItemMask.active = true;
                this._leftHeroItem.node.active = false;
            }
        }
        // 更新右侧item，注意这里会有映射关系，右侧显示的肯定是对应队伍的英雄
        if (this._param.leftUuid) {
            // 左侧固定选右边，这里对应改映射
            if (this.targetUuid || this._param.chooseItemInitUuid) {
                this._rightItemMask.active = false;
                this._rightHeroItem.node.active = true;

                let uuid = this.targetUuid || this._param.chooseItemInitUuid;
                let rightHeroInfo = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, uuid);
                let rightHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: rightHeroInfo.code, originData: rightHeroInfo }) as HeroDataLoader;
                this._rightHeroItem.loader = rightHeroLoader;
            } else {
                this._rightItemMask.active = true;
                this._rightHeroItem.node.active = false;
            }
        } else {
            // 右侧固定选左边，这里对应选映射上阵
            this._rightItemMask.active = false;
            this._rightHeroItem.node.active = true;

            let rightHeroInfo = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, this._param.rightUuid);
            let rightHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: rightHeroInfo.code, originData: rightHeroInfo }) as HeroDataLoader;
            this._rightHeroItem.loader = rightHeroLoader;
        }

        this._updateTips();
    }

    private _updateTips(): void {
        if (this.targetUuid) {
            if (this._param.leftUuid) {
                let targetTeamHeroInfo = BattleFormationModule.Ins.getTeamHero(this._param.teamId, this.targetUuid);
                if (targetTeamHeroInfo) {
                    let initTeamHero = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, this._param.chooseItemInitUuid);
                    let initTeamHeroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, initTeamHero.code) as HeroDataLoader;
                    initTeamHeroLoader.showLevel = initTeamHero.level;
                    initTeamHeroLoader.showAvatar = initTeamHero.dermaCode;
                    this._tips.string = i18n`${initTeamHeroLoader.name}的共鸣关系将会与${this._rightHeroItem.loader.name}进行交换`;
                } else {
                    this._tips.string = i18n`将${this._leftHeroItem.loader.name}的等级装备100%共鸣至${this._rightHeroItem.loader.name}`;
                }
            } else {
                this._tips.string = i18n`将${this._leftHeroItem.loader.name}的等级装备100%共鸣至${this._rightHeroItem.loader.name}`;
            }
        } else {
            if (this._param.leftUuid) {
                this._tips.string = i18n('请在下方列表选择需要更改共鸣关系的宠物');
            } else {
                this._tips.string = i18n`需要给${this._rightHeroItem.loader.name}选择一个主队共鸣关系`;
            }
        }
    }

    private _updateBtnState(): void {
        let isRight = !this._param.leftUuid;
        this._rightBtn.node.active = this.targetUuid && !isRight;
        this._leftBtn.string = isRight ? i18n('共鸣上阵') : i18n('下阵');
    }

    private _updateHeroList(): void {
        let dataList: IBattleFormationMapChangePanelHeroItemData[] = [];
        let heroList = this._allHero;
        let battleFormationModule = BattleFormationModule.Ins;
        let filteredHeroList = heroList.filter((hero, index) => {
            let heroLO = HeroLO.get(hero.code);
            if (this._param.rightUuid) {
                // 选映射上阵，不显示已经被映射的英雄
                // 已经被其他英雄映射，直接排除
                if (battleFormationModule.getMainHeroBySubType(this._param.teamId, heroLO.subType)) return false;
            } else if (this._param.leftUuid) {
                // 改映射下阵或直接下阵，不显示映射leftUuid的队伍英雄
                let teamHero = BattleFormationModule.Ins.getTeamHero(this._param.teamId, hero.uuid);
                if (teamHero?.originalUuid == this._param.leftUuid) return false;
            }

            let profession = heroLO.profession
            if (heroLO.isVoidHero && hero.boundHeroUuid) {
                let bindHero = HeroModule.Ins.getHero(hero.boundHeroUuid)
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            if (profession) {
                return this._curFilter == TabBarComponent.NONE || this._curFilter == 0 || this._curFilter == profession
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            let uuid = filteredHeroList[i].uuid;
            // 改映射下阵时显示队伍英雄，选映射上阵时显示主队英雄
            let hero = this._param.leftUuid ? battleFormationModule.getTrueTeamHeroInfo(this._param.teamId, uuid) : HeroModule.Ins.getHero(uuid);
            dataList.push({
                heroInfo: hero,
                showOnPosImg: hero.originalUuid && hero.pos ? true : false,
                onClick: this._onHeroSelect.bind(this),
            });
        }
        this._heroList.replaceAll([].concat(dataList));
        this._heroList.emptyTip.active = dataList.length == 0;
    }

    private _onHeroSelect(data: IBattleFormationMapChangePanelHeroItemData): void {
        let itemHeroUuid = data.heroInfo.uuid;
        let trueUuid = this._param.leftUuid ? BattleFormationModule.Ins.getTrueMainHeroUuid(this._param.teamId, itemHeroUuid) : itemHeroUuid;
        this.targetUuid = trueUuid;
        this._updateHeroItem();
        this._updateBtnState();
    }

    private _onClickRightBtn(): void {
        if (!this.targetUuid) {
            PopMgr.Ins.show(i18n("请选择其他宠物！"));
            return;
        }

        let param: ICommonTipsDialogData = {
            commonTips: i18n`确认是否把${this._leftHeroItem.loader.name}的等级装备100%共鸣至${this._rightHeroItem.loader.name}？`,
            cb: true,
            source: "BattleFormationTeamMapChangePutDownTips",
            clickCB: (ret: { type: number }) => {
                if (ret.type) {
                    if (this._param.leftUuid) {
                        // 更换映射
                        HeroModule.Ins.dispatchEvent(EHeroEventType.TeamMapChangePutDown, this._param.chooseItemInitUuid, this._param.leftUuid, this.targetUuid);
                    }

                    this.close();
                }
            },
        };
        CommonModule.Ins.showCommonTip(param);
    }

    private _onClickLeftBtn(): void {
        if (this._param.rightUuid) {
            // 映射上阵
            if (!this.targetUuid) {
                PopMgr.Ins.show(i18n("请先选择要共鸣的宠物"));
                return;
            }

            HeroModule.Ins.dispatchEvent(EHeroEventType.TeamMapPutOn, this._param.rightUuid, this.targetUuid);
        } else if (this._param.chooseItemInitUuid) {
            // 直接下阵
            if (BattleFormationModule.Ins.getTeamFormationHeroNum(this._param.teamId) > 1) {
                let teamHero = BattleFormationModule.Ins.getTrueTeamHeroInfo(this._param.teamId, this._param.chooseItemInitUuid);
                let teamHeroLoader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, teamHero.code) as HeroDataLoader;
                teamHeroLoader.showLevel = teamHero.level;
                teamHeroLoader.showAvatar = teamHero.dermaCode;
                let param: ICommonTipsDialogData = {
                    commonTips: i18n`${teamHeroLoader.name}下阵后会把共鸣关系关闭，后续需重新选择主队共鸣宠物`,
                    cb: true,
                    source: "BattleFormationTeamNormalPutDownTips",
                    clickCB: (ret: { type: number }) => {
                        if (ret.type) {
                            HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, this._param.chooseItemInitUuid);

                        }
                    },
                };
                CommonModule.Ins.showCommonTip(param);
            } else {
                PopMgr.Ins.show(i18n("不能下阵所有队士"));
            }
        }

        this.close();
    }

    protected onClose() {
        this.targetUuid = "";
        this._allHero.length = 0;

        super.onClose();
    }
}