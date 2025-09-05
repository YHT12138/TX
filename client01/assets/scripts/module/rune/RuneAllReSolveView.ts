
import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { ListView } from "../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { RuneLO } from "../../config/RuneLO";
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
import { RuneModule } from "./RuneModule";

@RefClass
export class RuneAllReSolveView extends BasePanel {
    private _useBtn: CommonButtonComponent;
    private _gp_rewards: ListView;
    private _itemGroup: cc.Node;
    private _emptyView: cc.Node;
    private _rarity_btn: GameButton;
    private _type_btn: GameButton;
    private _list_fish_color: ListView;
    private _list_fish_node: cc.Node;
    private _rarity_lb: cc.Label;
    private _type_lb: cc.Label;
    private _bx_img_xiangxia2: GameSprite;
    private _bx_img_xiangxia1: GameSprite;
    private _topBtns: GameButton[] = [];//品级按钮
    private _bottomBtns: GameButton[] = [];//等级按钮

    //种类选中Type
    private _curClickType: number = 0;
    private _colorFilter: number = 0
    private _typeFilter: number = 0
    //筛选出的存储数组
    private _colorTypeDataList = [];
    private _kineTypeDatatList = [];

    public constructor() {
        super();
        this.skinName = 'rune/prefabs/runeAllReSolveView'
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._useBtn = this.ResBase.getComponent("useBtn", CommonButtonComponent);
        this._itemGroup = this.ResBase.getNode("itemGroup");
        this._emptyView = this.ResBase.getNode("emptyView");
        this._rarity_btn = this.ResBase.getComponent("rarity_btn", GameButton);
        this._type_btn = this.ResBase.getComponent("type_btn", GameButton);
        this._list_fish_color = this.ResBase.getComponent("scroll", ListView);
        this._list_fish_node = this.ResBase.getNode("list_fish_color");
        this._bx_img_xiangxia1 = this.ResBase.getComponent("bx_img_xiangxia1", GameSprite);
        this._bx_img_xiangxia2 = this.ResBase.getComponent("bx_img_xiangxia2", GameSprite);
        this._rarity_lb = this.ResBase.getComponent("rarity_lb", cc.Label);
        this._type_lb = this.ResBase.getComponent("type_lb", cc.Label);
        this._list_fish_color.setItemComponent(FishingHostListItem);
        let btnNames = ["all_btn", "1_btn", "2_btn", "3_btn"];
        let btnNames2 = ["all_btn_2", "1_btn_2", "2_btn_2", "3_btn_2"];
        for (let i = 0; i < 4; i++) {
            this._topBtns[i] = this.ResBase.getComponent(btnNames[i], GameButton);
            this._bottomBtns[i] = this.ResBase.getComponent(btnNames2[i], GameButton);
        }
    }

    protected addEvents(): void {
        super.addEvents();
        this._useBtn.addListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.addListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        //筛选相关按钮事件
        this._rarity_btn.addListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.addListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._list_fish_color.node.on(ListEvent.ListItemTouched, this._onListTypeTouched, this);

        this._topBtns.forEach((value, index) => {
            value.addListener(BtnEventType.OnTouchTap, () => {
                this._curClickType = 0;
                this._onListTypeTouched(index)
                value.node.getChildByName("select").active = true
                //隐藏其他
                this.refreshBtns(index);
            }, this)
        })
        this._bottomBtns.forEach((value, index) => {
            value.addListener(BtnEventType.OnTouchTap, () => {
                this._curClickType = 1;
                this._onListTypeTouched(index);
                this.refreshBtns(index);
            }, this)
        })
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._useBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUseBtn, this);
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposePreviewResponse, this.updatePreView, this)
        DecomposeModule.Ins.removeListener(DecomposeModuleEventType.DecomposeRResponse, this.close, this)
        //筛选相关按钮事件

        this._rarity_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnRarityClick, this);
        this._type_btn.removeListener(BtnEventType.OnTouchTap, this._onBtnTypeClick, this);
        this._list_fish_color.node.off(ListEvent.ListItemTouched, this._onListTypeTouched, this);
        this.resetInfo()

        this._topBtns.forEach((value) => {
            value.clearListeners();
        })
        this._bottomBtns.forEach((value) => {
            value.clearListeners();
        })
    }

    private refreshBtns(curSelIndex: number) {
        if (this._curClickType == 0) {
            this._topBtns.forEach((value, index) => {
                value.node.getChildByName("select").active = false
                if (curSelIndex == index) {
                    value.node.getChildByName("select").active = true
                }
            })
        } else { 
            this._bottomBtns.forEach((value, index) => {
                value.node.getChildByName("select").active = false
                if (curSelIndex == index) {
                    value.node.getChildByName("select").active = true
                }
            })
        }
    }

    //种类筛选按钮
    private _onBtnRarityClick() {
        this._curClickType = 0;
        if(this._list_fish_node.active){
            //隐藏
            // this._list_fish_node.active = false
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            // this._list_fish_node.active = true;
            this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._colorTypeDataList;
            this._list_fish_node.position = cc.v3(100,25,0);
        }
    }

    //等级
    private _onBtnTypeClick() {
        this._curClickType = 1;
        if(this._list_fish_node.active){
            //隐藏
            // this._list_fish_node.active = false
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        }else{
            //显示
            // this._list_fish_node.active = true;
            this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse2.png";
            this._list_fish_color.dataProvider = this._kineTypeDatatList;
            this._list_fish_node.position = cc.v3(100,-50,0);
        }
    }

    private _curColorIndex: number = 0  //0代表全选 
    private _curLevelIndex: number = 0 //代表全选

    private _onListTypeTouched(index: number) {
        if(this._curClickType == 0){
            //品质
            //if (index == this._curColorIndex) return
            this._curColorIndex = index;
            //let data = this._colorTypeDataList[index]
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
        }else{
            //等级
            //if (index == this._curLevelIndex) return
            this._curLevelIndex = index;
            //let data = this._kineTypeDatatList[index]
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
        }
    }

    //初始化筛选列表
    public initRunData() {
        super.initRunData();

        let COLOR_CONFIG = [
            "全部护身符",
            "红色护身符",
            "绿色护身符",
            "蓝色护身符",
        ];

        this._colorTypeDataList = [];
        for (let i = 0; i < 4; i++) {
            this._colorTypeDataList.push({ 
                //labelTxtColor: (new cc.Color()).fromHEX(COLOR_2_FONT_COLOR[i]), 
                labelString: COLOR_CONFIG[i], 
                color: i, 
                select: i == 0 ? true : false,
            })
        }
        
        this._kineTypeDatatList = [];
        for (let i = 0; i < 4; i++) {
            this._kineTypeDatatList.push({ 
                //labelTxtColor: (new cc.Color()).fromHEX("FFEFD3"), 
                labelString: i == 0 ? "全部等级" : `${i}级`, 
                color: i, 
                select: i == 0 ? true : false,
            })
        }
        
        this._curClickType = 0;
        this._onListTypeTouched(this._colorFilter)
        this.refreshBtns(0);
        this._curClickType = 1;
        this._onListTypeTouched(this._typeFilter)
        this.refreshBtns(0);

        this._bx_img_xiangxia1.source = "fishing/ui/fuwen_btn_lvse1.png";
        this._bx_img_xiangxia2.source = "fishing/ui/fuwen_btn_lvse1.png";
        
        this._list_fish_node.active = false
    }

    public updateView(arg?): void {
        super.updateView(arg);
        this.resetInfo()
        this.initRunData()
        this.getPreInfo()
    }

    resetInfo() {
        this._curColorIndex = 0
        this._curLevelIndex = 0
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
            type: EEntityType_Common_Enum.EEntityTypeRune,
            runeUuids: list,
            soulJadeUuids: null,
            petUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposePreviewRequest(data, [])
    }

    getRuneListInfoByFilter(): List<UuidCostInfo_GameDef_S2C> {
        let list = new List<UuidCostInfo_GameDef_S2C>()
        RuneModule.Ins.runeList.forEach((value) => {
            if (value.heroUuid) return
            let config = RuneLO.get(value.code)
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

    //等级筛选
    filterLevelFunc(level: number) {
        if (level > 3) return false
        if (this._curLevelIndex == 0) return true
        return level == this._curLevelIndex 
    }

    //种类筛选
    filterColorFunc(config: RuneLO) {
        if (this._curColorIndex == 0) return true
        return this._curColorIndex == config.type
    }

    private _onClickUseBtn(): void {
        let list = this.getRuneListInfoByFilter()
        if (list.length <= 0) {
            PopMgr.Ins.show(i18n('无可分解护身符'))
            return
        }
        let data: Decompose_Decompose_C2S = {
            type: EEntityType_Common_Enum.EEntityTypeRune,
            runeUuids: list,
            petUuids: null,
            soulJadeUuids: null,
            itemList: null,
            equipUuids: null,
            heroUuids: null,
        }
        DecomposeProxy.Ins.DecomposeRequest(data, [])
    }
}