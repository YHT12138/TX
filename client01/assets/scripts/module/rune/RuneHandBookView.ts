
import { RuneLO } from "../../config/RuneLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { GameButton } from "../../extension/game/GameButton";
import { RuneModule } from "./RuneModule";
import { RuneSuitLO } from "../../config/RuneSuitLO";
import { RuneHandBookItemComp, RuneHandBookItemCompData } from "./RuneHandBookItemComp";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";




@RefClass
export class RuneHandBookView extends BasePanel {
    private _curIndex_entrance: number = 1
    //private _screenNode: GameButton;
    //private _showLevelNum: cc.Label;
    //private _levelChooseNode: cc.Node;
    private _screeningTabbar: TabBarComponent;
    private _curLevelIndex: number = 4
    private _curColorIndex: number = 0
    //private _levelBg: cc.Node;
    //private _colosNode: cc.Node;
    private _img_back: GameButton;
    private _selectBtn: GameButton;
    private _curLevel: cc.Label;
    private _screeningTabbar_Node: cc.Node;

    private _bottomTabbar1: TabBarComponent;
    private _runeScrollView: ScrollerListComponent<RuneHandBookItemComp>;
    private _filter_Color: TabBarComponent;
    protected init(root: cc.Node): void {
        super.init(root)
        //this._screenNode = this.ResBase.getComponent("screenNode", GameButton);
        //this._showLevelNum = this.ResBase.getComponent("showLevelNum", cc.Label);
        //this._levelChooseNode = this.ResBase.getNode("levelChooseNode");
        this._screeningTabbar = this.ResBase.getComponent("screeningTabbarNode", TabBarComponent);
        this._screeningTabbar_Node = this.ResBase.getNode("screeningTabbarNode");
        //this._levelBg = this.ResBase.getNode("levelBg");
        this._bottomTabbar1 = this.ResBase.getComponent("bottomTabbar1", TabBarComponent);
        this._filter_Color = this.ResBase.getComponent("filter_Color", TabBarComponent);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.itemComponentName = 'RuneHandBookItemComp'
        //this._colosNode = this.ResBase.getNode("colosNode");
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._curLevel = this.ResBase.getComponent("curLevel", cc.Label);   
        this._selectBtn = this.ResBase.getComponent("selectBtn", GameButton);

    }

    constructor() {
        super()
        this.skinName = 'rune/prefabs/runeHandBookView'
    }


    initRunData() {
        this._curIndex_entrance = 1
        this.resetInfo()
        // this.initTabBarNode1()
        this.initTabBarNode2_Level()
        this.initTabBarColor()
        this.updateRuneList()

    }

    updateRuneList() {
        let dataList = []
        if (this._curIndex_entrance == 0) {
            //技能
            let store = RuneSuitLO.store;
            store.forEach((value) => {
                let level = value.level
                let data: RuneHandBookItemCompData = {
                    itemType: this._curIndex_entrance,
                    skillData: value,
                    runeData: null
                }
                if (this.filterLevelFunc(level)) {
                    dataList.push(data)
                }

            })

            dataList.sort((a: RuneHandBookItemCompData, b: RuneHandBookItemCompData) => {
                let levela = a.skillData.level
                let levelb = b.skillData.level;
                return levelb - levela
            })
        }
        else {
            let store = RuneLO.store;
            store.foreach((key, value) => {
                let level = value.level
                let data: RuneHandBookItemCompData = {
                    itemType: this._curIndex_entrance,
                    skillData: null,
                    runeData: value
                }
                if (this.filterLevelFunc(level) && this.filterColorFunc(value)) {
                    dataList.push(data)
                }
            })

            dataList.sort((a: RuneHandBookItemCompData, b: RuneHandBookItemCompData) => {
                let levela = a.runeData.level
                let levelb = b.runeData.level;
                if (levela != levelb) {
                    return levelb - levela
                }
                let typea = a.runeData.type
                let typeb = b.runeData.type
                return typea - typeb
            })

        }

        this._runeScrollView.dataProvider = dataList

    }

    //-------------------------------------入口------------------------------------//

    //护身符图鉴和护身符技能图鉴
    initTabBarNode1() {
        let nameArr = [i18n('技能'), i18n('护身符')]
        let dataList = []
        nameArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: 'guild/ui/guildSkill/kjzx_img_yeqian2',
                iconSelect: 'guild/ui/guildSkill/kjzx_img_yeqian1',
                isSelected: index == this._curIndex_entrance,
                text: value
            }
            dataList.push(data)

        })

        this._bottomTabbar1.currentIndex = this._curIndex_entrance
        this._bottomTabbar1.setData(dataList)
        this._bottomTabbar1.onItemSelectCallback = this.updateTab.bind(this)

    }

    updateTab(index: number, data: ITabBarItemData) {
        if (index == this._curIndex_entrance) { return }
        this._curIndex_entrance = index
        this.initTabBarNode2_Level();
        this.initTabBarColor()
        this.updateRuneList();
    }


    resetInfo() {
        this._curIndex_entrance = 1;
        this._curLevelIndex = 4
        this._curColorIndex = 0
        //this._levelChooseNode.active = false

    }



    //-------------------------------------等级------------------------------------//

    //等级筛选
    initTabBarNode2_Level() {
        let levelArr = []
        if (this._curIndex_entrance == 0) {
            //技能  技能有几个等级呢
            RuneSuitLO.store.forEach((value, index) => {
                if (!levelArr.includes(value.level)) {
                    levelArr.push(value.level)
                }
            })
        }
        else if (this._curIndex_entrance == 1) {
            //护身符有几个等级呢
            let a = RuneModule.Ins.runeColorArray;
            levelArr = levelArr.concat(a);
        }
        levelArr.sort((a, b) => {
            return a - b
        })
        if (this._curIndex_entrance == 1) {
            levelArr.push("All")
        }
        this._curLevelIndex = levelArr.length - 1;
        let dataList = []
        levelArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: 'rune/ui/fw2_dengji_bar1',
                // iconSelect: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: index == this._curLevelIndex,
                text: String(value),
                textSize: value == 'All' ? 26 : 33,
                isAll: index == 6,
            }
            dataList.push(data)
        })

        let data = dataList[this._curLevelIndex];
        //this._showLevelNum.string = data.text
        //this._showLevelNum.fontSize = data.text == 'All' ? 20 : 26
        //this._levelBg.width = 20 + 50 * dataList.length
        //this._levelBg.getComponent(cc.Widget)?.updateAlignment();
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);
        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this)
        this._screeningTabbar.node.getComponent(cc.Widget)?.updateAlignment()

        this._curLevel.node.parent.getChildByName("allSp").active = true
    }

    //等级点击
    updateTapLevel(index: number, data: ITabBarItemData) {
        if (index == this._curLevelIndex) return
        this._curLevelIndex = index;

        let str = this._curLevelIndex+1 == 7? "All" : String(this._curLevelIndex + 1)
        this._curLevel.string = str
        this._screeningTabbar_Node.active = false
        this._curLevelIndex+1 == 7? this._curLevel.node.parent.getChildByName("allSp").active = true : this._curLevel.node.parent.getChildByName("allSp").active = false
        // this._showLevelNum.string = data.text
        //this._showLevelNum.string = data.text
        //this._showLevelNum.fontSize = data.text == 'All' ? 20 : 26

        this.updateRuneList()
    }
    //等级
    filterLevelFunc(level: number) {
        // if (this._curLevelIndex == 0) {
        //     return true
        // }
        if (this._curLevelIndex < 0 || this._curLevelIndex >= this._screeningTabbar.data.length - 1) {
            return true
        }

        let a = this._curLevelIndex + 1;
        return level == a
    }

    // openScreeningView() {
    //     this._levelChooseNode.active = !this._levelChooseNode.active
    // }






    //-------------------------------------品质------------------------------------//

    //品质筛选
    initTabBarColor() {

        if (this._curIndex_entrance == 0) {
            this._filter_Color.node.active = false
            return
        }
        else {
            this._filter_Color.node.active = true
        }


        this._curColorIndex = 0
        let typeArr = RuneModule.Ins.getAllRuneType();

        //这个代表全部
        typeArr.insert(0, 100000)
        let typeIcon = {
            0: 'rune/ui/fuwen_btn_all2',
            1: 'rune/ui/fuwen_btn_hong2',
            2: 'rune/ui/fuwen_btn_lv2',
            3: 'rune/ui/fuwen_btn_lan2'
        }


        let dataList = []
        typeArr.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: typeIcon[index],
                isSelected: index == this._curColorIndex,
                foreground: "rune/ui/fuwen_img_xzk2"
            }
            dataList.push(data)
        })

        this._filter_Color.currentIndex = this._curColorIndex
        this._filter_Color.setData(dataList)
        this._filter_Color.onItemSelectCallback = this.updateTapColor.bind(this)


    }

    updateTapColor(index: number, data: ITabBarItemData) {
        if (index == this._curColorIndex) return
        this._curColorIndex = index;
        // let reallyColor = index + 1
        this._screeningTabbar_Node.active = false
        this.updateRuneList()
    }



    filterColorFunc(config: RuneLO) {
        if (this._curIndex_entrance == 0 || this._curColorIndex == 0) {
            return true
        }

        return this._curColorIndex == config.type


    }


    //-------------------------------------品质------------------------------------//




    addEvents() {
        //this._screenNode.addListener(BtnEventType.OnTouchTap, this.openScreeningView, this)
        //this._colosNode.on(cc.Node.EventType.TOUCH_END, this.openScreeningView, this)
        this._img_back.addListener(BtnEventType.OnTouchTap,this.close,this)
        this._selectBtn.addListener(BtnEventType.OnTouchTap, this.onSelectBtn, this)

    }
    removeEvents() {
        //this._screenNode.removeListener(BtnEventType.OnTouchTap, this.openScreeningView, this)
        //this._colosNode.off(cc.Node.EventType.TOUCH_END, this.openScreeningView, this)
        this._img_back.removeListener(BtnEventType.OnTouchTap,this.close,this)
        this._selectBtn.removeListener(BtnEventType.OnTouchTap, this.onSelectBtn, this)

        this.resetInfo()
    }

    public onSelectBtn() {
        let isShow = this._screeningTabbar_Node.active
        this._screeningTabbar_Node.active = !isShow
    }

}