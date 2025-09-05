import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { RuneLO } from "../../config/RuneLO";
import { RuneUnlockLO } from "../../config/RuneUnlockLO";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { EColorType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { RuneModule } from "./RuneModule";
import { RuneShowItemCompData } from "./RuneShowItemComp";
import { RuneModuleEventType } from "./types/RuneModuleEventType";



// export enum RuneColor_Rune_Enum
// {
// 	Zero = 0,		//占位
// 	Red = 1,		//红色
// 	Green = 2,		//绿
// 	Blue = 3,		//蓝
// }


export interface RuneSelectViewData {
    runeData: Rune_GameDef_S2C,
    pos: number,
    heroUUid: string
}

@RefClass
export class RuneSelectView extends BasePanel {
    protected _screeningTabbar: TabBarComponent;
    protected _screeningTabbar_Node: cc.Node;
    protected _runeScrollView: ScrollerListComponent<any>;
    // protected _levelChooseNode: cc.Node;
    // protected _screenNode: GameButton;
    protected _colosNode: cc.Node;
    protected _img_back: GameButton;
    protected _selectBtn: GameButton;
    protected _curLevel: cc.Label;
    //protected _levelBg: cc.Node;
    /**当前护身符的类型，根据点击进来的pos确定 */
    protected _curIndex: number = 0
    protected _showLevelNum: cc.Label;
    protected _curLevelIndex: number = -1000

    protected _curRune: Rune_GameDef_S2C = null
    protected _curPos: number = null
    protected _curHeroUuid: string = null
    protected init(root: cc.Node): void {
        super.init(root)
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.itemComponentName = 'RuneShowItemComp'

        // this._screenNode = this.ResBase.getComponent("screenNode", GameButton);
        this._screeningTabbar = this.ResBase.getComponent("screeningTabbarNode", TabBarComponent);
        this._screeningTabbar_Node = this.ResBase.getNode("screeningTabbarNode");
        // this._levelChooseNode = this.ResBase.getNode("levelChooseNode");
        this._curLevel = this.ResBase.getComponent("curLevel", cc.Label);
        //this._levelBg = this.ResBase.getNode("levelBg");
        this._colosNode = this.ResBase.getNode("colosNode");
        this._img_back = this.ResBase.getComponent("img_back", GameButton);
        this._selectBtn = this.ResBase.getComponent("selectBtn", GameButton);
    }

    constructor() {
        super()
        this.skinName = 'rune/prefabs/runeSelectView'
    }

    initRunData(args: RuneSelectViewData) {
        this._curIndex = this.getCurIndexByPos(args.pos)
        this._curRune = args.runeData
        this._curPos = args.pos
        this._curHeroUuid = args.heroUUid
        //this._levelChooseNode.active = true
        //this._showLevelNum.string = 'All'
        //this._showLevelNum.fontSize = 20

        this.initScreeningNode()

        this.updateRuneList()
    }

    getCurIndexByPos(pos: number) {
        let a = RuneUnlockLO.get(pos);
        return a.type
        //1-9 蓝色  10-18红色   最后绿色
        //红绿蓝  123
        if (pos < 10) {
            return 3
        }
        else if (pos < 19) {
            return 1
        }

        return 2
    }


    updateRuneList() {
        let dataList = []
        let runeList = RuneModule.Ins.runeList;
        let oneList = []
        let have = false
        if (this._curRune) {
            have = true
            let runeConfig = RuneLO.get(this._curRune.code)
            let data: RuneShowItemCompData = {
                runeData: this._curRune,
                runeConfig: runeConfig,
                level: runeConfig.level,
                type: runeConfig.type,
                heroUUid: this._curHeroUuid,
                pos: this._curPos,
                have: have
            }
            oneList.push(data)
        }

        //筛选条件
        runeList.forEach((value) => {

            if (!value.heroUuid) {
                let runeData = value;
                let runeConfig = RuneLO.get(value.code)
                if (this.filterLevelFunc(runeConfig) && this.filterTypeFunc(runeConfig)) {
                    let needData: RuneShowItemCompData = {
                        runeData: runeData,
                        runeConfig: runeConfig,
                        level: runeConfig.level,
                        type: runeConfig.type,
                        heroUUid: this._curHeroUuid,
                        pos: this._curPos,
                        have: have
                    }
                    dataList.push(needData)
                }

            }
        })
        //等级----品质
        dataList.sort((a: RuneShowItemCompData, b: RuneShowItemCompData) => {
            if (a.level != b.level) {
                return b.level - a.level
            }
            return b.type - a.type

        })

        dataList = oneList.concat(dataList)

        this._runeScrollView.dataProvider = dataList
    }


    resetData() {

        this._curLevelIndex = -1000
        //this._levelChooseNode.active = false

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
    //配置
    filterTypeFunc(config: RuneLO) {
        return this._curIndex == config.type
    }


    //等级筛选
    public initScreeningNode() {
        let dataList = []

        let Color = RuneModule.Ins.runeColorArray

        let cloneList = [].concat(Color)

        cloneList.push("All")
        let icon = ""
        //1-9 蓝色  10-18红色   最后绿色
        if (this._curPos < 10){
            icon = "rune/ui/fw2_dengji_bar1"
        }else if (this._curPos < 19){
            icon = "rune/ui/fw2_dengji_bar1"
        }else{
            icon = "rune/ui/fw2_dengji_bar1"
        }
        this._curLevelIndex = cloneList.length - 1
        cloneList.forEach((value, index) => {
            let data: ITabBarItemData = {
                icon: icon,
                // iconSelect: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: index == this._curLevelIndex,
                text: String(value),
                index: index,
                textSize: value == 'All' ? 26 : 33,
                isAll: index == 6,
            }
            dataList.push(data)
        })

        //this._levelBg.width = 20 + 50 * cloneList.length
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);

        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this)

        this._curLevel.node.parent.getChildByName("allSp").active = true

    }

    //等级点击
    updateTapLevel(index) {
        if (index == this._curLevelIndex) return
        this._curLevelIndex = index;
        console.log("当前选择的等级", this._curLevelIndex+1)
        let str = this._curLevelIndex+1 == 7? "All" : String(this._curLevelIndex + 1)
        this._curLevel.string = str
        this._screeningTabbar_Node.active = false
        // this._showLevelNum.string = data.text
        //this._showLevelNum.fontSize = data.text == 'All' ? 20 : 26
        this._curLevelIndex+1 == 7? this._curLevel.node.parent.getChildByName("allSp").active = true : this._curLevel.node.parent.getChildByName("allSp").active = false

        this.updateRuneList()
    }





    addEvents() {
        // this._screenNode.addListener(BtnEventType.OnTouchTap, this.openScreeningView, this)
        RuneModule.Ins.addListener(RuneModuleEventType.RunePutAndDown, this.close, this)
        RuneModule.Ins.addListener(RuneModuleEventType.RunePutDownEvent, this.close, this)

        this._img_back.addListener(BtnEventType.OnTouchTap, this.close, this)
        this._selectBtn.addListener(BtnEventType.OnTouchTap, this.onSelectBtn, this)
        // this._colosNode.on(cc.Node.EventType.TOUCH_END, this.openScreeningView, this)

    }

    removeEvents() {
        // this._screenNode.removeListener(BtnEventType.OnTouchTap, this.openScreeningView, this)
        RuneModule.Ins.removeListener(RuneModuleEventType.RunePutAndDown, this.close, this)
        RuneModule.Ins.removeListener(RuneModuleEventType.RunePutDownEvent, this.close, this)

        this._img_back.removeListener(BtnEventType.OnTouchTap, this.close, this)
        this._selectBtn.removeListener(BtnEventType.OnTouchTap, this.onSelectBtn, this)
        // this._colosNode.off(cc.Node.EventType.TOUCH_END, this.openScreeningView, this)
        this.resetData()
    }

    // openScreeningView() {

    //     this._levelChooseNode.active = !this._levelChooseNode.active
    // }
    public onSelectBtn() {
        let isShow = this._screeningTabbar_Node.active
        this._screeningTabbar_Node.active = !isShow
    }

}