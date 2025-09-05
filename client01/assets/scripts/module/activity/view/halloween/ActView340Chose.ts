import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ColorUtils } from "../../../../extension/utils/ColorUtils";
import { EActivityType_Activity_Enum } from "../../../../proxy/proto/ActivityProto"
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel"
import { ActivityDataItem } from "../../base/ActivityDataItem";
import { ActView340ChoseItemCom } from "./ActView340ChoseItemCom";

@RefClass
export class ActView340Chose extends ActivityBasePanel {
    private _base_item: BaseItem;
    private _toggle: cc.Toggle;
    private _btn_cancel: CommonButtonComponent;
    private _btn_sure: CommonButtonComponent;
    private _lb_layer: cc.Label;
    private _list: ScrollerListComponent<ActivityDataItem>;
    private _tabBar: TabBarComponent;
    private _img_add: GameSprite;
    private _btn_detail: CommonButtonComponent;

    private _onItemTapFunc = this._onItemTap.bind(this)
    private _curChoseCode = 0
    private _curindex = 0
    private _tween: cc.Tween
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/halloween/ActView340Chose`
    }
    public init(root: cc.Node) {
        super.init(root)

        this._base_item = this.ResBase.getComponent("base_item", BaseItem);
        this._toggle = this.ResBase.getComponent("toggle", cc.Toggle);
        this._btn_cancel = this.ResBase.getComponent("btn_cancel", CommonButtonComponent);
        this._btn_sure = this.ResBase.getComponent("btn_sure", CommonButtonComponent);
        this._lb_layer = this.ResBase.getComponent("lb_layer", cc.Label);
        this._list = this.ResBase.getComponent("list", ScrollerListComponent);
        this._tabBar = this.ResBase.getComponent("tabBar", TabBarComponent);
        this._img_add = this.ResBase.getComponent("img_add", GameSprite);
        this._btn_detail = this.ResBase.getComponent("btn_detail", CommonButtonComponent);

        this._list.setItemComponent(ActView340ChoseItemCom)
    }

    public initRunData(params?: { code: number, tabTxts?: string[] }) {
        this.code = params?.code ?? EActivityType_Activity_Enum.NanGuaDeng;
        let tabTxts = params?.tabTxts ?? [];
        let dataList: ITabBarItemData[] = [{
            icon: '',
            iconSelect: 'activity/ui/340/auto/wsj_img_jiantou.png',
            index: 0,
            isSelected: true,
            text: tabTxts[0] ?? "",
            background: "activity/ui/340/wsj_btn_anniu2.png",
            backgroundSelected: "activity/ui/340/wsj_btn_anniu1.png",
        }, {
            icon: '',
            iconSelect: 'activity/ui/340/auto/wsj_img_jiantou.png',
            index: 1,
            isSelected: false,
            text: tabTxts[1] ?? "",
            background: "activity/ui/340/wsj_btn_anniu2.png",
            backgroundSelected: "activity/ui/340/wsj_btn_anniu1.png",
        }, {
            icon: '',
            iconSelect: 'activity/ui/340/auto/wsj_img_jiantou.png',
            index: 2,
            isSelected: false,
            text: tabTxts[2] ?? "",
            background: "activity/ui/340/wsj_btn_anniu2.png",
            backgroundSelected: "activity/ui/340/wsj_btn_anniu1.png",
        }]
        let info = this.info
        let data = this.data
        if (!info || !data) return
        this._curindex = data.poollayerK - 1

        this._tabBar.currentIndex = this._curindex
        this._tabBar.setData(dataList)

    }

    public updateView(params?: { code: number }) {
        let info = this.info
        let data = this.data
        if (!info || !data) return


        let config = info.config

        // 诡秘之地，code = 340 ,
        // [罐子数,高级层间隔,豪华层间隔，普通层配置,高级层配置,豪华层配置,道具消耗,概率奖励出现的千分比，概率奖励]
        //     普通层配置, 高级层配置,豪华层配置: [普通奖池,终极奖池]
        //     普通奖池：[[code, 权重, 奖励, 翻的权重, 前几次不出]]
        //     终极奖池:[[code, 奖励, 翻的权重, 前几次不出, 可选次数]]
        //     概率奖励：[[code,奖励,权重,翻的权重,前几次不出]]

        let index = this._tabBar.currentIndex
        let rewardConfig = undefined
        let defaultCode = 0
        let type = data.poollayerK
        let name = ""
        switch (index) {
            case 0:
                rewardConfig = config[3][1]
                defaultCode = data.ordinary || 0
                name = this._tabBar.data[0].text
                break
            case 1:
                rewardConfig = config[4][1]
                defaultCode = data.advanced || 0
                name = this._tabBar.data[1].text
                break
            case 2:
                rewardConfig = config[5][1]
                defaultCode = data.luxury || 0
                name = this._tabBar.data[2].text
                break
        }
        this._curChoseCode = defaultCode
        if (index + 1 == type) {
            //上面那个是默认值  当前层的当前值是可以改的
            this._curChoseCode = data.bigReward?.code
        }

        this._toggle.isChecked = true
        // this._toggle.isChecked = !!defaultCode

        if (!rewardConfig) {
            PopMgr.Ins.show(i18n`配置读取失败`)
            return
        }
        let codeMap = data.codeMap || {}
        //     终极奖池:[[code, 奖励, 翻的权重, 前几次不出, 可选次数]]
        let arr = []
        rewardConfig.forEach((e: any) => {
            let key = 0
            for (let index in codeMap) {
                let item = codeMap[index]
                if (item[0] == e[0])
                    key = item[1]
            }
            let d: ActivityDataItem = {
                activityCode: this.code,
                id: e[0],
                title: "",  //左上角的描述
                status: REWARD_STATUS.AVAILABLE,
                rewards: e[1],
                key: key,  //右上角进度当前值
                max: e[4],  //右上角进度最大值
                ext: {
                    chosen: false
                },
                btnFunc: this._onItemTapFunc
            }
            arr.push(d)
        })

        arr.forEach(e => {
            if (e.id == this._curChoseCode) {
                e.ext.chosen = true
            }
        })

        this._list.dataProvider = arr
        this._updateChoseBaseitem()


        let dataIndex = this.data.poollayerK - 1
        if (dataIndex != this._curindex) {
            this._btn_sure.color = BTN_COLOR.GRAY
            this._lb_layer.string = i18n`下一个${name}:${data.nextLayers[this._curindex]}层`
            this._lb_layer.node.color = ColorUtils.hexToCCColor(0xff666c)
        } else {
            this._btn_sure.color = BTN_COLOR.YELLOW
            this._lb_layer.string = i18n`当前：第${data.layerNum || 0}层-${name}`
            this._lb_layer.node.color = ColorUtils.hexToCCColor(0x6de5a0)
        }
    }

    addEvents() {
        this._btn_detail.addListener(BtnEventType.OnTouchTap, this._onBtnDetailTap, this)
        super.addEvents()
        this._btn_sure.addListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
        this._btn_cancel.addListener(BtnEventType.OnTouchTap, this._onBtnCancelTap, this)
        this._tabBar.onItemSelectCallback = this.onTabbarTap.bind(this)

    }

    removeEvents() {
        this._btn_detail.removeListener(BtnEventType.OnTouchTap, this._onBtnDetailTap, this)
        super.removeEvents()
        this._btn_sure.removeListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
        this._btn_cancel.removeListener(BtnEventType.OnTouchTap, this._onBtnCancelTap, this)

        if (this._tween) {
            this._tween.stop()
            this._tween = undefined
        }
    }

    private _updateChoseBaseitem() {
        let find = false
        let arr = this._list.dataProvider || []
        for (let i = 0; i < arr.length; i++) {
            let e = arr[i]
            if (e.id == this._curChoseCode) {
                let reward = e.rewards[0]
                this._base_item.data = {
                    type: reward[0],
                    code: reward[1],
                    num: reward[2],
                }
                find = true
                break
            }
        }
        this._base_item.node.active = find

        if (this._curChoseCode) {
            this._img_add.node.parent.active = false
            if (this._tween) {
                this._tween.stop()
            }
        } else {
            this._img_add.node.parent.active = true
            if (!this._tween) {
                this._tween = UIUtils.blink(this._img_add.node, 1)
            }
            this._tween.start()
        }
    }

    onTabbarTap(index: number, data: any) {
        if (index != this._curindex) {
            this._curindex = index
            this.updateView()
        }
    }


    private _onItemTap(data: ActivityDataItem) {
        if (data.key >= data.max) {
            PopMgr.Ins.show(i18n`奖励次数已达上限`)
            return
        }
        if (data.id == this._curChoseCode) {
            return
        }
        let arr = this._list.dataProvider || []
        for (let i = 0; i < arr.length; i++) {
            let e = arr[i]
            if (e.id == this._curChoseCode) {
                e.ext.chosen = false
                this._list.updateItem(i, e)
                break
            }
        }

        this._curChoseCode = data.id
        for (let i = 0; i < arr.length; i++) {
            let e = arr[i]
            if (e.id == this._curChoseCode) {
                e.ext.chosen = true
                this._list.updateItem(i, e)
                break
            }
        }

        this._updateChoseBaseitem()
    }

    private _onBtnCancelTap() {
        this.close()
    }

    private _onBtnSureTap() {
        let dataIndex = this.data.poollayerK - 1
        if (dataIndex != this._curindex) {
            PopMgr.Ins.show(i18n`非当前层，不可选择`)
            return
        }


        if (!this._curChoseCode) {
            PopMgr.Ins.show(i18n`请选择终极奖励`)
            return
        }

        ActivityModule.Ins.doCommonOperation({
            code: this.code,
            jsonArgs: JSON.stringify({
                id: 2,
                type: this._curindex + 1,
                code: this._curChoseCode,
                isDefault: this._toggle.isChecked ? 1 : 0,
            })
        })
        this.close()
    }

    private _onBtnDetailTap() {
        this._base_item.onTouch()
    }
}