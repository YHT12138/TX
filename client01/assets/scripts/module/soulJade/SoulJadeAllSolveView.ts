
import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { ListView } from "../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { SoulJadeLO } from "../../config/SoulJadeLO";
import { COLOR_2_FONT_COLOR } from "../../core/constant/ClientEnum";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { EColorType_Common_Enum, EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { DecomposePreview_Decompose_C2S, Decompose_Decompose_C2S } from "../../proxy/proto/DecomposeProto";
import { SReward_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { DecomposeProxy } from "../../proxy/proxy/DecomposeProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { DecomposeModule } from "../decompose/DecomposeModule";
import { DecomposeModuleEventType } from "../decompose/types/DecomposeModuleEventType";
import { FishingHostListItem } from "../fishing/component/FishingHostListItem";
import { SoulJadeModule } from "../soulJade/SoulJadeModule";

@RefClass
export class SoulJadeAllSolveView extends BasePanel {
    private _useBtn: CommonButtonComponent;
    private _gp_rewards: ListView;
    private _itemGroup: cc.Node;
    private _emptyView: cc.Node;
    private _rarity_btn: GameButton;
    private _type_btn: GameButton;
    private _quality_btn: GameButton;
    private _list_fish_color: ListView;
    private _list_fish_node: cc.Node;
    private _rarity_lb: cc.Label;
    private _type_lb: cc.Label;
    private _quality_lb: cc.Label;
    private _bx_img_xiangxia3: GameSprite;
    private _bx_img_xiangxia2: GameSprite;
    private _bx_img_xiangxia1: GameSprite;

    //种类选中Type
    private _curClickType: number = 0;

    private _colorFilter: number = 0
    private _typeFilter: number = 0
    private _qualityFilter: number = 0
    //筛选出的存储数组
    private _colorTypeDataList = [];
    private _kineTypeDatatList = [];
    private _qualityTypeDatatList = [];


    public constructor() {
        super();
        this.skinName = 'soulJade/prefabs/SoulJadeSolveView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
        this._itemGroup = this.ResBase.getNode("itemGroup");
        this._emptyView = this.ResBase.getNode("emptyView");
        this._rarity_btn = this.ResBase.getComponent("rarity_btn", GameButton);
        this._type_btn = this.ResBase.getComponent("type_btn", GameButton);
        this._quality_btn = this.ResBase.getComponent("quality_btn", GameButton);
        this._list_fish_color = this.ResBase.getComponent("scroll", ListView);
        this._list_fish_node = this.ResBase.getNode("list_fish_color");
        this._bx_img_xiangxia1 = this.ResBase.getComponent("bx_img_xiangxia1", GameSprite);
        this._bx_img_xiangxia2 = this.ResBase.getComponent("bx_img_xiangxia2", GameSprite);
        this._bx_img_xiangxia3 = this.ResBase.getComponent("bx_img_xiangxia3", GameSprite);
        this._rarity_lb = this.ResBase.getComponent("rarity_lb", cc.Label);
        this._type_lb = this.ResBase.getComponent("type_lb", cc.Label);
        this._quality_lb = this.ResBase.getComponent("quality_lb", cc.Label);
        this._list_fish_color.setItemComponent(FishingHostListItem)
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        //筛选相关按钮事件
        this._rarity_btn.addListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.addListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._quality_btn.addListener(BtnEventType.OnTouchTap, this._onBtnTypeQuality, this);
        this._list_fish_color.node.on(ListEvent.ListItemTouched, this._onListTypeTouched, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        //筛选相关按钮事件

        this._rarity_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._quality_btn.addListener(BtnEventType.OnTouchTap, this._onBtnTypeQuality, this);
        this._list_fish_color.node.off(ListEvent.ListItemTouched, this._onListTypeTouched, this);
        this.resetInfo()
    }

    //种类筛选按钮
    private _onBtnRarityClick() {
        this._curClickType = 0;
        if(this._list_fish_node.active){
            //隐藏
            this._list_fish_node.active = false
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            this._list_fish_node.active = true;
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._colorTypeDataList;
            this._list_fish_node.position = cc.v3(100,43,0);
        }
    }

    //等级
    private _onBtnTypeClick() {
        this._curClickType = 1;
        if(this._list_fish_node.active){
            //隐藏
            this._list_fish_node.active = false
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            this._list_fish_node.active = true;
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._kineTypeDatatList;
            this._list_fish_node.position = cc.v3(100,-27,0);
        }
    }

    //品质
    private _onBtnTypeQuality() {
        this._curClickType = 2;
        if(this._list_fish_node.active){
            //隐藏
            this._list_fish_node.active = false
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            this._list_fish_node.active = true;
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._qualityTypeDatatList;
            this._list_fish_node.position = cc.v3(100,-96,0);
        }
    }

    private _curColorIndex: number = 0  //0代表全选 
    private _curLevelIndex: number = 0 //代表全选
    private _curQualityIndex: number = 0 //代表全选

    private _onListTypeTouched(index: number) {

        if(this._curClickType == 0){
            //种类
            this._curColorIndex = index;
            this._colorFilter = this._colorTypeDataList[index].color;
            this._rarity_lb.string = this._colorTypeDataList[index].labelString
            for (let i = 0; i < this._colorTypeDataList.length; i++) {
                if (i == index) {
                    this._colorTypeDataList[i].select = true;
                } else {
                    this._colorTypeDataList[i].select = false;
                }
            }
            this._onBtnRarityClick()
            this.updateRuneList()
        }else if(this._curClickType == 1){
            //等级
            this._curLevelIndex = index;
            this._typeFilter = this._kineTypeDatatList[index].color;
            this._type_lb.string = this._kineTypeDatatList[index].labelString
            for (let i = 0; i < this._kineTypeDatatList.length; i++) {
                if (i == index) {
                    this._kineTypeDatatList[i].select = true;
                } else {
                    this._kineTypeDatatList[i].select = false;
                }
            }
            this._onBtnTypeClick()
            this.updateRuneList()
        }else if(this._curClickType == 2){
            //品质
            this._curQualityIndex = index;
            this._qualityFilter = this._qualityTypeDatatList[index].color;
            this._quality_lb.string = this._qualityTypeDatatList[index].labelString
            for (let i = 0; i < this._qualityTypeDatatList.length; i++) {
                if (i == index) {
                    this._qualityTypeDatatList[i].select = true;
                } else {
                    this._qualityTypeDatatList[i].select = false;
                }
            }
            this._onBtnTypeClick()
            this.updateRuneList()
        }
    }

    //初始化筛选列表
    public initRunData() {
        super.initRunData();

        let COLOR_CONFIG = [
            "全部种类",
            "炎玉",
            "水玉",
            "雷玉",
            "风玉",
            "岩玉",
            "阳玉",
            "月玉",
            "蛇玉",
        ];

        let QUALIT_CONFIG = [
            "全部魂玉",
            "绿色魂玉",
            "蓝色魂玉",
            "紫色魂玉",
        ];

        //种类列表
        this._colorTypeDataList = [];
        for (let i = 0; i < COLOR_CONFIG.length; i++) {
            this._colorTypeDataList.push({ 
                labelString: COLOR_CONFIG[i], 
                color: i, 
                select: i == 0 ? true : false,
            })
        }
        //等级列表
        this._kineTypeDatatList = [];
        for (let i = 0; i <= 10; i++) {
            this._kineTypeDatatList.push({ 
                labelString: i == 0 ? "全部等级" : `${i}级`, 
                color: i, 
                select: i == 0 ? true : false,
            })
        }

        //品质列表
        this._qualityTypeDatatList = [];
        for (let i = 0; i < QUALIT_CONFIG.length; i++) {
            this._qualityTypeDatatList.push({ 
                labelString: QUALIT_CONFIG[i], 
                color: i, 
                select: i == 0 ? true : false,
            })
        }
        
        this._curClickType = 0;
        this._onListTypeTouched(this._colorFilter)
        this._curClickType = 1;
        this._onListTypeTouched(this._typeFilter)
        this._curClickType = 2;
        this._onListTypeTouched(this._qualityFilter)

        this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        this._bx_img_xiangxia3.source = "fishing/ui/fuwen_btn_lvse1.png";
        
        this._list_fish_node.active = false
    }

    public updateView(arg?): void {
        super.updateView(arg);
        this.resetInfo()
        //this.initRunData()
        this.getPreInfo()
    }

    resetInfo() {
        this._curColorIndex = 0;
        this._curLevelIndex = 0;
        this._curQualityIndex = 0;
    }

    updateRuneList() {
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
        let list = this.getRuneListInfoByFilter()
        if (list.length <= 0) {
            this._itemGroup.active = false
            this._emptyView.active = true
            return
        }
        this._emptyView.active = false
        this._itemGroup.active = true
        let data: DecomposePreview_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeSoulJade,
            runeUuids: null,
            soulJadeUuids: list,
            petUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposePreviewRequest(data, [])
    }

    getRuneListInfoByFilter(): List<UuidCostInfo_GameDef_S2C> {
        let list = new List<UuidCostInfo_GameDef_S2C>()
        SoulJadeModule.Ins.soulJadeList.forEach((value, key) => {
            if (value.heroUuid || list.length >= 100) return
            let config = SoulJadeLO.get(value.code)
            if (this.filterLevelFunc(value.level) && this.filterColorFunc(config) && this.filterQualityFunc(config)) {
                let a: UuidCostInfo_GameDef_S2C = {
                    uuid: value.uuid,
                    num: value.num,
                }
                list.push(a);
            }
        })
        return list
    }

    //等级筛选
    filterLevelFunc(level: number) {
        if (this._curLevelIndex == 0) return true
        return level == this._curLevelIndex 
    }

    //种类筛选
    filterColorFunc(config: SoulJadeLO) {
        if (this._curColorIndex == 0) return true
        return this._curColorIndex == config.kind
    }

    //品质筛选
    filterQualityFunc(config: SoulJadeLO) {
        if(config.color > 4) return false
        if (this._curQualityIndex == 0) return true
        return this._curQualityIndex + 1 == config.color
    }

    private _onClickUseBtn(): void {
        let list = this.getRuneListInfoByFilter()
        if (list.length <= 0) {
            PopMgr.Ins.show(i18n('无可分解魂玉'))
            return
        }
        let data: Decompose_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeSoulJade,
            runeUuids: null,
            petUuids: null,
            soulJadeUuids: list,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposeRequest(data, [])
    }
}