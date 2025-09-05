import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BTN_COLOR, ON_SHOW_DATA_TYPE } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { MailMainPanel } from "../../mail/view/MailMainPanel";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";

@RefClass
export class ActView36_1 extends ActivityBasePanel {
    private _list_rewards: ScrollerListComponent<IEntityData>;
    private _btn_go: CommonButtonComponent;
    constructor() {
        super();
        this.skinName = "activity/prefabs/views/36/ActView36_1";
        this.code = EActivityType_Activity_Enum.QqXyxRedPacket
    }

    init(root: cc.Node) {
        super.init(root);
        this._list_rewards = this.ResBase.getComponent("list_rewards", ScrollerListComponent);
        this._list_rewards.setItemComponent(BaseItem)
        this._btn_go = this.ResBase.getComponent("btn_go", CommonButtonComponent);
    }

    addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        this._btn_go.addListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }

    removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
        this._btn_go.removeListener(BtnEventType.OnTouchTap, this._onBtnGoTap, this)
    }

    updateView(args?: any): void {
        super.updateView(args);

        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }

        let targeted = data.targeted || []
        let config = info.config
        let type = 1
        for (let index in config) {
            let item = config[index]
            if (item[0] == type) {
                let c = item[1]
                let rewards = c[0][1]
                let arr = GeneralConfig.convertRewardList(rewards)
                this._list_rewards.dataProvider = arr
                break
            }
        }

        if (targeted.indexOf(1) < 0) {
            this._btn_go.label.string = "前往";
            ActivityModule.Ins.getCommonReward({
                code: this.code,
                jsonArgs: JSON.stringify({
                    type: 1,
                    id: 1
                })
            })
            PopMgr.Ins.addMidMsg(i18n`奖励已发送至邮箱，请前往`)
            let _window: any = window
            if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift]) {
                _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift] = undefined
            }
        
        }else{

            let _window: any = window
            if (_window && _window.onShowQuery && _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift]) {
                let params = {
                    clickCB: (ret: { type: number }) =>{
                        UIMgr.Ins.open(MailMainPanel, UILayerType.View)
                        this.close();
                    },
                    commonTips: i18n`已领取过同类型礼包`,
                    noCancelBtn: true,
                    btnStyle: {
                        confirm: {
                            text: i18n("确认"),
                            color: BTN_COLOR.YELLOW,
                        },
                    },
                }
                UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
                _window.onShowQuery[ON_SHOW_DATA_TYPE.QQGift] = undefined
            }

        }
    }

    private _onBtnGoTap() {
        UIMgr.Ins.open(MailMainPanel, UILayerType.View)
        this.close()
    }
}