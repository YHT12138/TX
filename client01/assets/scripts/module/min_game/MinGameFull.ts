/*
 * @Descripttion:和MinGameView一模一样 只是是个全屏的
 * @version:
 * @Author: Jopix
 * @Date: 2020-04-20 11:06:53
 * @LastEditors: yf
 * @LastEditTime: 2023-01-09 18:08:18
 */

import { BaseItem } from "../../component/ui/item/BaseItem";
import { ListView } from "../../component/ui/list/ListView";
import { ITabBarItemData, TabBarComponent } from "../../component/ui/tabbar/TabBarComponent";
import { NihilityLO } from "../../config/NihilityLO";
import { ShopWorkLO } from "../../config/ShopWorkLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { EaseType } from "../../extension/view/types/EaseType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { ShopType_Shop_Enum } from "../../proxy/proto/ShopProto";
import { NihilityProxy } from "../../proxy/proxy/NihilityProxy";
import { MidAutumnStoreView } from "../activity/view/flyMoon/MidAutumnStoreView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { HangUpModule } from "../hangup/HangUpModule";
import { ShopModule } from "../shop/ShopModule";
import { MinGameItem } from "./MinGameItem";
import { MinGameModule } from "./MinGameModule";
import { MinGameModuleEventType } from "./types/MinGameModuleEventType";
import { MinGameStatusType } from "./types/MinGameStatusType";


@RefClass
export class MinGameFull extends BaseView {

    private bg: GameSprite;
    private node_icon: cc.Node;
    private node_tip: cc.Node;
    private btn_close: GameButton;
    private lb_title: GameLabel;
    private _tabbar: TabBarComponent;
    private layer: cc.Node;
    private _ColorBtn: CommonButtonComponent;


    constructor() {
        super();
        this.skinName = "min_game/prefabs/minGameFull"
    }

    public init(root: cc.Node) {
        super.init(root);

        this.node_tip = this.ResBase.getNode("node_tip")
        this.node_icon = this.ResBase.getNode("node_icon")
        this.btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this.lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this.bg = this.ResBase.getComponent("bg", GameSprite)
        this.layer = this.ResBase.getNode("layer")
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabbar.onItemSelectCallback = this._updateTab.bind(this);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);


        this.node_icon.position = cc.v3(-33333, -33333, 0)
        this.node_tip.position = cc.v3(-33333, -33333, 0)

        this.initGame()
    }

    private initGame() {

        this.lb_title.string = i18n("虚空之塔")
        //
        this.initTabbar();
    }

    private initTabbar() {
        let data: ITabBarItemData[] = [];

        let gameData = MinGameModule.Ins.getMinGameData();
        for (let i = 0; i < gameData.chapters.length; i++) {
            let chapters = gameData.chapters[i];
            data.push({ index: i, text: chapters.name, backgroundSelected: "min_game/ui/xk_btn_xuanzhong", background: "min_game/ui/xk_btn_weixuan" });
        }
        this._tabbar.setData(data);
    }

    public initRunData() {
        NihilityProxy.Ins.GetnihilityInfoRequest([]);
        // setTimeout( ()=>{
        // MinGameModule.Ins.setMinGameLevel(0);
        // }, 1000)

        let gameData = MinGameModule.Ins.getMinGameData();
        this.btn_close.node.active = gameData.level >= 3
    }


    private onDateUpdate() {

        let gameData = MinGameModule.Ins.getMinGameData();
        let curCID = gameData.chapters.length - 1;
        for (let i = 0; i < gameData.chapters.length; i++) {
            let c = gameData.chapters[i];
            for (let j = 0; j < c.layers.length; j++) {
                const info = c.layers[j];
                if (info.id == (gameData.level + 1)) {
                    curCID = info.chapterID;
                    break;
                }
            }

        }
        this._tabbar.setIndex(curCID - 1);

        this.btn_close.node.active = gameData.level >= 3
    }

    private _updateTab(index: number, data?: ITabBarItemData) {

        let gameData = MinGameModule.Ins.getMinGameData();
        let cInfo = gameData.chapters[index];

        this.bg.source = `min_game/bg/xk_img_beijing${index + 1}`
        let curLevel = gameData.level;
        let sectionId = HangUpModule.Ins.challengeInfo.sectionId;
        let isShowTips = false;
        for (let i = 0; i < cInfo.layers.length; i++) {
            let child = this.layer.children[i];
            let info = cInfo.layers[i];
            if (!child) {
                child = cc.instantiate(this.node_icon);
                this.layer.addChild(child)
            }
            let status = 0;
            if (info.id <= curLevel) {
                status = MinGameStatusType.PASS;
            } else if (sectionId < info.unlockID) {
                status = MinGameStatusType.LOCK;
            } else {
                if (info.id == curLevel + 1) {
                    status = MinGameStatusType.NOW;
                } else {
                    status = MinGameStatusType.UNLOCK;
                }
            }

            if (status == MinGameStatusType.NOW) {
                this.updateTip(info)
                isShowTips = true;
            }
            child.position = cc.v3(info.place[0], info.place[1], 0);

            child.getComponent(MinGameItem).data = { level: info.id, name: info.name, status: status, sectionId: info.unlockID }
        }

        if (!isShowTips) {
            this.updateTip()
        }
    }



    private updateTip(info?: NihilityLO) {

        if (info) {
            let list = this.node_tip.children[0].children[0].getComponent(ListView);
            list.setItemComponent(BaseItem);
            list.dataProvider = info.passReward.entites.cloneJsList();
            this.node_tip.position = cc.v3(info.place[0], info.place[1], 0);
            this.node_tip.stopAllActions();
            cc.tween(this.node_tip).repeatForever(
                cc.tween(this.node_tip).set({ opacity: 0 })
                    .to(0.5, { opacity: 255 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .delay(5)
                    .to(0.5, { opacity: 0 }, EaseUtils.GetEaseData(EaseType.OutBack))
                    .delay(1)
            ).start();
        } else {
            this.node_tip.position = cc.v3(10000, 10000, 0);
            this.node_tip.stopAllActions();
        }

    }

    public addEvents() {

        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
        MinGameModule.Ins.addListener(MinGameModuleEventType.DataUpdate, this.onDateUpdate, this);
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._openStore, this)
    }



    public removeEvents() {
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
        MinGameModule.Ins.removeListener(MinGameModuleEventType.DataUpdate, this.onDateUpdate, this);
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._openStore, this)

    }

    private _openStore() {
        let shopType = ShopType_Shop_Enum.ShopTypeNihility
        ShopModule.Ins.getShopInfo(shopType, () => {
            let shopWorkConfig = ShopWorkLO.get(shopType)
            if (shopWorkConfig) {
                UIMgr.Ins.open(MidAutumnStoreView, UILayerType.Tooltip, { workType: shopWorkConfig.workType });
            }
        });
    }

    public onClick() {

    }



    public onClose() {
        super.onClose();
    }
}
