/*
 * @Date: 2024/06/11
 * @Description: 招财猫
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import UIAnimationScale from "../../../extension/view/animations/UIAnimationScale";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonRewardView } from "../../common/entites/view/CommonRewardView";
import { CommonModuleEventType } from "../../common/types/CommonModuleEventType";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";
import { Act2DataType, Act2ConfigType } from "../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import ActViewZCMrollingDigit from "../view/ActViewZCMrollingDigit";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../proxy/proto/ActivityProto";
import { EntityDataParser } from "../../common/entites/EntityDataParser";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameButton } from "../../../extension/game/GameButton";
import { CommonTipsDialog } from "../../common/view/CommonTipsDialog";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { PlayerModule } from "../../player/PlayerModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import ActViewZCMitemCopy from "./ActViewZCMitemCopy";

@RefClass
export class ActViewZCM extends ActivityBasePanel {
    private _buyBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _mask: cc.Node;
    private _maxNum: GameLabel;
    private _vip_text: GameLabel;
    private _num_text_1: GameLabel;
    private _num_text_2: GameLabel;
    private _timeText: GameLabel;
    private _num_list: ActViewZCMrollingDigit;
    private _textBG3: GameButton;
    private _gp_content: ListView;

    private _money: Number;
    private gp_item: any[];

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActViewZCM";
    }

    public init(root: cc.Node): void {
        
        super.init(root);
        this._buyBtn = this.ResBase.getComponent("buyBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._maxNum = this.ResBase.getComponent("maxNum", GameLabel);
        this._vip_text = this.ResBase.getComponent("vip_text", GameLabel);
        this._num_text_1 = this.ResBase.getComponent("num_text_1", GameLabel);
        this._num_text_2 = this.ResBase.getComponent("num_text_2", GameLabel);
        this._timeText = this.ResBase.getComponent("timeText", GameLabel);
        this._num_list = this.ResBase.getComponent("num_list", ActViewZCMrollingDigit);
        this._mask = this.ResBase.getNode("Mask");
        this._textBG3 = this.ResBase.getComponent("textBG3", GameButton);
        this._money = 0;

        this._gp_content = this.ResBase.getComponent("gp_content", ListView);
        this._gp_content.setItemComponent(ActViewZCMitemCopy)
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        let data = this.data
        //当前需求VIP等级
        this._vip_text.string = `VIP${this.info.config[data.drawIndex][0]}`;
        //当前等级需求货币数量
        this._num_text_1.string = this.info.config[data.drawIndex][1];
        //剩余抽取次数
        this._num_text_2.string = `${this.info.config.length - data.drawIndex}/${this.info.config.length}`;
        //最高可获得数量
        this._maxNum.string = this.info.config[data.drawIndex][4];
        //剩余活动时间
        this.decorateTimer(this._timeText)
        //玩家抽取记录
        this.updateContent()
    }

    public addEvents(): void {
        super.addEvents();
        this._buyBtn.addListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._textBG3.addListener(BtnEventType.OnTouchTap, this._onCliclVIP, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
    }

    public removeEvents(): void {
        super.removeEvents();
        this._buyBtn.removeListener(BtnEventType.OnTouchTap, this._onCliclBuyBtn, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._textBG3.addListener(BtnEventType.OnTouchTap, this._onCliclVIP, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
    }

    public commonOperationHandle(source: any, args: any[]) {

        let code = args && args[0][0].code
        if (!code || code != this.code) return
        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]

        //随机到的值
        let num = s2c.clientReward.money[0].num;
        //初始值/上一次随机到的值
        let num1 = this._money;

        this._num_list.init(num, num1, this._num_list.node.children.length, ()=>{
            EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
            this._mask.active = false
        })
        this._money = num;

        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);
    }

    private _onCliclBuyBtn(): void {

        let bol = this.info.config[this.data.drawIndex][0]
        if (bol > (PlayerModule.Ins.playerVip.vipLevel || 0)) {
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, {
                commonTips: i18n`当前次数已用完，是否去提升VIP等级增加次数？`,
                btnStyle: { cancel: CommonTipsDialog.BTN_STYLE.CANCEL, confirm: CommonTipsDialog.BTN_STYLE.CONFIRM },
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        RechargeMgr.Ins.openRechargeView();
                    }
                },
                clickLabAd: (ret) => {
                    ActivityModule.Ins.openViewByCode(EActivityType_Activity_Enum.WholeLifeCard);
                }
            })
        }else{
            this._mask.active = true

            ActivityModule.Ins.doCommonOperation({
                code: EActivityType_Activity_Enum.LuckyCat,
                jsonArgs: null,
            })
    
            setTimeout(()=>{
                this._mask.active = false
            }, 2000);
        }
    }

    private _onClickHelpBtn(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.LuckyCat,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onCliclVIP(): void {
        RechargeMgr.Ins.openRechargeView();
    }

    protected onClose(): void {
        super.onClose();
    }

    private updateContent() {
        let dataList = [];
        for (let i = 0; i < this.data.drawIndex; i++) {
            console.log(this.data.drawRecords);

            dataList.push({
                lb_name: PlayerModule.Ins.playerInfo.name,
                lb_num: this.data.drawRecords[i][0][2],
            })
        }
        this._gp_content.dataProvider = dataList;
    }
}

export function updateNum(num: number) {
    throw new Error("Function not implemented.");
}
