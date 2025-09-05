/*
 * @Author: yg
 * @Date: 2023/08/04
 * @Description: 角斗场结算界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { ActivityModule } from "../../activity/ActivityModule";
import { Act382ConfigType } from "../../activity/types/ActivityClientEnum";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirStatus } from "../types/AbattoirEnum";

export interface IAbattoirAccountHeroViewData {
    
}

@RefClass
export class AbattoirAccountView extends BasePanel {
    private _winTxt: GameLabel;
    private _rewardList: ListView;

    private _needAccount: boolean;

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirAccountView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._winTxt = this.ResBase.getComponent("winTxt", GameLabel);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: IAbattoirAccountHeroViewData): void {
        super.updateView(arg);

        let statusInfo = AbattoirModule.Ins.caculateStatus();
        this._needAccount = statusInfo.status == AbattoirStatus.Account;

        let actCode = AbattoirModule.Ins.AbattoirActCode;
        let config: Act382ConfigType = ActivityModule.Ins.getInfo(actCode)?.config;
        let winCount = AbattoirModule.Ins.challengeInfo?.winCount ?? 0;
        this._winTxt.string = winCount.toString();

        let rewards: number[][] = [];
        if (config) {
            rewards = config.t_const.accountRewards[winCount];
        }
        this._rewardList.dataProvider = GeneralConfig.convertRewardList(rewards ?? []);
    }

    protected onClose(): void {
        super.onClose();
        if (this._needAccount) {
            AbattoirProxy.Ins.AccountAbattoirRequest({ code: AbattoirModule.Ins.AbattoirActCode });
            this._needAccount = false;
        }
    }
}