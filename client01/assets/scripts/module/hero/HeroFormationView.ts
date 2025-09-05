import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HeroModule } from "./HeroModule";
import { HeroFormationViewHeroItemComponent, IHeroFormationViewHeroItemComponentData } from "./items/HeroFormationViewHeroItemComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "./items/HeroFormationChangePosItemComp";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { PlayerModule } from "../player/PlayerModule";
import { PlayerModuleEventType } from "../player/types/PlayerModuleEventType";
import { UIMgr } from "../../core/manager/UIMgr";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EHeroEventType } from "./types/EHeroEventType";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { BaseView } from "../../core/view/compoment/BaseView";
import { IFormationSelecter } from "./formationSelecter/IFormationSelecter";
import { MainFormationSelecter } from "./formationSelecter/MainFormationSelecter";
import { ListView } from "../../component/ui/list/ListView";
import { HeroFormationViewMultiTeamItem, IHeroFormationViewMultiTeamItemData } from "./items/HeroFormationViewMultiTeamItem";
import { HeroPutDownType, HeroPutOnType } from "../battleFormation/types/BattleFormationEnum";
import { BattleTeamModule } from "../battleTeam/BattleTeamModule";
import { BattleTeamUtil } from "../battleTeam/utils/BattleTeamUtil";
import { BattleTeamFormationSelecter } from "./formationSelecter/BattleTeamFormationSelecter";
import { BattleTeamModuleEventType } from "../battleTeam/types/BattleTeamModuleEventType";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { GameButton } from "../../extension/game/GameButton";
import { EliminationArenaModule } from "../higtPVP/EliminationArenaModule";
import { EliminationArenaEventType } from "../higtPVP/comp/EliminationArenaEventType";
import { ListEvent } from "../../component/ui/list/event/ListEvent";

export interface IHeroFormationViewData {
    /**模块ID，传递则使用多队伍布阵 */
    moduleId?: MODULE_Common_Enum;
    /**仅布阵，不显示使用信息 */
    notShowUseInfo?: boolean,
    /**强制隐藏 隐藏布阵的按钮 */
    forceHideHideButton?: boolean

    /**强制隐藏一队二队三队的页签(为真代表隐藏) */
    forceHideMulTeam?: boolean
}

/**该类用于玩家主阵容的操作 */
@RefClass
export class HeroFormationView extends BaseView {
    private _closeBtn: CommonButtonComponent;
    private _filterTabBar: TabBarComponent;
    private _formationBtns: TabBarComponent;
    private _list: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    private _formationComp: HeroFormationChangePosItemComp;
    private _fightNum: cc.Label;
    private _helpBtn: CommonButtonComponent;
    private _multiTeamList: ListView;
    private _useFormationBtn: CommonButtonComponent;
    private _fightGroup: cc.Node;
    private _middle: cc.Widget;
    private _scrollViewWidget: cc.Widget;
    private _longClickTipsLabel: cc.Label;
    private _changeBtn12: GameButton;
    private _changeBtn23: GameButton;
    private _toggle: cc.Toggle;

    private _curFilterIndex: number;
    private _curTeamId: number;

    private _curSelecter: IFormationSelecter;
    private _selecterMap: { [teamId: number]: IFormationSelecter };

    private _data: IHeroFormationViewData;

    public constructor() {
        super()
        this.skinName = `hero/prefabs/heroFormationView`;
        this.isOpaque = true;
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._filterTabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._formationBtns = this.ResBase.getComponent("formationBtns", TabBarComponent);
        this._list = this.ResBase.getComponent("content", ScrollerListComponent);
        this._list.setItemComponent(HeroFormationViewHeroItemComponent);
        this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._fightNum = this.ResBase.getComponent("fightNum", cc.Label);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._multiTeamList = this.ResBase.getComponent("multiTeamList", ListView);
        this._multiTeamList.setItemComponent(HeroFormationViewMultiTeamItem);
        this._useFormationBtn = this.ResBase.getComponent("useFormationBtn", CommonButtonComponent);
        this._fightGroup = this.ResBase.getNode("fightGroup");
        this._middle = this.ResBase.getComponent("middle", cc.Widget);
        this._scrollViewWidget = this.ResBase.getComponent("ScrollListView", cc.Widget);
        this._longClickTipsLabel = this.ResBase.getComponent("longClickTipsLabel", cc.Label);
        this._changeBtn12 = this.ResBase.getComponent("changeBtn12", GameButton);
        this._changeBtn23 = this.ResBase.getComponent("changeBtn23", GameButton);
        this._toggle = this.ResBase.getComponent("toggle", cc.Toggle);

        this._formationComp.useLocalData = false;
        this._initFilterTabBar();
        this._initFormationBtns();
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

    private _initFormationBtns(): void {
        let btnStrList = ["阵容一", "阵容二", "阵容三", "阵容四"];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < btnStrList.length; i++) {
            let btnName = btnStrList[i];
            let isSelected = i == 0;
            dataList.push({ icon: "hero/ui/formation/buzhen_titlebar2.png", iconSelect: "hero/ui/formation/buzhen_titlebar1.png",isSelected:isSelected, text: btnName, index: i+1 });
        }
        this._formationBtns.canDisselect = true;
        this._formationBtns.onItemSelectCallback = this._updateFormationTab.bind(this);
        this._formationBtns.setData(dataList);
        this._formationBtns.setIsSelectNotClick(true);

        // this._formationBtns.setIndex(1);
        //在这设置一下布阵数据
    }

    private _updateFormationTab(index: number): void {//index 1 2 3 4
        console.log("index ", index);
        //在这设置一下布阵数据
        //_onMultiTeamItemClick(index) index：teamid
        //_updateHeroList  可能不需要执行
        ///////////////////////////////////////------------------------------------------------------
        //方式2 
        // 全部下阵 然后上阵 
        //下阵， 需要判断一下是否清除上阵的pos字段，  切换阵容不需要清除，  不能发送下阵协议
        // console.log("this._formationComp.uuidListOnPos ", this._formationComp.uuidListOnPos);
        // for (let i = 0; i < this._formationComp.uuidListOnPos.length; i++) {
        //     let uuid = this._formationComp.uuidListOnPos[i];
        //     if(uuid){
        //         this._formationComp.setTryPutDownHeroUuid(uuid);
        //         HeroModule.Ins.dispatchEvent(EHeroEventType.NormalPutDown, uuid);
        //     }
        // }
        // 上阵
    }

    public updateView(args?: IHeroFormationViewData): void {
        super.updateView(args);
        this._data = args;
        if (args?.moduleId && BattleTeamUtil.isBattleTeamModuleUnlock(args.moduleId, false)) {
            let usedTeamId = BattleTeamModule.Ins.getTeamId(args.moduleId);
            if (usedTeamId == BattleTeamModule.Ins.MainTeamId) {
                this._curTeamId = BattleTeamModule.Ins.MainTeamId + 1;
            } else {
                this._curTeamId = usedTeamId;
            }
        } else {
            this._curTeamId = BattleTeamModule.Ins.MainTeamId;
        }
        this._updateMultiTeamList();
        this._onMultiTeamItemClick(this._curTeamId, true);
        this._updateViewState();
        this._updateHelpBtnState();
    }

    private _updateMultiTeamList(createNewSelecter = true): void {
        createNewSelecter && (this._selecterMap = {});
        let mainTeamId = BattleTeamModule.Ins.MainTeamId;
        let moduleId = this._data?.moduleId;
        let dataList: IHeroFormationViewMultiTeamItemData[] = [];
        let showUstTeam = !this._data?.notShowUseInfo;
        console.log("_updateMultiTeamList moduleId ", moduleId)
        if (moduleId && BattleTeamUtil.isBattleTeamModuleUnlock(moduleId, false)) {
            for (let i = mainTeamId; i < BattleTeamModule.Ins.maxBattleFormationNum; i++) {
                let teamId = i + 1;
                dataList.push({
                    teamId: teamId,
                    teamName: teamId + i18n('队'),
                    isCurTeam: showUstTeam && BattleTeamModule.Ins.getTeamId(moduleId) == teamId,
                    selected: this._curTeamId == teamId,
                    onClick: this._onMultiTeamItemClick.bind(this)
                })
                createNewSelecter && (this._selecterMap[teamId] = new BattleTeamFormationSelecter(teamId, moduleId));
            }
        } else {
            dataList.push({
                teamId: mainTeamId,
                teamName: i18n('主队'),
                isCurTeam: false,
                selected: this._curTeamId == mainTeamId,
                onClick: this._onMultiTeamItemClick.bind(this)
            })
            createNewSelecter && (this._selecterMap[mainTeamId] = new MainFormationSelecter(mainTeamId));
        }
        console.log("this._selecterMap ", this._selecterMap);
        this._multiTeamList.dataProvider = dataList;
    }

    private _updateViewState(): void {
        let showMultiTeam = this._data?.moduleId && this._multiTeamList.dataProvider.length > 1;
        if (showMultiTeam&&!this._data?.forceHideMulTeam) {
            this._multiTeamList.node.active = true;
            this._multiTeamList.node.parent.parent.active = true
            this._middle.top = 585;
            this._middle.updateAlignment();
            this._fightGroup.y = -22;
            this._fightGroup.scale = 0.7;
        } else {
            this._multiTeamList.node.active = false;
            this._multiTeamList.node.parent.parent.active = false
            this._middle.top = 560;
            this._middle.updateAlignment();
            this._fightGroup.y = -450;
            this._fightGroup.scale = 1;
        };



        if (this._data?.moduleId && this._data.moduleId == MODULE_Common_Enum.EliminationArena && !this._data?.forceHideHideButton) {
            this._toggle.node.parent.active = true
        }
        else {
            this._toggle.node.parent.active = false
        }
    }

    private _updateToggle() {
        if (this._data?.moduleId && this._data.moduleId == MODULE_Common_Enum.EliminationArena) {
            this._toggle.isChecked = EliminationArenaModule.Ins.isHideTeam(this._curTeamId);

        }
    }

    private _requestHideTeam() {
        this._toggle.isChecked = !this._toggle.isChecked
        if (this._data?.moduleId && this._data.moduleId == MODULE_Common_Enum.EliminationArena) {
            EliminationArenaModule.Ins.hideTeamRequest(this._curTeamId)
        }
    }

    private _updateHelpBtnState(): void {
        //隐藏多队伍说明按钮
        //this._helpBtn.node.active = this._curTeamId != BattleTeamModule.Ins.MainTeamId;
    }

    private _onMultiTeamItemClick(teamId: number, force = false): void {
        if (!BattleTeamUtil.isTeamUnlock(teamId, true)) return;

        if (this._curTeamId != teamId || force) {
            let itemIndex: number;
            if (this._curTeamId != undefined) {
                itemIndex = this._getMultiTeamItemIndex(this._curTeamId);
                let oldItemData = this._multiTeamList.dataProvider[itemIndex] as IHeroFormationViewMultiTeamItemData;
                oldItemData.selected = false;
                this._multiTeamList.updateOneItem(itemIndex, oldItemData);
            }
            this._curTeamId = teamId;
            itemIndex = this._getMultiTeamItemIndex(this._curTeamId);
            let newItemData = this._multiTeamList.dataProvider[itemIndex] as IHeroFormationViewMultiTeamItemData;
            newItemData.selected = true;
            this._multiTeamList.updateOneItem(itemIndex, newItemData);
            this._curSelecter = this._selecterMap[this._curTeamId];
            this._updateFormation();
            this._curFilterIndex = undefined;
            this._filterTabBar.setIndex(TabBarComponent.NONE);
            this._updateFightNum();
            this._updateUseFormationBtn();

            this._curSelecter?.onTeamItemClick && this._curSelecter.onTeamItemClick();
            let scrollViewTopWidget = this._curSelecter.getHeroListTopWidget ? this._curSelecter.getHeroListTopWidget() : 28;
            this._scrollViewWidget.top = 15//scrollViewTopWidget;
            this._scrollViewWidget.updateAlignment();
            this._longClickTipsLabel.node.active = this._curSelecter.isLongClickTipsShow ? this._curSelecter.isLongClickTipsShow() : false;

            this._updateHelpBtnState();
            this._updateToggle();
        }
    }

    private _getMultiTeamItemIndex(teamId: number): number {
        if (this._data?.moduleId) {
            return teamId - 1;
        } else {
            return 0;
        }
    }

    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: this._curSelecter.getUuid2PosMap(),
        };
        if (this._curSelecter.getHeroInfoFunc) formationData.getHeroInfoFunc = this._curSelecter.getHeroInfoFunc.bind(this._curSelecter);
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onHeroSwap.bind(this);
        formationData.tryHeroPutDown = this._tryPutDownHero.bind(this);
        formationData.tryHeroPutOn = this._tryPutOnHero.bind(this);
        this._formationComp.setData(formationData);
    }

    /**更新战力 */
    private _updateFightNum(): void {
        if (this._curSelecter.getFightCap) {
            this._fightNum.node.parent.active = true;
            this._fightNum.string = this._curSelecter.getFightCap();
        } else {
            this._fightNum.node.parent.active = false;
        }
    }

    private _updateUseFormationBtn(): void {
        this._useFormationBtn.node.active = !this._data?.notShowUseInfo && this._data?.moduleId && BattleTeamModule.Ins.getTeamId(this._data.moduleId) != this._curTeamId;
    }

    private _updateFilterTab(index: number): void {
        if (this._curFilterIndex != index) {
            this._curFilterIndex = index;
            this._updateHeroList();
        }
    }

    private _updateHeroList(): void {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let showList = this._curSelecter.getHeroShowLists(this._curFilterIndex);
        for (let i = 0; i < showList.length; i++) {
            let heroEntity = showList[i];
            let teamId = this._curSelecter.getTeamId?.(heroEntity.uuid);

            let isGray = false;
            let uuid = heroEntity.uuid;
            let bindUuid = HeroModule.Ins.voidBindMap[uuid];
            if (bindUuid) {
                let bindTeamId = this._curSelecter.getTeamId?.(bindUuid);
                if (bindTeamId) isGray = true;
            }
            if(this._data?.forceHideMulTeam){
                teamId=undefined; 
            }
            dataList.push({
                hero: heroEntity,
                onSelect: this._onHeroSelect.bind(this),
                onLongClick: this._curSelecter?.onLongClick?.bind(this._curSelecter),
                needLongClickTips: this._curSelecter?.needLongClickTips?.bind(this._curSelecter),
                formationPos: this._formationComp.getCurPosByUuid(heroEntity.uuid),
                onFormationTeamId: teamId,
                forceGray: isGray
            });
        }
        this._list.replaceAll([].concat(dataList));
        console.log("***showList ", showList);
        console.log("***dataList ", dataList);
        console.log("this._formationComp ",this._formationComp);
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formationComp.operateHero(uuid);
        // this._updateHeroList();
    }

    public addEvents(): void {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._useFormationBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseFormationBtn, this);

        PlayerModule.Ins.addListener(PlayerModuleEventType.PlayerFightUpdate, this._updateFightNum, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);
        BattleTeamModule.Ins.addListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);
        BattleTeamModule.Ins.addListener(BattleTeamModuleEventType.ModuleTeamInfoUpdate, this._onModuleTeamInfoUpdate, this);

        HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.NormalPutOn, this._onNormalPutOn, this);
        HeroModule.Ins.addListener(EHeroEventType.TeamMapChangePutDown, this._onTeamMapPutDown, this);
        HeroModule.Ins.addListener(EHeroEventType.TeamMapPutOn, this._onMapPutOn, this);
        HeroModule.Ins.addListener(EHeroEventType.RefreshFormationViewModel, this._onRefreshFormationViewModel, this);

        this._changeBtn12.addListener(BtnEventType.OnTouchEnd, this._changeTeam12, this);
        this._changeBtn23.addListener(BtnEventType.OnTouchEnd, this._changeTeam23, this);
        this._toggle.node.on('toggle', this._requestHideTeam, this);
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.hideTeam, this._updateToggle, this)

        this._multiTeamList.node.on(ListEvent.ListItemTouched, this._onListTypeTouched, this)
    }

    public removeEvents(): void {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._useFormationBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseFormationBtn, this);

        PlayerModule.Ins.removeListener(PlayerModuleEventType.PlayerFightUpdate, this._updateFightNum, this);

        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroListUpdate, this);
        BattleTeamModule.Ins.removeListener(BattleTeamModuleEventType.BattleTeamInfoUpdate, this._onBattleTeamInfoUpdate, this);
        BattleTeamModule.Ins.removeListener(BattleTeamModuleEventType.ModuleTeamInfoUpdate, this._onModuleTeamInfoUpdate, this);

        HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._onNormalPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._onRebornPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.ChangePutDown, this._onChangePutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.NormalPutOn, this._onNormalPutOn, this);
        HeroModule.Ins.removeListener(EHeroEventType.TeamMapChangePutDown, this._onTeamMapPutDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.TeamMapPutOn, this._onMapPutOn, this);
        HeroModule.Ins.removeListener(EHeroEventType.RefreshFormationViewModel, this._onRefreshFormationViewModel, this);

        this._changeBtn12.removeListener(BtnEventType.OnTouchEnd, this._changeTeam12, this);
        this._changeBtn23.removeListener(BtnEventType.OnTouchEnd, this._changeTeam23, this);
        this._toggle.node.off('toggle', this._requestHideTeam, this);
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.hideTeam, this._updateToggle, this)

        this._multiTeamList.node.off(ListEvent.ListItemTouched, this._onListTypeTouched, this)
    }

    private _onListTypeTouched(index: number) {
        console.log("打开", index)
    }

    private _changeTeam12() {
        BattleTeamModule.Ins.changeTeam({ moduleId: this._data.moduleId, toTeamId: 1, fromTeamId: 2 })
    }

    private _changeTeam23() {
        BattleTeamModule.Ins.changeTeam({ moduleId: this._data.moduleId, toTeamId: 2, fromTeamId: 3 })
    }


    private _onClickHelpBtn(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.BattleFormation1,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onClickUseFormationBtn(): void {
        if (this._data?.moduleId) {
            BattleTeamModule.Ins.setBattleTeam(this._curTeamId, this._data.moduleId);
        }
    }

    private _onHeroSwap(originPos: number, targetPos: number): void {
        // this._updateHeroList();
        let curFormationState = this._formationComp.getCurFormationState();
        this._curSelecter.onHeroSwap(originPos, targetPos, curFormationState);
    }

    private _onPutOnHero(uuid: string, extParam?: object): void {
        // this._updateHeroList();
        let curFormationState = this._formationComp.getCurFormationState();
        console.log("curFormationState ", curFormationState);
        console.log("extParam ", extParam);
        this._curSelecter.onHeroPutOn(uuid, curFormationState, extParam);
    }

    private _onPutDownHero(uuid: string, extParam: object): void {
        // this._updateHeroList();
        console.log("_onPutDownHero uuid ", uuid);
        this._curSelecter.onHeroPutDown(uuid, extParam);//发协议
    }

    private _tryPutDownHero(uuid: string): void {
        this._curSelecter.tryPutDownHero(uuid);
    }

    private _tryPutOnHero(uuid: string, targetPos: number): void {
        this._curSelecter.tryPutOnHero(uuid, targetPos);
    }

    private _onNormalPutDown(target: HeroModule, args: any[]): void {
        console.log("_onNormalPutDown ------------",args);
        let putDownUuid = args[0];
        //添加字段  判断是换阵容还是英雄下针  不能执行onHeroPutDown方法
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType.Normal });
    }

    private _onRebornPutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType.Rollback });
    }

    private _onChangePutDown(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0];
        let newUuid = args[1];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType.Change, replaceHeroUuid: newUuid });
    }

    private _onNormalPutOn(target: HeroModule, args: any[]): void {
        let putOnUuid = args[0];
        let bindUuid = HeroModule.Ins.voidBindMap[putOnUuid]
        if (bindUuid) {
            let pos = this._formationComp.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                return
            }
        }
        this._formationComp.confirmPutOn({ uuid: putOnUuid, type: HeroPutOnType.Normal });
    }

    private _onTeamMapPutDown(target: HeroModule, args: any[]): void {
        // 原本a->b,改为c->b,参数为a的uuid、b的uuid、c的uuid
        let putDownUuid = args[0];
        let originUuid = args[1];
        let replaceHeroUuid = args[2];
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: HeroPutDownType.MapPutDown, originUuid: originUuid, replaceHeroUuid: replaceHeroUuid });
    }

    private _onMapPutOn(target: HeroModule, args: any[]): void {
        let putOnUuid = args[0];
        let targetUuid = args[1];
        this._formationComp.confirmPutOn({ uuid: putOnUuid, type: HeroPutOnType.MapPutOn, mapUuid: targetUuid });
    }

    private _onRefreshFormationViewModel(target: HeroModule, args: any[]): void {
        this._formationComp.updateModels();
    }

    private _onHeroListUpdate(): void {
        this._formationComp.updateUuid2BattlePosMap(this._curSelecter.getUuid2PosMap());
        this._updateHeroList();
    }

    private _onBattleTeamInfoUpdate(): void {
        this._formationComp.updateUuid2BattlePosMap(this._curSelecter.getUuid2PosMap());
        this._updateHeroList();
        this._updateFightNum();
        // this._formationComp.updateModels();
    }

    private _onModuleTeamInfoUpdate(): void {
        this._updateMultiTeamList(false);
        this._updateUseFormationBtn();
    }

    protected onClose(): void {
        super.onClose();
        this._curFilterIndex = undefined;
        this._curTeamId = undefined;
        this._curSelecter = undefined;
    }
}