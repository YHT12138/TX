/*
 * @Descripttion: 英雄来袭(抽卡概率up活动)
 * @version: 
 * @Author: yf
 * @Date: 2021-10-19 11:38:43
 * @LastEditors: yf
 * @LastEditTime: 2022-06-17 15:37:09
 */
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { ShopLO } from "../../../config/ShopLO";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ItemLO } from "../../../config/ItemLO";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";

@RefClass
export class ActView111 extends ActivityBaseView {
    private _gp_rewards: ScrollerListComponent<any>;
    private _btn_go: CommonButtonComponent;
    private _lb_time: cc.Label;
    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView111`
    }

    init(root: cc.Node): void {
        super.init(root)
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ScrollerListComponent);
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
        this._lb_time = this.ResBase.getComponent("lb_time", cc.Label);
        this._gp_rewards.setItemComponent(BaseItem)
    }
    public updateView(params?: any): void {
        super.updateView(params)
        let info = this.info
        let config = info.config
        let ids = [];
        for (let index in config) {
            let item = config[index]
            for (let index in item[1]) {
                let goodid = item[1][index]
                ids.push(goodid)
            }
        }
        let allShopGoodConfig = ShopLO.store
        let rewards: IEntityDataLoader[] = []
        for (let index in allShopGoodConfig) {
            let item = allShopGoodConfig[index]
            if (ids.indexOf(item.id) >= 0) {
                rewards.push(item.reward.entites[0])
            }
        }
        let arr = []
        for (let index in rewards) {
            let reward = rewards[index]
            let heroCode = 0
            let itemConfig = ItemLO.get(reward.code)
            if (itemConfig) {
                let effect = JSON.parse(itemConfig.effect)
                heroCode = effect[0][1]
                if (heroCode) {
                    arr.push({
                        type: EEntityType_Common_Enum.EEntityTypeHero,
                        code: heroCode
                    })
                } else {
                    arr.push({
                        type: reward.type,
                        code: reward.code,
                        num: reward.num
                    })
                }
            } else {
                arr.push({
                    type: reward.type,
                    code: reward.code,
                    num: reward.num
                })
            }
        }


        this._gp_rewards.dataProvider = arr

        this.decorateTimer(this._lb_time)
    }


    addEvents(): void {
        super.addEvents()
        this._btn_go.addListener(BtnEventType.OnTouchTap, this.btnFunc, this)
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this.btnFunc, this)
    }

    btnFunc() {
        let info = this.info
        let config = info.config
        JumpMgr.Ins.jumpTo(config[0][2])
    }

}