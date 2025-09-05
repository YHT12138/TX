/**布阵主界面 */
import { TabBarComponent, ITabBarItemData } from "../../component/ui/tabbar/TabBarComponent";
import { HeroLO } from "../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../core/constant/ClientEnum";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { HeroProfessionType_Hero_Enum } from "../../proxy/proto/HeroProto";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroFormationChangePosItemComp, IHeroFormationChangePosItemCompData } from "../hero/items/HeroFormationChangePosItemComp";
import { HeroModule } from "../hero/HeroModule";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { MineFormationItemCompData, MineFormationItemComp } from "./MineFormationItemComp";
import { MineClearanceModule, MineClearanceModuleEventType } from "./MineClearanceModule";
import { UIMgr } from "../../core/manager/UIMgr";
import { TipsView } from "./rise/tipsView";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { HeroSelectView, IHeroSelectViewData } from "../hero/views/HeroSelectView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { AbyssMazeHeroProxy } from "../../proxy/proxy/AbyssMazeHeroProxy";
import { HeroPutOnType } from "../battleFormation/types/BattleFormationEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ChangeFormation_AbyssMazeHero_C2S, PutHeroDown_AbyssMazeHero_C2S } from "../../proxy/proto/AbyssMazeHeroProto";
import { List } from "../../extension/basecore/List";
import { AbyssMazeHeroPutDownType_AbyssMaze_Enum } from "../../proxy/proto/AbyssMazeProto";
import { GameLabel } from "../../extension/game/GameLabel";
import { UIUtils } from "../../core/utils/UIUtils";
import { AbyssMazeLimitLO } from "../../config/AbyssMazeLimitLO";



/**该类用于玩家主阵容的操作 */
@RefClass
export class MineFormationView extends BasePanel {
    private _title_1: GameLabel;


    private _tittNum: GameLabel;

    private _closeBtn: CommonButtonComponent;
    private _tabBar: TabBarComponent;
    private _list: ScrollerListComponent<MineFormationItemCompData>;
    private _formationComp: HeroFormationChangePosItemComp;
    // private format_tip_lb: cc.Label;
    private enter_btn: CommonButtonComponent;
    private _currentIndex: number;

    private _tmepList: List<Hero_GameDef_S2C> = new List()

    public constructor() {
        super();
        this.skinName = 'MineClearance/prefabs/mine_formation_view'
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._tabBar = this.ResBase.getComponent("filterTabBar", TabBarComponent);
        this._list = this.ResBase.getComponent("content", ScrollerListComponent);
        this._list.setItemComponent(MineFormationItemComp);
        this._formationComp = this.ResBase.getComponent("formation", HeroFormationChangePosItemComp);
        // this.format_tip_lb = this.ResBase.getComponent("format_tip_lb", cc.Label);
        this.enter_btn = this.ResBase.getComponent("enter_btn", CommonButtonComponent);
        this._initTabBar();
        this._tittNum = this.ResBase.getComponent("tittNum", GameLabel);
        this._title_1 = this.ResBase.getComponent("title_1", GameLabel);


    }

    public initRunData(): void {
        super.initRunData();
        MineClearanceModule.Ins.clearProxy()
        this._tmepList = undefined
    }

    // updateTittle() {

    //     return
    //     let id = MineClearanceModule.Ins.getModuleData().conditionId
    //     let limit = JSON.parse(AbyssMazeLimitLO.get(id).limit)
    //     let profession = limit[0]
    //     let needNum = limit[1]

    //     let name = PROFESSION_CONFIG[profession].name;
    //     this._title_1.string = `本次挑战至少出战${needNum}名${name}英雄`;
    //     let tee = this._formationComp.getCurFormationState()
    //     let a = 0
    //     tee.formation.getValues().forEach((value) => {
    //         let hero = MineClearanceModule.Ins.getFormationHeroByUUid(value)
    //         let config = HeroLO.get(hero.code)
    //         if (config.profession == profession) a++
    //     })
    //     this._tittNum.string = `${a}/${needNum}`

    //     UIUtils.setGrey(this.enter_btn.node, a < needNum)
    // }

    public updateView_this(): void {
        this._updateFormation();
        // 更新下方英雄列表信息
        this._tabBar.setIndex(TabBarComponent.NONE);
        // this.updateTittle()
        this._tittNum.node.active = false
        this._title_1.node.active = false
    }

    private _updateFormation(): void {
        let formationData: IHeroFormationChangePosItemCompData;
        formationData = {
            uuid2PosMap: undefined
        };
        formationData.onHeroPutOn = this._onPutOnHero.bind(this);
        formationData.getHeroInfoFunc = this.getFakeHeroIngo.bind(this)
        // formationData.onHeroPutDown = this._onPutDownHero.bind(this);
        formationData.tryHeroPutOn = this._tryPutOnHero.bind(this);
        formationData.tryHeroPutDown = this._onPutDownHero.bind(this);
        formationData.onHeroSwap = this._onHeroSwap.bind(this);
        this._formationComp.setData(formationData);
    }
    /**假的列表 */
    getFakeHeroIngo(uuid: string) {
        return MineClearanceModule.Ins.getFormationHeroByUUid(uuid)
    }

    private _updateTab(index: number): void {
        this._currentIndex = index;
        this._updateHeroList();
    }

    private _initTabBar(): void {
        let filterTypeList = [HeroProfessionType_Hero_Enum.Warrior, HeroProfessionType_Hero_Enum.Enchanter, HeroProfessionType_Hero_Enum.Assassinator, HeroProfessionType_Hero_Enum.Pastor, HeroProfessionType_Hero_Enum.Assistor, HeroProfessionType_Hero_Enum.Shooter];
        let dataList: ITabBarItemData[] = [];
        for (let i = 0; i < filterTypeList.length; i++) {
            let profession = filterTypeList[i];
            dataList.push({ icon: PROFESSION_CONFIG[profession].tabIcon, text: PROFESSION_CONFIG[profession].name, index: profession });
        }
        this._tabBar.canDisselect = true;
        this._tabBar.onItemSelectCallback = this._updateTab.bind(this);
        this._tabBar.setData(dataList);
    }

    private _updateHeroList(): void {
        let dataList: MineFormationItemCompData[] = [];
        let heroList = this.getHeroList();
        let uuidMap = {}
        heroList.forEach(e => {
            uuidMap[e.uuid] = e
        })
        let filteredHeroList = heroList.filter((hero: Hero_GameDef_S2C, index: number) => {
            let heroLO = HeroLO.get(hero.code);
            let profession = heroLO.profession
            if (heroLO.isVoidHero && hero.boundHeroUuid) {
                let bindHero = uuidMap[hero.boundHeroUuid]
                if (bindHero) {
                    profession = HeroLO.get(bindHero.code).profession
                }
            }
            if (profession) {
                return this._currentIndex == TabBarComponent.NONE || this._currentIndex == 0 || this._currentIndex == profession
            }
            return false;
        });

        for (let i = 0; i < filteredHeroList.length; i++) {
            let filteredHero = filteredHeroList[i];
            dataList.push({
                hero: { type: EEntityType_Common_Enum.EEntityTypeHero, code: filteredHero.code, uuid: filteredHero.uuid, originData: filteredHero },
                onSelect: this._onHeroSelect.bind(this),
                formationPos: this._formationComp.getCurPosByUuid(filteredHero.uuid),
                level: filteredHero.level
            });
        }
        this._list.replaceAll(dataList);
        this._list.emptyTip.active = dataList.length == 0;
        //  this.updateTittle()
    }


    private getHeroList() {
        if (!this._tmepList) {
            this._tmepList = MineClearanceModule.Ins.getFormationList()
        }
        return this._tmepList
    }

    private _onHeroSelect(uuid: string, index: number): void {
        this._formationComp.operateHero(uuid);
        this._updateHeroList();
    }

    public addEvents(): void {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this.enter_btn.addListener(BtnEventType.OnTouchTap, this._onSaveBtnTouchtTapHandler, this);
        // MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.fakePutOn, this._onNormalPutOn, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.fakePutDown, this.putDownSuccess, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.fakeExtend, this.putDownSuccess, this)

        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.updateFormationList, this.updateView_this, this)

    }

    public removeEvents(): void {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this.enter_btn.removeListener(BtnEventType.OnTouchTap, this._onSaveBtnTouchtTapHandler, this);
        // MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.fakePutOn, this._onNormalPutOn, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.fakePutDown, this.putDownSuccess, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.fakeExtend, this.putDownSuccess, this)

        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.updateFormationList, this.updateView_this, this)
        this._tmepList = undefined
    }

    /**确定进入游戏 */
    private _onSaveBtnTouchtTapHandler() {
        let tee = this._formationComp.getCurFormationState()
        if (tee.formation.length == 0) {
            PopMgr.Ins.show('请选择出战英雄')
            return
        }

        UIMgr.Ins.open(TipsView, UILayerType.View, tee.formation)
        return
        if (tee.formation.length < 3) {
            PopMgr.Ins.show(i18n(this._title_1.string))
        }
        else {

            return
            let a = 0
            let id = MineClearanceModule.Ins.getModuleData().conditionId
            let limit = JSON.parse(AbyssMazeLimitLO.get(id).limit)
            let needNum = limit[1];
            let profession = limit[0]
            tee.formation.getValues().forEach((value) => {
                let hero = MineClearanceModule.Ins.getFormationHeroByUUid(value)
                let config = HeroLO.get(hero.code)
                if (config.profession == profession) a++
            })
            if (a >= needNum) {

            }
            else {
                PopMgr.Ins.show(i18n(this._title_1.string))
            }
        }
    }

    private _onHeroSwap(originPos: number, targetPos: number): void {
        let data: ChangeFormation_AbyssMazeHero_C2S = {
            formation: this._formationComp.getCurFormationState().formation
        }
        AbyssMazeHeroProxy.Ins.ChangeFormationRequest(data)

    }


    /**上阵请求 */
    private _onPutOnHero(uuid: string): void {
        AbyssMazeHeroProxy.Ins.PutHeroOnRequest({ uuid: uuid })
    }

    // /**上阵请求成功回调,好像没用 */
    // private _onNormalPutOn(target: HeroModule, args: any[]): void {
    //     return
    //     let putOnUuid = args[0];
    //     this._formationComp.confirmPutOn({ uuid: putOnUuid, type: HeroPutOnType.Normal });
    // }

    protected _tryPutOnHero(uuid: string, targetPos: number): void {
        let heroList = this.getHeroList()
        let voidBindMap = {}
        heroList.forEach(e => {
            if (e.boundHeroUuid) {
                voidBindMap[e.uuid] = e.boundHeroUuid
                voidBindMap[e.boundHeroUuid] = e.uuid
            }
        })
        let bindUuid = voidBindMap[uuid]
        if (bindUuid) {
            let pos = this._formationComp.getCurPosByUuid(bindUuid)
            if (pos > 0) {
                PopMgr.Ins.show(i18n`羁绊绑定的队士不能一起上阵`)
                return
            }
        }

        this._formationComp.confirmPutOn({ uuid: uuid });
    }


    /**下阵界面 */
    private _onPutDownHero(uuid: string): void {
        let tee = this._formationComp.getCurFormationState()
        if (tee.formation.length <= 1) {
            PopMgr.Ins.show(i18n('不能下阵所有队士'))
            return
        }
        let heroList = MineClearanceModule.Ins.getFormationList().getArray()
        let param: IHeroSelectViewData = {
            originUuid: uuid,
            heroList: heroList,
            clickPutDownBtnFunc: () => {
                let list = new List<string>()
                list.push(uuid)
                let data: PutHeroDown_AbyssMazeHero_C2S = {
                    uuids: list,
                    type: AbyssMazeHeroPutDownType_AbyssMaze_Enum.Zeroless
                }
                AbyssMazeHeroProxy.Ins.PutHeroDownRequest(data, [AbyssMazeHeroPutDownType_AbyssMaze_Enum.Zeroless, list])
            },
            clickOkBtnFunc: (targetUuid) => {
                let list = new List<string>()
                list.push(uuid)
                list.push(targetUuid)
                let data: PutHeroDown_AbyssMazeHero_C2S = {
                    uuids: list,
                    type: AbyssMazeHeroPutDownType_AbyssMaze_Enum.Lossless
                }
                AbyssMazeHeroProxy.Ins.PutHeroDownRequest(data, [AbyssMazeHeroPutDownType_AbyssMaze_Enum.Lossless, list])
            },
            getHeroInfoFunc: this.getFakeHeroIngo.bind(this)
        }
        UIMgr.Ins.open(HeroSelectView, UILayerType.View, param);
    }

    /**下阵刷新列表 */
    private putDownSuccess(target: HeroModule, args: any[]): void {
        let putDownUuid = args[0].get(0)
        let newUuid = args[0].get(1)
        this._formationComp.confirmPutDown({ uuid: putDownUuid, type: AbyssMazeHeroPutDownType_AbyssMaze_Enum.Lossless, replaceHeroUuid: newUuid });
        if (args[0].length >= 2) {
            let num = 0
            let data1 = MineClearanceModule.Ins.getFormationHeroByUUid(putDownUuid)
            let data2 = MineClearanceModule.Ins.getFormationHeroByUUid(newUuid)
            for (let i = 0; i < this._tmepList.length; i++) {
                if (num >= 2) break
                let info = this._tmepList.get(i);
                if (info.uuid == data1.uuid) {
                    this._tmepList.set(i, data1)
                    num++
                }
                else if (info.uuid == data2.uuid) {
                    this._tmepList.set(i, data2)

                    num++
                }
            }
        }

        this._updateHeroList()

    }

    protected onClose() {
        super.onClose();
    }
}
