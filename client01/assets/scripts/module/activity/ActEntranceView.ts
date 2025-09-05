import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { ViewStackComponent } from "../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { ColorUtils } from "../../extension/utils/ColorUtils";
import { View } from "../../extension/view/compoment/View";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { BagModule } from "../bag/BagModule";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IResourseBarData, ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { RESOURCE_BAR_WAY_CONFIG } from "../common/component/ResourceBarConfig";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { RechargeModule } from "../recharge/RechargeMoudle";
import { ActivityConfig } from "./ActivityConfig";
import { ActivityEntranceTabBarConfig, ActivityEntranceTabBarConfigType } from "./ActivityEntranceTabBarConfig";
import { ActivityModule } from "./ActivityModule";
import { ActivityConfigInterface } from "./base/ActivityConfigInterface";
import { ActEntrance_RedPointComp } from "./component/ActEntrance_RedPointComp";
import { Act356ConfigType } from "./types/ActivityClientEnum";
import { ActivityModuleEventType } from "./types/ActivityModuleEventType";


/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-09-16 11:34:07
 * @LastEditors: yf
 * @LastEditTime: 2021-09-24 14:26:28
 */

export enum ActEntranceBgColor {
    DeepBrown,
    LightBrown,
    Purple,
}


@RefClass
export class ActEntranceView extends BaseView {

    private _img_bg2: GameSprite;
    private _list_topItems: ScrollerListComponent<any>;
    private _gp_content: ViewStackComponent;
    private _btn_close: CommonButtonComponent;
    private _resourceBar: ResourceBarComponent;

    private _gp_top: cc.Node;
    private _blockNode: cc.Node;

    private _tabBar_actview: TabBarComponent;

    private _top_sp: GameSprite;
    private _bottom_sp: GameSprite;

    private _block_List: cc.Node;


    private _redPoint_scroll: ActEntrance_RedPointComp;
    private curActCode = 0
    private curEntrance = 0
    private dataProvider = []



    private _tabDirty = true



    /**tabbar的配置信息 */
    private _tabBarConfigh: ActivityEntranceTabBarConfigType = undefined
    /**tabbar的index */
    private _curTabBarIndex = undefined

    /**底座 */
    private _itemBaseIcon: string = undefined
    /**界面使用code */
    private _needUseCode = []
    public constructor() {
        super()
        this.skinName = `activity/prefabs/ActEntranceView`
        this.isOpaque = true
    }

    init(root: cc.Node) {
        super.init(root)

        this._img_bg2 = this.ResBase.getComponent("img_bg2", GameSprite);
        this._list_topItems = this.ResBase.getComponent("list_topItems", ScrollerListComponent);
        this._gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);

        this._resourceBar = this.ResBase.getComponent<ResourceBarComponent>("resourceBar", ResourceBarComponent);
        this._redPoint_scroll = this.ResBase.getComponent("redPoint_scroll", ActEntrance_RedPointComp);
        this._blockNode = this.ResBase.getNode("blockNode");
        this._blockNode.active = false
        this._gp_top = this.ResBase.getNode("gp_top");

        this.setBgColor(ActEntranceBgColor.LightBrown)
        this._tabBar_actview = this.ResBase.getComponent("tabBar_actview", TabBarComponent);
        this._top_sp = this.ResBase.getComponent("top_sp", GameSprite);
        this._bottom_sp = this.ResBase.getComponent("bottom_sp", GameSprite);
        this._block_List = this.ResBase.getNode("block_List");

    }


    setBgColor(color: ActEntranceBgColor) {
        switch (color) {
            case ActEntranceBgColor.DeepBrown:
                this.setMaterialProperty(this._img_bg2, "begin_color", ColorUtils.hexToCCColor(0x5b4c52))
                this.setMaterialProperty(this._img_bg2, "mid_color", ColorUtils.hexToCCColor(0x67514C))
                this.setMaterialProperty(this._img_bg2, "end_color", ColorUtils.hexToCCColor(0x6E5249))
                this.setMaterialProperty(this._img_bg2, "mid_pos", 0.5)
                this.setMaterialProperty(this._img_bg2, "repeat_tex_tiling", new cc.Vec4(7, 2, 0, 0))
                break
            case ActEntranceBgColor.LightBrown:
                this.setMaterialProperty(this._img_bg2, "begin_color", ColorUtils.hexToCCColor(0xBC9264))
                this.setMaterialProperty(this._img_bg2, "mid_color", ColorUtils.hexToCCColor(0xF0C183))
                this.setMaterialProperty(this._img_bg2, "end_color", ColorUtils.hexToCCColor(0xB07957))
                this.setMaterialProperty(this._img_bg2, "mid_pos", 0.7)
                this.setMaterialProperty(this._img_bg2, "repeat_tex_tiling", new cc.Vec4(7, 2, 0, 0))
                break
            case ActEntranceBgColor.Purple:
                this.setMaterialProperty(this._img_bg2, "begin_color", ColorUtils.hexToCCColor(0x63587A))
                this.setMaterialProperty(this._img_bg2, "mid_color", ColorUtils.hexToCCColor(0x6A5F84))
                this.setMaterialProperty(this._img_bg2, "end_color", ColorUtils.hexToCCColor(0x4D4362))
                this.setMaterialProperty(this._img_bg2, "mid_pos", 0.7)
                this.setMaterialProperty(this._img_bg2, "repeat_tex_tiling", new cc.Vec4(7, 2, 0, 0))
                break
        }
    }

    setMaterialProperty(img: GameSprite, name: string, value: any) {
        img.getMaterials()[0].setProperty(name, value)
    }


    public initRunData(args?: any): void {
        this._tabDirty = true
        this._blockNode.active = false
        this._block_List.active = false
        // this.updateBottomAndTopSp(args)

    }

    public updateView(params?: any) {
        this._gp_top.active = true;
        this._blockNode.active = false
        this._block_List.active = false

        if (params && params.code) {
            this.curActCode = params.code
        }
        let updateTop = params && params.updateTop
        if (params && params.entrance) {
            this.curEntrance = params.entrance;
            console.log(`打开活动入口${this.curEntrance}`);
            updateTop = true
        }
        if (updateTop) {
            let actList = ActivityModule.Ins.getActivityImgByEntrance(this.curEntrance)
            actList.sort((a, b) => {
                if (a.priority != b.priority) {
                    return a.priority - b.priority
                }
                return a.id - b.id
            })
            let arr = []
            if (!this.curActCode) {
                for (let i = 0; i < actList.length; i++) {
                    let info = actList[i];
                    let notice = NoticeType.ALL_ACTIVITY[info.id]
                    if (NoticeMgr.Ins.isNoticeShow(notice)) {
                        this.curActCode = info.id;
                        let config = ActivityConfig.Ins.getConfig(this.curActCode)
                        if (!config) this.curActCode = null
                        if (this.curActCode) break
                    }
                }
            }
            
            actList.forEach(e => {
                if (!this.curActCode) {
                    this.curActCode = e.id
                    let config = ActivityConfig.Ins.getConfig(this.curActCode)
                    if (!config) {
                        this.curActCode = null
                        return
                    }
                }
                console.log("e.img_icon",e.img_icon)
                arr.push({
                    icon: "ext_ui/activity/entranceIcon/" + JSON.parse(e.img_icon)[0],
                    text: JSON.parse(e.des_title)[0],
                    index: e.id,
                    isSelected: e.id == this.curActCode,
                    backgroundSelected: 'activity/ui/entrance/huodong_img_yqdi2',
                    background: this._itemBaseIcon,
                    vo: e,
                    needFlowEffect: true,
                    notice: NoticeType.ALL_ACTIVITY[e.id]
                })
            })
            this._list_topItems.dataProvider = arr
            this.dataProvider = arr
            this._redPoint_scroll.showLastNum = 5
        }

        let config = ActivityConfig.Ins.getConfig(this.curActCode)


        if (config) {
            this.initTabBarByCurCode()
            let viewParams = params && params.viewParams
            if (!viewParams) viewParams = {}
            viewParams.activityCode = this.curActCode
            this._gp_content.open(config.view, viewParams)
            this._updateCost(config)
            console.log("打开活动界面", this.curActCode)
        } else {
            console.log(`未找到活动${this.curActCode}的配置`)
        }


    }


    // updateBottomAndTopSp(params) {
    //     // if (params && params.entrance && (params.entrance == ACTIVITY_ENTRANCE.NATIONALDAY)) {
    //     //     this._bottom_sp.source = 'activity/ui/entrance/huodong_img_dibu2'
    //     //     this._top_sp.source = 'activity/ui/entrance/huodong_img_dingbu2'
    //     //     this._itemBaseIcon = 'activity/ui/entrance/huodong_img_yqdi3'
    //     // }
    //     // else {
    //     //     this._bottom_sp.source = 'activity/ui/entrance/huodong_img_dibu'
    //     //     this._top_sp.source = 'activity/ui/entrance/huodong_img_dingbu'
    //     //     this._itemBaseIcon = 'activity/ui/entrance/huodong_img_yqdi1'
    //     // }
    // }


    public updateMoney() {

        let lst = [
            [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
            [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeGold, true],
        ];

        if (RechargeModule.Ins.canShowVouchersNumBar()) {
            lst.push([EEntityType_Common_Enum.EEntityTypeItem, RechargeModule.Ins.vouchersCode, true]);
        }

        this._resourceBar.setData({
            data: lst,
            gap: 35
        });
    }


    public isOpen(view: new () => View) {
        return this._gp_content && this._gp_content.isOpen(view) || false
    }


    onItemTap(args: any, index: number, data: any) {
        if (this.curActCode == data.index) return
        let curIndex = 0
        this.dataProvider.forEach((e, index) => {
            if (e.index == this.curActCode)
                curIndex = index
        })
        let curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = false
        }
        this._list_topItems.updateItem(curIndex, curData)
        this.curActCode = data.index

        this.dataProvider.forEach((e, index) => {
            if (e.index == this.curActCode)
                curIndex = index
        })
        curData = this.dataProvider[curIndex]
        if (curData) {
            curData.isSelected = true
        }
        this._list_topItems.updateItem(curIndex, curData)
        this.updateView()
    }

    addEvents() {
        this._list_topItems.addItemTouchEvent(this.onItemTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        ActivityModule.Ins.addListener(ActivityModuleEventType.UPDATE_ENTR_VIEW, this.onNeedToUpdateView, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, this._onChangeColor, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.BLOCkVIEW, this.setBlockActive, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.BLOCkVIEW_LIST, this.setListBlock, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.UPDATE_TOP_RESOURCE_BAR, this._onUpdateTopResourceBar, this)

        this._block_List.on(cc.Node.EventType.TOUCH_END, this.showTips, this)
    }

    showTips() {
        PopMgr.Ins.show(i18n('游戏中'))
    }

    private _onChangeColor(source: ActivityModule, args: any[]) {
        let color = args[0]
        this.setBgColor(color)
    }


    private _updateCost(config: ActivityConfigInterface) {
        if (config.setActentranceTopProp) {
            let a = config.setActentranceTopProp();
            if (a) {
                this._addResBarConfig(a)
                this._resourceBar.setData(a)
            }
            else {
                this.updateMoney()
            }
        }
        else {
            this.updateMoney()
        }
    }


    private _addResBarConfig(data: IResourseBarData) {
        //只注册道具
        if (data.data && data.data.length > 0) {
            data.data.forEach((value) => {
                let type = value[0];
                let code = value[1]
                if (type == EEntityType_Common_Enum.EEntityTypeItem) {
                    if (!RESOURCE_BAR_WAY_CONFIG[type][code]) {
                        RESOURCE_BAR_WAY_CONFIG[type][code] = {
                            addEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                                BagModule.Ins.addItemListen(code, fun, target);
                            },
                            removeEvent: (target: any, fun: (target: any, args: any[]) => void) => {
                                BagModule.Ins.removeItemListen(code, fun, target);
                            }
                        }
                    }
                }
            })
        }
    }

    setListBlock(args, args1) {
        if (!args1) {
            this._block_List.active = false
            return
        }
        this._block_List.active = args1[0]
    }

    setBlockActive(args, args1) {
        if (!args1) {
            this._blockNode.active = false
            return
        }
        this._blockNode.active = args1[0]
    }


    removeEvents() {
        this._list_topItems.removeItemTouchEvent(this.onItemTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.UPDATE_ENTR_VIEW, this.onNeedToUpdateView, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.CHANGE_ENTR_BG_COLOR, this._onChangeColor, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.BLOCkVIEW, this.setBlockActive, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.BLOCkVIEW_LIST, this.setListBlock, this)

        ActivityModule.Ins.removeListener(ActivityModuleEventType.UPDATE_TOP_RESOURCE_BAR, this._onUpdateTopResourceBar, this)

        this._block_List.off(cc.Node.EventType.TOUCH_END, this.showTips, this)


        this.curActCode = 0
        this.curEntrance = 0
        this.dataProvider = []
        this._curTabBarIndex = 0
    }


    onNeedToUpdateView() {
        if (!ActivityModule.Ins.isOpen(this.curActCode)) {
            this.curActCode = 0
        }
        this.updateView({ updateTop: true })
    }

    private _onUpdateTopResourceBar(source: ActivityModule, args: any[]): void {
        if (!args) return;
        let code = args[0];
        if (!code) return;

        let config = ActivityConfig.Ins.getConfig(code);
        if (config) {
            this._updateCost(config);
        }
    }

    goToGold() {
        PopMgr.Ins.show(i18n("未实装"))
    }

    close() {
        super.close()
    }


    /**根据当前code去更新tabbar */
    initTabBarByCurCode() {
        this._tabBarConfigh = ActivityEntranceTabBarConfig[this.curActCode];

        // if (!this._tabBarConfigh) {
        //     this._tabBar_actview.node.active = false
        //     return
        //     let info = ActivityModule.Ins.getInfo(this.curActCode)
        //     if (info) {
        //         let typeCode = info.typeCode
        //         this._tabBarConfigh = ActivityEntranceTabBarConfig[typeCode];
        //     }
        // }
        if (!this._tabBarConfigh) {
            this._tabBar_actview.node.active = false
            return
        }
        this._needUseCode = []
        this._tabBar_actview.node.active = true
        this._curTabBarIndex = 0
        let arrName = this._tabBarConfigh.nameArr
        let colorAttr = this._tabBarConfigh.fontFixedColor
        let arrNotice = this._tabBarConfigh.notice ?? []
        let icon = this._tabBarConfigh.icon
        let iconSelect = this._tabBarConfigh.iconSelect
        let dataList = []
        if (this._tabBarConfigh.anchor) {
            if (this._tabBarConfigh.anchor.x != undefined) {
                this._tabBar_actview.node.anchorX = this._tabBarConfigh.anchor.x
            }
            if (this._tabBarConfigh.anchor.y != undefined) {
                this._tabBar_actview.node.anchorY = this._tabBarConfigh.anchor.y
            }
        }
        if (this._tabBarConfigh.tabBarPos) {
            if (this._tabBarConfigh.tabBarPos.x != undefined) {
                // this._tabBar_actview.node.x = this._tabBarConfigh.tabBarPos.x
            }
            if (this._tabBarConfigh.tabBarPos.y != undefined) {
                // this._tabBar_actview.node.y = this._tabBarConfigh.tabBarPos.y
            }
        }

        if (this._tabBarConfigh.widgetObj) {
            let compWidget = this._tabBar_actview.getComponent(cc.Widget)
            if (compWidget) {
                if (this._tabBarConfigh.widgetObj.top != undefined) {
                    compWidget.top = this._tabBarConfigh.widgetObj.top
                }
                if (this._tabBarConfigh.widgetObj.down != undefined) {
                    compWidget.bottom = this._tabBarConfigh.widgetObj.down
                }
                if (this._tabBarConfigh.widgetObj.left != undefined) {
                    compWidget.left = this._tabBarConfigh.widgetObj.left
                }
                if (this._tabBarConfigh.widgetObj.right != undefined) {
                    compWidget.right = this._tabBarConfigh.widgetObj.right
                }
                compWidget.updateAlignment()
            }
        }



        arrName.forEach((value, index) => {
            let noticeType = arrNotice[index] ?? undefined
            let noticePos = this._tabBarConfigh.noticePos ?? undefined
            let spineInfo = this._tabBarConfigh.spineInfo ?? undefined
            let data: ITabBarItemData = {
                icon: icon[index],
                iconSelect: iconSelect[index],
                text: value,
                index: index,
                isSelected: index == this._curTabBarIndex,
                fontFixedColor: colorAttr[index],
                notice: noticeType,
                noticeParams: noticePos,
                spineInfo: spineInfo
            }
            dataList.push(data)
        })
        this._tabBar_actview.currentIndex = this._curTabBarIndex
        this._tabBar_actview.setData(dataList)
        this._tabBar_actview.onItemSelectCallback = this.tabBarTapFunc.bind(this)
    }

    /**tabbar的回调 */
    tabBarTapFunc(index: number) {
        if (index == this._curTabBarIndex) {
            return
        }
        this._curTabBarIndex = index
        if (!this._tabBarConfigh.codeIndex) {
            if (this._needUseCode.length == 0) {
                //读取配置拿code
                let info = ActivityModule.Ins.getInfo(this.curActCode)
                let code2 = info.config[0][5];
                this._needUseCode = code2
            }
            this.curActCode = this._needUseCode[index];
        }
        else {
            let codeIndex = this._tabBarConfigh.codeIndex
            this.curActCode = codeIndex[index];
        }
        let viewParams = {
            activityCode: this.curActCode
        }
        let config = ActivityConfig.Ins.getConfig(this.curActCode)
        if (config) {
            this._gp_content.open(config.view, viewParams)
            this._updateCost(config)
            console.log("打开活动界面", this.curActCode)
        }

    }

    destroy() {
        this._gp_content.dispose();
        super.destroy()
    }

}

