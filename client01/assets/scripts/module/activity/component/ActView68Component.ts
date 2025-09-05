/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-12-21 14:35:22
 * @LastEditors: yf
 * @LastEditTime: 2022-02-18 16:07:14
 */

import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActivityDataComponent } from "../base/ActivityDataComponent";


const { ccclass, property } = cc._decorator;

@ccclass
export class ActView68Component extends ActivityDataComponent {
    @property(cc.Node)
    gp_main: cc.Node = undefined
    @property(cc.Label)
    lb_day: cc.Label = undefined
    @property(GameSprite)
    img_chose: GameSprite = undefined
    @property(GameSprite)
    img_icon: GameSprite = undefined
    @property(cc.Label)
    lb_name: cc.Label = undefined
    @property(GameSprite)
    img_got: GameSprite = undefined
    @property(GameSprite)
    img_notice: GameSprite = undefined


    private tween: cc.Tween<cc.Node>

    dataChanged() {
        super.dataChanged()
        this.lb_day.string = i18n`第\n${this.data.id}\n天`
        let rewards = this.data.rewards
        let reward = rewards[rewards.length - 1]
        if (reward) {
            let config = GeneralConfig.getEntityConfigByCode(reward[0], reward[1])
            if (config) {
                this.img_icon.source = ResPathUtils.getShuzhiPath(config.icon)
                this.lb_name.string = config.name
            }
        }
        if (this.data.status == REWARD_STATUS.RECEIVED) {
            this.img_got.node.active = true
            UIUtils.setGrey(this.gp_main, true)
        } else {
            this.img_got.node.active = false
            UIUtils.setGrey(this.gp_main, false)
        }
        if (this.data.status == REWARD_STATUS.AVAILABLE) {
            this.img_notice.source = `ui/common/border/common_img_hongdian.png`
        } else {
            this.img_notice.source = ``
        }
        this.updateChose()
    }

    updateChose() {
        let chose = this.data.ext.chose
        this.img_chose.node.active = chose
        if (!chose) {
            if (this.tween) {
                this.tween.stop()
                this.tween = undefined
            }
            this.img_icon.node.y = 0
        } else {
            if (!this.tween) {
                this.tween = cc.tween<cc.Node>(this.img_icon.node).to(0.6, { y: 20 }).to(0.6, { y: 0 }).union().repeatForever()
                this.tween.start()
            }
        }
    }

    onDisable(): void {
        if (this.tween) {
            this.tween.stop()
            this.tween = undefined
        }
    }

}