
import { ListView } from "../../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { SoulJadeLO } from "../../../config/SoulJadeLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { DecomposePreview_Decompose_C2S, Decompose_Decompose_C2S } from "../../../proxy/proto/DecomposeProto";
import { SReward_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { DecomposeProxy } from "../../../proxy/proxy/DecomposeProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { DecomposeModule } from "../../decompose/DecomposeModule";
import { DecomposeModuleEventType } from "../../decompose/types/DecomposeModuleEventType";
import { SoulJadeModule } from "../SoulJadeModule";

@RefClass
export class SoulJadeAllReSolveView extends BasePanel {
    private _useBtn: CommonButtonComponent;
    private _gp_rewards: ListView;
    private _screeningTabbar: TabBarComponent;
    private _filter_Color: TabBarComponent;
    private _itemGroup: cc.Node;
    private _emptyView: cc.Node;

    public constructor() {
        super();
        this.skinName = 'soulJade/prefabs/soulJadeAllReSolveView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
        this._screeningTabbar = this.ResBase.getComponent("screeningTabbarNode", TabBarComponent);
        this._filter_Color = this.ResBase.getComponent("filter_Color", TabBarComponent);
        this._itemGroup = this.ResBase.getNode("itemGroup");
        this._emptyView = this.ResBase.getNode("emptyView");
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        this.resetInfo()
    }

    private _curColorIndex: number = 0  //0代表全选 

    initTabBarColor() {
        this._curColorIndex = 0
        let typeArr = SoulJadeModule.Ins.getAllSoulJadeType();
        //这个代表全部
        typeArr.insert(0, 100000)
        let typeIcon = {
            0: 'soulJade/ui/fuwen_btn_all',
            1: 'soulJade/ui/fuwen_btn_hong',
            2: 'soulJade/ui/fuwen_btn_lv',
            3: 'soulJade/ui/fuwen_btn_lan'
        }
        let dataList = []
        typeArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: typeIcon[index],
                isSelected: index == this._curColorIndex,
            }
            dataList.push(data)
        })
        this._filter_Color.currentIndex = this._curColorIndex
        this._filter_Color.setData(dataList)
        this._filter_Color.onItemSelectCallback = this.updateTapColor.bind(this)
    }

    initTabBarNode2_Level() {
        this._curLevelIndex = 0
        let levelArr = ['All', 1, 2, 3]
        let dataList = []
        levelArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: index == this._curLevelIndex,
                text: String(value)
            }
            dataList.push(data)
        })
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);
        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this)
    }


    updateTapColor(index: number, data: ITabBarItemData) {
        if (index == this._curColorIndex) return
        this._curColorIndex = index;
        this.updateSoulJadeList()
    }

    private _curLevelIndex: number = 0//代表全选

    //等级点击
    updateTapLevel(index: number, data: ITabBarItemData) {
        if (index == this._curLevelIndex) return
        this._curLevelIndex = index;
        this.updateSoulJadeList()
    }

    public updateView(arg?): void {
        super.updateView(arg);
        this.resetInfo()
        this.initTabBarColor()
        this.getPreInfo()
    }

    resetInfo() {
        this._curColorIndex = 0
        this._curLevelIndex = 0
    }

    updateSoulJadeList() {
        this.getPreInfo()
    }

    updatePreView(args, args1) {
        let data: List<SReward_GameDef_S2C> = args1[0]
        let dataList = []
        data.forEach((value) => {
            let a: IEntityData = {
                type: value.type,
                code: value.code,
                num: value.num
            }
            dataList.push(a)
        })
        this._gp_rewards.dataProvider = dataList
    }

    getPreInfo() {
        let list = this.getSoulJadeListInfoByFilter()
        if (list.length <= 0) {
            this._itemGroup.active = false
            this._emptyView.active = true
            return
        }
        this._emptyView.active = false
        this._itemGroup.active = true
        let data: DecomposePreview_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeSoulJade,
            soulJadeUuids: list,
            runeUuids: null,
            petUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposePreviewRequest(data, [])
    }

    getSoulJadeListInfoByFilter(): List<UuidCostInfo_GameDef_S2C> {
        let list = new List<UuidCostInfo_GameDef_S2C>()
        SoulJadeModule.Ins.soulJadeList.forEach((value) => {
            if (value.heroUuid) return
            let config = SoulJadeLO.get(value.code)
            if (this.filterLevelFunc(value.level) && this.filterColorFunc(config)) {
                let a: UuidCostInfo_GameDef_S2C = {
                    uuid: value.uuid,
                    num: value.num
                }
                list.push(a);
            }
        })
        return list
    }

    filterLevelFunc(level: number) {
        if (level > 3) return false
        if (this._curLevelIndex == 0) return true
        return level == this._curLevelIndex 
    }

    filterColorFunc(config: SoulJadeLO) {
        if (this._curColorIndex == 0) return true
        return this._curColorIndex == config.color
    }

    private _onClickUseBtn(): void {
        let list = this.getSoulJadeListInfoByFilter()
        if (list.length <= 0) {
            PopMgr.Ins.show(i18n('无可分解魂玉'))
            return
        }
        let data: Decompose_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeSoulJade,
            soulJadeUuids: list,
            petUuids: null,
            runeUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposeRequest(data, [])
    }
}