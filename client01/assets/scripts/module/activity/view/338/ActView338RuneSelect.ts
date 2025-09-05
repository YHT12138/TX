import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { TabBarComponent, ITabBarItemData } from "../../../../component/ui/tabbar/TabBarComponent";
import { ItemLO } from "../../../../config/ItemLO";
import { RuneLO } from "../../../../config/RuneLO";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { EPropType_Prop_Enum } from "../../../../proxy/proto/PropProto";
import { BagModule } from "../../../bag/BagModule";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { RuneModule } from "../../../rune/RuneModule";
import { RuneSelectViewData, RuneSelectView } from "../../../rune/RuneSelectView";
import { RuneModuleEventType } from "../../../rune/types/RuneModuleEventType";
import { ActivityModule } from "../../ActivityModule";
import { ActView338RuneShowItemCompData } from "./ActView338RuneShowItemComp";


export enum RuneSelect_Type {
    Put_On = 0, // 放入
    Select, // 选择
}
export enum RuneSelect_Item_Type {
    Rune = 0, // 护身符
    Drawing, // 图纸
}

export interface ActView338RuneSelectData extends RuneSelectViewData {
    itemType: RuneSelect_Item_Type,
    runeSelectType: RuneSelect_Type
}

@RefClass
export class ActView338RuneSelect extends RuneSelectView {
    private _fightName: cc.Label;

    /** 新增颜色筛选TabBarComponent（仅在活动338中使用） */
    private _filter_color: TabBarComponent;

    /** 当前颜色筛选索引 */
    private _curColorIndex: number = 0;

    /** 打开护身符选择页面类型 */
    private _viewType: RuneSelect_Type = RuneSelect_Type.Put_On;
    private _itemType: RuneSelect_Item_Type = RuneSelect_Item_Type.Rune;

    private _runeBtn: CommonButtonComponent;
    private _drawBtn: CommonButtonComponent;

    private _emptytips: GameLabel;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/338/ActView338RuneSelect';
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._fightName = this.ResBase.getComponent("fightName", cc.Label);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.itemComponentName = "ActView338RuneShowItemComp"
        this._filter_color = this.ResBase.getComponent("filter_color", TabBarComponent);
        this._runeBtn = this.ResBase.getComponent("runeBtn", CommonButtonComponent);
        this._drawBtn = this.ResBase.getComponent("drawBtn", CommonButtonComponent);
        this._emptytips = this.ResBase.getComponent("tips", GameLabel);
    }

    initRunData(args: ActView338RuneSelectData) {


        this._curIndex = args.pos && this.getCurIndexByPos(args.pos);
        this._curRune = args.runeData;
        this._curPos = args.pos;
        this._curHeroUuid = args.heroUUid;
        this._levelChooseNode.active = false;
        this._showLevelNum.string = 'All';
        this._showLevelNum.fontSize = 20;
        this._viewType = args.runeSelectType;
        this._itemType = args.itemType;

        if (this._viewType == RuneSelect_Type.Select) {
            this._screenNode.node.active = false
            if (this._itemType == RuneSelect_Item_Type.Rune) {
                this._fightName.string = i18n('选择护身符');
            } else
                this._fightName.string = i18n('选择图纸');

            this._runeBtn.node.active = false;
            this._drawBtn.node.active = false;
        } else {
            this._screenNode.node.active = true
            if (this._itemType == RuneSelect_Item_Type.Rune)
                this._fightName.string = i18n('放入护身符');
            else
                this._fightName.string = i18n('放入图纸');

            this._runeBtn.node.active = true;
            this._drawBtn.node.active = true;
        }

        this.initScreeningNode();

        /** 新增颜色筛选护身符 */
        this.initTabBarColor();

        if (this._itemType == RuneSelect_Item_Type.Rune)
            this.updateRuneList();
        else
            this.updateItemList();

        this._updateBtn()
    }

    //等级筛选
    public initScreeningNode() {
        let dataList = []

        let Color = RuneModule.Ins.runeColorArray



        let cloneList = [].concat(Color)

        cloneList.splice(cloneList.length);

        cloneList.push("All")

        this._curLevelIndex = cloneList.length - 1
        cloneList.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: 'rune/ui/fuwen_icon_lbxk2',
                // iconSelect: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: index == this._curLevelIndex,
                text: String(value),
                index: index,
                textSize: value == 'All' ? 26 : 33
            }
            dataList.push(data)
        })

        this._levelBg.width = 20 + 50 * cloneList.length
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);

        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this)

    }

    //等级
    public filterLevelFunc(config: RuneLO) {

        if (this._curLevelIndex < 0 || this._curLevelIndex >= this._screeningTabbar.data.length - 1) {
            return true
        }
        let runeLevel = config.level;
        let a = this._curLevelIndex + 1;
        return runeLevel == a
    }

    private _updateBtn() {
        if (this._itemType == RuneSelect_Item_Type.Rune) {
            this._runeBtn.icon.source = "activity/ui/338/ui/kjzx_img_yeqian1.png"
            this._drawBtn.icon.source = "activity/ui/338/ui/kjzx_img_yeqian2.png"
        } else {
            this._runeBtn.icon.source = "activity/ui/338/ui/kjzx_img_yeqian2.png"
            this._drawBtn.icon.source = "activity/ui/338/ui/kjzx_img_yeqian1.png"
        }
    }

    updateRuneList() {
        let dataList = [];
        let runeList = RuneModule.Ins.runeList;
        let oneList = [];
        let have = false;
        if (this._curRune) {
            have = true;
            let runeConfig = RuneLO.get(this._curRune.code);
            let data: ActView338RuneShowItemCompData = {
                runeData: this._curRune,
                runeConfig: runeConfig,
                level: runeConfig.level,
                type: runeConfig.type,
                heroUUid: this._curHeroUuid,
                pos: this._curPos,
                have: have,
                weared: 0,
                runeSelectType: this._viewType,
                isSelected: false
            }
            oneList.push(data);
        }

        let originRuneConfig: RuneLO = undefined;
        if (ActivityModule.Ins.actOriginRuneUuid) {
            let originRuneInfo = RuneModule.Ins.getRuneByUuid(ActivityModule.Ins.actOriginRuneUuid);
            originRuneConfig = RuneLO.get(originRuneInfo.code);
        }

        // 筛选条件
        if (this._viewType == RuneSelect_Type.Put_On) {
            runeList.forEach(value => {
                let runeData = value;
                let runeConfig = RuneLO.get(value.code);
                if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig)) {
                    let needData: ActView338RuneShowItemCompData = {
                        runeData: runeData,
                        runeConfig: runeConfig,
                        level: runeConfig.level,
                        type: runeConfig.type,
                        heroUUid: this._curHeroUuid,
                        pos: this._curPos,
                        have: have,
                        weared: !value.heroUuid ? 1 : 0,
                        runeSelectType: this._viewType,
                        isSelected: runeConfig.code == originRuneConfig?.code
                    }
                    dataList.push(needData);
                }
            })
        } else {
            let store = RuneLO.store;

            this._curLevelIndex = originRuneConfig && originRuneConfig.level - 1;
            store.foreach((key, value) => {
                let runeConfig = RuneLO.get(value.code);
                if (runeConfig.level < 6 && originRuneConfig.special == 0) {
                    if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig) && runeConfig.code != originRuneConfig?.code && runeConfig.special == 0) {
                        let needData: ActView338RuneShowItemCompData = {
                            runeData: null,
                            runeConfig: runeConfig,
                            level: runeConfig.level,
                            type: runeConfig.type,
                            heroUUid: this._curHeroUuid,
                            pos: this._curPos,
                            have: have,
                            weared: 0,
                            runeSelectType: this._viewType,
                            isSelected: false
                        }
                        dataList.push(needData);
                    }
                } else if (runeConfig.level < 6 && originRuneConfig.special == 1) {
                    if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig) && runeConfig.code != originRuneConfig?.code && runeConfig.special == 1) {
                        let needData: ActView338RuneShowItemCompData = {
                            runeData: null,
                            runeConfig: runeConfig,
                            level: runeConfig.level,
                            type: runeConfig.type,
                            heroUUid: this._curHeroUuid,
                            pos: this._curPos,
                            have: have,
                            weared: 0,
                            runeSelectType: this._viewType,
                            isSelected: false
                        }
                        dataList.push(needData);
                    }
                }
                else if (runeConfig.level == 6 && originRuneConfig.special == 1) {
                    if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig) && runeConfig.code != originRuneConfig?.code && runeConfig.special == 1) {
                        let needData: ActView338RuneShowItemCompData = {
                            runeData: null,
                            runeConfig: runeConfig,
                            level: runeConfig.level,
                            type: runeConfig.type,
                            heroUUid: this._curHeroUuid,
                            pos: this._curPos,
                            have: have,
                            weared: 0,
                            runeSelectType: this._viewType,
                            isSelected: false
                        }
                        dataList.push(needData);
                    }
                }
                else {
                    if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig) && runeConfig.code != originRuneConfig?.code && runeConfig.special == 0) {
                        let needData: ActView338RuneShowItemCompData = {
                            runeData: null,
                            runeConfig: runeConfig,
                            level: runeConfig.level,
                            type: runeConfig.type,
                            heroUUid: this._curHeroUuid,
                            pos: this._curPos,
                            have: have,
                            weared: 0,
                            runeSelectType: this._viewType,
                            isSelected: false
                        }
                        dataList.push(needData);
                    }
                }

            })
        }

        dataList.sort((a: ActView338RuneShowItemCompData, b: ActView338RuneShowItemCompData) => {
            if (a.level != b.level) {
                return b.level - a.level;
            } else {
                return b.type - a.type
            }
        })

        if (this._viewType == RuneSelect_Type.Put_On) {
            dataList.sort((a, b) => {
                return b.weared - a.weared;
            })
        }

        dataList = oneList.concat(dataList);

        this._runeScrollView.dataProvider = dataList;
    }

    updateItemList() {
        let dataList = [];

        if (this._viewType == RuneSelect_Type.Put_On) {
            let allItem = BagModule.Ins.allItems
            allItem.forEach((e) => {
                if (e.config.type == EPropType_Prop_Enum.EPropTypeDrawing) {
                    let effect = JSON.parse(e.config.effect)
                    let runeConfig = RuneLO.get(effect[0])
                    if (this.filterTypeFunc(runeConfig))
                        dataList.push({
                            runeSelectType: this._viewType,
                            drawingConfig: {
                                code: e.code,
                                num: e.num
                            }
                        })
                }
            })
        } else {
            let config = ItemLO.store
            config.foreach((code, e) => {
                if (e.type == EPropType_Prop_Enum.EPropTypeDrawing) {
                    let effect = JSON.parse(e.effect)
                    let runeConfig = RuneLO.get(effect[0])
                    if (this.filterTypeFunc(runeConfig))
                        dataList.push({
                            runeSelectType: this._viewType,
                            drawingConfig: {
                                code: e.id,
                            }
                        })
                }
            })
        }

        this._runeScrollView.dataProvider = dataList;
    }

    filterTypeFunc(config: RuneLO) {
        if (this._curIndex == 0) {
            return true;
        } else {
            return this._curIndex == config.type;
        }
    }

    addEvents() {
        this._screenNode.addListener(BtnEventType.OnTouchTap, this.openScreeningView, this);
        RuneModule.Ins.addListener(RuneModuleEventType.CloseView, this.close, this);
        this._img_back.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._colosNode.on(cc.Node.EventType.TOUCH_END, this.openScreeningView, this);
        this._runeBtn.addListener(BtnEventType.OnTouchEnd, this.BtnRuneHandler, this);
        this._drawBtn.addListener(BtnEventType.OnTouchEnd, this.BtndrawHandler, this);
    }

    removeEvents() {
        this._screenNode.removeListener(BtnEventType.OnTouchTap, this.openScreeningView, this);
        RuneModule.Ins.removeListener(RuneModuleEventType.CloseView, this.close, this);
        this._img_back.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._colosNode.off(cc.Node.EventType.TOUCH_END, this.openScreeningView, this);
        this._runeBtn.removeListener(BtnEventType.OnTouchEnd, this.BtnRuneHandler, this);
        this._drawBtn.removeListener(BtnEventType.OnTouchEnd, this.BtndrawHandler, this);
        this.resetData();
    }

    private BtnRuneHandler(): void {
        this._emptytips.string = "暂无护身符"
        if (this._viewType == RuneSelect_Type.Select) {
            this._screenNode.node.active = false
            this._fightName.string = i18n('选择护身符');
        } else {
            this._screenNode.node.active = true
            this._fightName.string = i18n('放入护身符')
        }
        this._screenNode.node.active = true;

        this._itemType = RuneSelect_Item_Type.Rune;
        this.updateRuneList()
        this._updateBtn()
    }

    private BtndrawHandler(): void {
        
        this._emptytips.string = "暂无图纸"
        if (this._viewType == RuneSelect_Type.Select) {
            this._fightName.string = i18n('选择图纸');
        } else {
            this._fightName.string = i18n('放入图纸')
        }
        this._screenNode.node.active = false;

        this._itemType = RuneSelect_Item_Type.Drawing;
        this.updateItemList()
        this._updateBtn()
    }

    initTabBarColor() {
        this._filter_color.node.active = true
        this._curIndex = this._curColorIndex = 0;
        let typeArr = RuneModule.Ins.getAllRuneType();
        typeArr.insert(0, 100000);
        let typeIcon = {
            0: 'rune/ui/fuwen_btn_all',
            1: 'rune/ui/fuwen_btn_hong',
            2: 'rune/ui/fuwen_btn_lv',
            3: 'rune/ui/fuwen_btn_lan'
        };

        let dataList = [];
        typeArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: typeIcon[index],
                isSelected: index == this._curColorIndex,
            };
            dataList.push(data);
        })

        this._filter_color.currentIndex = this._curColorIndex;
        this._filter_color.setData(dataList);
        this._filter_color.onItemSelectCallback = this.updateTapColor.bind(this);
    }

    updateTapColor(index: number, data: ITabBarItemData) {
        if (index == this._curColorIndex) return
        this._curIndex = this._curColorIndex = index;
        if (this._itemType == RuneSelect_Item_Type.Rune) {
            this.updateRuneList();
        } else {
            this.updateItemList();
        }
    }
}