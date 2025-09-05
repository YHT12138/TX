import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent, ITabBarItemData } from "../../../component/ui/tabbar/TabBarComponent";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { HeroPutDownType } from "../../battleFormation/types/BattleFormationEnum";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../../hero/HeroModule";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../../hero/items/HeroFormationChangePosItemComp";
import { IHeroFormationViewHeroItemComponentData, HeroFormationViewHeroItemComponent } from "../../hero/items/HeroFormationViewHeroItemComponent";
import { EHeroEventType } from "../../hero/types/EHeroEventType";
import { TeamFormationModule } from "../../teamFormation/TeamFormationModule";
import { TeamFormationModuleEventType } from "../../teamFormation/TeamFormationModuleEventType";
import { TourNameFormationSelect } from "./TourNameFormationSelect";


@RefClass
export class TourNameFormationView extends BaseView {

    private _fightGroup: cc.Node;
    private _list: ScrollerListComponent<IHeroFormationViewHeroItemComponentData>;
    private _formationComp: HeroFormationChangePosItemComp;

    private _closeBtn: CommonButtonComponent;
    private _filterTabBar: TabBarComponent;
    private _middle: cc.Widget;

    private _curSelecter = new TourNameFormationSelect()
    private _fightNum: cc.Label;

    private _curFilterIndex: number = 0
    private _curTeamId: number = 0

    public constructor() {
        super()
        this.skinName = 'Tournament/prefabs/views/tourNameFormationView'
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

        this._middle = this.ResBase.getComponent("middle", cc.Widget);
        this._fightGroup = this.ResBase.getNode("fightGroup");
        this._list = this.ResBase.getComponent("content", ScrollerListComponent);
        this._list.setItemComponent(HeroFormationViewHeroItemComponent);
        this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        this._fightNum = this.ResBase.getComponent("fightNum", cc.Label);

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
        if (this._curFilterIndex != index) {
            this._curFilterIndex = index;
            this._updateHeroList();
        }
    }


    public updateView(args?: any): void {
        super.updateView(args);
        this._curTeamId = 1
        this._filterTabBar.canDisselect = true
        this._curFilterIndex = undefined;
        this._filterTabBar.setIndex(TabBarComponent.NONE, true);

        this._onMultiTeamItemClick(this._curTeamId, true);
        this._updateViewState();
        this._updateFormation()
        this._updateFigthNum()

    }


    private _updateViewState(): void {


        this._middle.top = 525;
        this._middle.updateAlignment();
        this._fightGroup.y = -434;
        this._fightGroup.scale = 1;

    }



    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData = {
            uuid2PosMap: this._curSelecter.getUuid2PosMap(this._curTeamId),
        };

        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onHeroSwap.bind(this);
        formationData.tryHeroPutDown = this._tryHeroPutDown.bind(this);


        this._formationComp.setData(formationData);
    }

    private _updateHeroList(): void {
        let dataList: IHeroFormationViewHeroItemComponentData[] = [];
        let showList = this._curSelecter.getHeroShowLists(this._curFilterIndex);
        for (let i = 0; i < showList.length; i++) {
            let heroEntity = showList[i];
            // let teamId = this._curSelecter.getTeamId?.(heroEntity.uuid);
            dataList.push({
                hero: heroEntity,
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formationComp.getCurPosByUuid(heroEntity.uuid),
                // onFormationTeamId: teamId,
                forceGray: this._isBindHero(heroEntity.uuid)
            });
        }
        this._list.replaceAll([].concat(dataList));

    }

    private _isBindHero(uuid): boolean {
        let bindUuid = HeroModule.Ins.voidBindMap[uuid]
        if (bindUuid) {
            let pos = this._formationComp.getCurPosByUuid(bindUuid)
            if (pos && pos > 0) {

                return true
            }
        }
        return false;
    }

    private _onHeroSelect(uuid: string, index: number): void {
        //虚空
        if (this._isBindHero(uuid)) {
            PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
            return
        }
        if (this._formationComp.getCurPosByUuid(uuid)) {
            PopMgr.Ins.show(i18n('已上阵'))
            return
        }
        this._formationComp.operateHero(uuid);

    }

    private _onHeroSwap(originPos: number, targetPos: number): void {

        let curFormationState = this._formationComp.getCurFormationState();

        let extParam = { curChooseTeamId: this._curTeamId }
        this._curSelecter.onHeroSwap(originPos, targetPos, curFormationState, extParam);
    }
    private _tryHeroPutDown(uuid: string) {
        this._curSelecter.tryPutDownHero(uuid)
    }

    private _onPutOnHero(uuid: string, extParam?: object): void {

        let curFormationState = this._formationComp.getCurFormationState();
        this._curSelecter.onHeroPutOn(uuid, curFormationState, { curChooseTeamId: this._curTeamId });
    }

    private _onPutDownHero(uuid: string, extParam: object): void {

        this._curSelecter.onHeroPutDown(uuid, { curChooseTeamId: this._curTeamId });
    }




    private _onMultiTeamItemClick(teamId: number, force: boolean): void {
        if (this._curTeamId != teamId || force) {

            this._curTeamId = teamId

            this._updateFormation()
            this._updateHeroList();
            this._updateFigthNum()


        }
    }


    protected addEvents(): void {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        TeamFormationModule.Ins.addListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this._teamInfoChange, this)

        HeroModule.Ins.addListener(EHeroEventType.NormalPutDown, this._putNormalDown, this);
        HeroModule.Ins.addListener(EHeroEventType.RebornPutDown, this._putRebornDown, this);

    }



    protected removeEvents(): void {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        TeamFormationModule.Ins.removeListener(TeamFormationModuleEventType.ModuleTeamInfoUpdate, this._teamInfoChange, this);
        HeroModule.Ins.removeListener(EHeroEventType.NormalPutDown, this._putNormalDown, this);
        HeroModule.Ins.removeListener(EHeroEventType.RebornPutDown, this._putRebornDown, this);
    }

    private _putNormalDown(args, ar1) {
        let uuid = ar1[0];

        this._onPutDownHero(uuid, undefined);
    }

    private _putRebornDown(args, ar1) {
        let uuid = ar1[0];
        let pos = this._curSelecter.getHeroPos(uuid)
        TeamFormationModule.Ins.HeroPutDown(MODULE_Common_Enum.HangUpCompetition, pos, HeroPutDownType.Rollback);
    }

    private _teamInfoChange() {
        this._updateFormation();
        this._updateHeroList()

        this._updateFigthNum()
    }

    private _updateFigthNum() {
        if (this._curSelecter.getFightCap) {
            this._fightNum.node.parent.active = true;
            this._fightNum.string = this._curSelecter.getFightCap(this._curTeamId);
        } else {
            this._fightNum.node.parent.active = false;
        }
    }



    protected onClose(): void {
        super.onClose();
        this._curFilterIndex = undefined;
        this._curTeamId = undefined;

    }




}