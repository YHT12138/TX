import { ListView } from "../../../../../component/ui/list/ListView";
import { BTN_COLOR, REWARD_STATUS } from "../../../../../core/constant/ClientEnum";
import { UIUtils } from "../../../../../core/utils/UIUtils";
import { GameLabel } from "../../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../../extension/game/GameSprite";
import { ActivityDataComponent } from "../../../base/ActivityDataComponent";
import { ActivityDataItem } from "../../../base/ActivityDataItem";

const { ccclass, property } = cc._decorator;

@ccclass
export class ActView249StandardComp extends ActivityDataComponent {
    @property(GameLabel)
    public lb_level: GameLabel = undefined;
    @property(GameSprite)
    public img_snowMan: GameSprite = undefined;

    dataChanged() {
        super.dataChanged()

        this.updateSnow();
    }

    rewardsLit() {
        return { dataProvider: this._itemData(this.data.rewards) }
    }

    private _itemData(rewards) {
        let ret = []
        rewards.forEach(e => {
            ret.push({
                type: e[0],
                code: e[1],
                num: e[2],
                status: this.data.status
            })
        })
        return ret
    }

    updateSnow() {
        let level = this.data.ext.level;
        if (level) {
            this.lb_level.string = i18n(`Lv.${level}`);
            this.img_snowMan.source = `activity/ui/249/ui/sdj_icon_xueren${level}.png`;
        }
    }

    updateBtn() {
        switch (this.data.status) {
            case REWARD_STATUS.UNAVAILABLE: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("未完成")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }
                this.btn_operate.color = BTN_COLOR.GRAY
                UIUtils.setBlack(this.node, false);
                break
            }
            case REWARD_STATUS.RECEIVED: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("已领取")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.GRAY
                UIUtils.setBlack(this.node, true);
                break
            }
            default: {
                this.btn_operate.string = this.data.btnLabel ? this.data.btnLabel : i18n("领取")
                if (this.data.btnLabel == "") {
                    this.btn_operate.string = ''
                }

                this.btn_operate.color = BTN_COLOR.BLUE
                UIUtils.setBlack(this.node, false);
                break
            }
        }
        return undefined
    }
}