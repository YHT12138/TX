
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { BTN_COLOR, REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityDataComponent } from "../base/ActivityDataComponent";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-11-08 16:24:23
 * @LastEditors: yf
 * @LastEditTime: 2021-11-23 15:23:28
 */
const { ccclass, property } = cc._decorator;

@ccclass
export class ActView89Component extends ActivityDataComponent {
    @property(cc.Node)
    gp_reward: cc.Node = undefined
    @property(BaseItem)
    baseitem: BaseItem = undefined

    private _baseitemInstance: cc.Node
    private _baseitemCache: cc.Node[] = []
    onEnable() {
        super.onEnable()
        if (!this._baseitemInstance) {
            this._baseitemInstance = cc.instantiate(this.baseitem.node)
            this._baseitemCache.push(this.baseitem.node)
        }
    }

    dataChanged() {
        super.dataChanged()
        this.updateRewards()
    }

    updateRewards() {
        let costs = this.data.ext.costs
        this.gp_reward.removeAllChildren()
        let count = 0
        for (let i = 0; i < costs.length; i++) {
            let baseitem = this._baseitemCache[count++]
            if (!baseitem) {
                baseitem = cc.instantiate(this._baseitemInstance)
                this._baseitemCache.push(baseitem)
            }
            let component = baseitem.getComponent(BaseItem)
            component.data = {
                type: costs[i][0],
                code: costs[i][1],
                num: costs[i][2],
            }
            this.gp_reward.addChild(baseitem)
            if (i != costs.length - 1) {
                let img = new cc.Node()
                let component = img.addComponent(GameSprite)
                component.source = ResPathUtils.getCommonTexturePath("btn/common_btn_jiahao");
                img.scale = 2
                this.gp_reward.addChild(img)
            }
        }
        {
            let img = new cc.Node()
            let component = img.addComponent(GameSprite)
            component.source = `ui/decompose/yxjt_img_denghao`
            img.scale = 2
            this.gp_reward.addChild(img)
        }
        let rewards = this.data.rewards
        for (let i = 0; i < rewards.length; i++) {
            let baseitem = this._baseitemCache[count++]
            if (!baseitem) {
                baseitem = cc.instantiate(this._baseitemInstance)
                this._baseitemCache.push(baseitem)
            }
            let component = baseitem.getComponent(BaseItem)
            component.data = {
                type: rewards[i][0],
                code: rewards[i][1],
                num: rewards[i][2],
            }
            this.gp_reward.addChild(baseitem)
            if (i != rewards.length - 1) {
                let img = new cc.Node()
                let component = img.addComponent(GameSprite)
                component.source = ResPathUtils.getCommonTexturePath("btn/common_btn_jiahao");
                img.scale = 2
            }
        }


    }


    updateBtn() {
        if (!this.btn_operate) return
        UIUtils.setGrey(this.btn_operate.node, this.data.status == REWARD_STATUS.UNAVAILABLE
            || this.data.status == REWARD_STATUS.UNAVAILABLE_BUY)
        switch (this.data.status) {
            case REWARD_STATUS.UNAVAILABLE: {
                this.btn_operate.string = i18n("兑换")
                this.btn_operate.color = BTN_COLOR.YELLOW
                break
            }
            case REWARD_STATUS.RECEIVED: {
                this.btn_operate.string = i18n("已兑换")
                this.btn_operate.color = BTN_COLOR.GRAY
                break
            }
            default: {
                this.btn_operate.string = i18n("兑换")
                this.btn_operate.color = BTN_COLOR.YELLOW
                break
            }
        }
        return undefined
    }
}