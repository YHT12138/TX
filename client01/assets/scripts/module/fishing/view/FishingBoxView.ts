/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-08 22:21:33 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 18:20:04
 */

import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { FishingModule } from "../FishingModule";
import { UIMgr } from "../../../core/manager/UIMgr";
import { FishingBoxUpgradeView } from "./FishingBoxUpgradeView";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { FishingBoxAttrView } from "./FishingBoxAttrView";
import { GameButton } from "../../../extension/game/GameButton";
import { FishingEventType } from "../FishingEventType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { FishingBoxFish } from "./FishingBoxFish";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PoolMgr } from "../../../extension/pool/PoolMgr";

@RefClass
export class FishingBoxView extends BaseView {
    private _nodeBox: cc.Node;
    private _backBtn: GameButton;
    private _fishInfoBtn: GameButton;
    private _upgradeBtn: GameButton;

    private fishObjectList: List<FishingBoxFish> = new List<FishingBoxFish>()

    public constructor() {
        super();
        this.skinName = "fishing/prefabs/fishingBoxView";
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public init(root: cc.Node) {
        super.init(root)
        this._nodeBox = this.ResBase.getNode("nodeBox");
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
        this._fishInfoBtn = this.ResBase.getComponent("fishInfoBtn", GameButton);
        this._upgradeBtn = this.ResBase.getComponent("upgradeBtn", GameButton);
    }

    protected addEvents() {
        super.addEvents();
        this._backBtn.addListener(BtnEventType.OnTouchEnd, this._onClickBackBtn, this)
        this._fishInfoBtn.addListener(BtnEventType.OnTouchEnd, this._onClickFishInfoBtn, this)
        this._upgradeBtn.addListener(BtnEventType.OnTouchEnd, this._onClickUpgradeBtn, this)
        FishingModule.Ins.addListener(FishingEventType.FishingListUpdate, this._updateView, this)

        NoticeMgr.Ins.addNoticeListenerFromCustom(NoticeType.FishingBoxProgressUpgrade2, this._upgradeBtn.node.getChildByName('red_dot').getComponent(GameSprite))
        NoticeMgr.Ins.addNoticeListener(NoticeType.FishingNewBoxFish, this._fishInfoBtn.node, {x : 30, y: 30})
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._backBtn.removeListener(BtnEventType.OnTouchEnd, this._onClickBackBtn, this)
        this._fishInfoBtn.removeListener(BtnEventType.OnTouchEnd, this._onClickFishInfoBtn, this)
        this._upgradeBtn.removeListener(BtnEventType.OnTouchEnd, this._onClickUpgradeBtn, this)
        FishingModule.Ins.removeListener(FishingEventType.FishingListUpdate, this._updateView, this)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingBoxProgressUpgrade2)
        NoticeMgr.Ins.removeNoticeListener(NoticeType.FishingNewBoxFish)
        for (let i = this.fishObjectList.length; i >= 0; i--) {
            let t = this.fishObjectList.removeAt(i);
            PoolMgr.Ins.recover(t);
        }
        this.fishObjectList.clear();
    }

    // private _sellFishResult() {
    //     let fishList = FishingModule.Ins.fishingInfo.fishList
    //     if (!fishList) {
    //         this.fishObjectList[0].destroy()
    //         this.fishObjectList.clear()
    //         return
    //     }

    //     let targetIndex = 0
    //     this.fishObjectList.forEach((fish, index) => {
    //         let fishModel = fish.getComponent(FishModelComponent)
    //         let ret = fishList.some((fishInfo) => {
    //             return fishInfo.code == fishModel.data
    //         });
    //         if (!ret) {
    //             targetIndex = index
    //         }
    //     });
    //     let fish = this.fishObjectList.removeAt(targetIndex)
    //     fish.destroy()
    // }

    // private _placeFishResult() {
    //     let fishList = FishingModule.Ins.fishingInfo.fishList
    //     let targetIndex = 0
    //     this.fishObjectList.forEach((fish, index) => {
    //         let fishModel = fish.getComponent(FishModelComponent)
    //         let ret = fishList.some((fishInfo) => {
    //             return fishInfo.code == fishModel.data
    //         });
    //         if (!ret) {
    //             targetIndex = index
    //         }
    //     });
    //     let fish = this.fishObjectList.removeAt(targetIndex)
    //     fish.destroy()
    // }

    public initRunData() {
        super.initRunData();
        this._updateView();
    }

    

    public _updateView(args ?: any): void {
        let fishList = FishingModule.Ins.fishList
        let group = fishList?.length > 10 ? 10 : fishList?.length ;
        let groupData = [];

        if (fishList?.length > 0) {
            let newFishList = fishList.clone();
            for (let i = 0; i < fishList.length; i++) {
                let t = newFishList.getRandomThenRemove();
                let j = i % group;
                if(!groupData[j]){
                    groupData[j] = new List<Fish_GameDef_S2C>();
                }
                groupData[j].push(t);
                
            }
        }

        for (let i = 0; i < groupData.length; i++) {
            if(this.fishObjectList.length <= i){
                let f =  PoolMgr.Ins.impl(FishingBoxFish);
                this.fishObjectList.push(f);
            }
            this.fishObjectList[i].init(groupData[i], this._nodeBox);
        }

        for (let i = this.fishObjectList.length - 1; i >= groupData.length; i--) {
            let t = this.fishObjectList.removeAt(i);
            PoolMgr.Ins.recover(t);
        }

    }

    private _onClickBackBtn() {
        this.close()
    }

    private _onClickFishInfoBtn() {

        UIMgr.Ins.open(FishingBoxAttrView, UILayerType.View)
    }

    private _onClickUpgradeBtn() {
        UIMgr.Ins.open(FishingBoxUpgradeView, UILayerType.View)
    }
}