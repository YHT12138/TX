/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-12-14 14:42:07
 * @LastEditors: yf
 * @LastEditTime: 2022-12-19 15:46:47
 */

import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../../core/manager/JumpMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { RichTextUtils } from "../../../../core/utils/RichTextUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";


@RefClass
export class ActView346TaskPanel extends ActivityBasePanel {
    private _lb_title: GameLabel;
    private _lb_desc: cc.RichText;
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _btn_ope: CommonButtonComponent;


    private _data: {
        actCode: number,
        code: number,
        desc: string,
        status: number,
        key: number,
        max: number,
        jumpCode: number,
        rewards: number[][],
    }
    init(root: cc.Node) {
        super.init(root)

        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_desc = this.ResBase.getComponent("lb_desc", cc.RichText);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._btn_ope = this.ResBase.getComponent("btn_ope", CommonButtonComponent);

        this._list_rewards.setItemComponent(BaseItem)
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/346/ActView346TaskPanel'
    }


    addEvents() {
        super.addEvents()
        this._btn_ope.addListener(BtnEventType.OnTouchTap, this._onBtnOpeTap, this)
    }

    removeEvents() {
        super.removeEvents()
        this._btn_ope.removeListener(BtnEventType.OnTouchTap, this._onBtnOpeTap, this)
    }

    // 双旦赐福, code = 346
    // [任务,宝箱奖励，终极大奖]
    // 任务:[[code, target, enum.TaskSubType, desc, 奖励, jumpCode]]
    // 宝箱奖励: [[code, 奖励, 条件列表]]
    // 终极大奖: [[type,code,num]]
    public updateView(args?: any): void {
        super.updateView(args)

        if (args) {
            this._data = args
            let code = this._data.code
            let desc = this._data.desc
            let rewards = this._data.rewards
            let jumpCode = this._data.jumpCode
            let status = this._data.status

            this._lb_title.string = i18n`任务${code}`
            let progressText = ""

            let list = GeneralConfig.convertRewardList(rewards)
            this._list_rewards.dataProvider = list

            switch (status) {
                case REWARD_STATUS.UNAVAILABLE:
                    this._btn_ope.color = BTN_COLOR.YELLOW
                    this._btn_ope.label.string = `前 往`
                    progressText = RichTextUtils.getText(`(${this._data.key}/${this._data.max})`, 24, "#f05b27")
                    this._btn_ope.node.active = !!this._data.jumpCode
                    break
                case REWARD_STATUS.AVAILABLE:
                    this._btn_ope.color = BTN_COLOR.GREEN
                    this._btn_ope.label.string = `领 取`
                    progressText = RichTextUtils.getText(`(已完成)`, 24, "#31883d")
                    this._btn_ope.node.active = true
                    break
                case REWARD_STATUS.RECEIVED:
                    this._btn_ope.color = BTN_COLOR.GRAY
                    this._btn_ope.label.string = `已领取`
                    progressText = RichTextUtils.getText(`(已领取)`, 24, "#31883d")
                    this._btn_ope.node.active = true
                    break
            }
            this._lb_desc.string = `${desc}` + progressText

        }
    }


    private _onBtnOpeTap() {
        let status = this._data.status
        switch (status) {
            case REWARD_STATUS.UNAVAILABLE:
                let jumpCode = this._data.jumpCode
                if (jumpCode) {
                    this.close()
                    JumpMgr.Ins.jumpTo(jumpCode)
                } else {
                    PopMgr.Ins.show(`暂无途径`)
                }
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: this._data.actCode,
                    jsonArgs: JSON.stringify({
                        type: 3,
                        code: this._data.code
                    })
                })
                this.close()
                break
            case REWARD_STATUS.RECEIVED:
                PopMgr.Ins.show(`已领取`)
                break
        }
    }
}

