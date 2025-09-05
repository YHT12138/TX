/*
 * @Author: yg
 * @Date: 2022/04/27
 * @Description: 英雄重生下阵界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameRichText } from "../../../extension/game/GameRichText";
import { CommonButtonComponent } from "../component/CommonButtonComponent";
import { IEntityData } from "../entites/base/IEntityData";

export interface ICommonSellRewardViewData {
    tips: string,
    rewards ?: IEntityData[],
    clickCB: Function,
    source: string,
}

@RefClass
export class CommonSellRewardView extends BasePanel {
    private _rewardList: ListView;
    private _richTips: GameRichText;
    private _putDownBtn: CommonButtonComponent;
    private _rebornBtn: CommonButtonComponent;
    public gp_cb!: cc.Node;
    public cb_tips!: cc.Toggle;

    private _param: ICommonSellRewardViewData;

    public constructor() {
        super();
        this.skinName = ResPathUtils.getPrefabPath("view/common/commonSellRewardView");
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(BaseItem);
        this._putDownBtn = this.ResBase.getComponent("putDownBtn", CommonButtonComponent);
        this._rebornBtn = this.ResBase.getComponent("rebornBtn", CommonButtonComponent);
        this._richTips = this.ResBase.getComponent("lb_tips", GameRichText);
        this.gp_cb = this.ResBase.getNode("gp_cb") as cc.Node;
        this.cb_tips = this.ResBase.getComponent("cb_tips", cc.Toggle) as cc.Toggle;
        this.cb_tips.isChecked = false
    }

    protected addEvents(): void {
        super.addEvents();
        this._putDownBtn.addListener(BtnEventType.OnTouchTap, this._onCancel, this);
        this._rebornBtn.addListener(BtnEventType.OnTouchTap, this._onConfirm, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._putDownBtn.removeListener(BtnEventType.OnTouchTap, this._onCancel, this);
        this._rebornBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirm, this);
    }

    public updateView(arg?: ICommonSellRewardViewData): void {
        super.updateView(arg);
        this._param = arg;
        this._richTips.string = i18n(arg.tips);
        
        if(this._param.rewards && this._param.rewards[0][0]){
            //另外的格式
            let list = [];
            for (let i = 0; i < this._param.rewards.length; i++) {
                const element = this._param.rewards[i];
                list.push({type:element[0], code: element[1], num: element[2]})
            }
            this._rewardList.dataProvider = list;
        }else  if(this._param.rewards && this._param.rewards[0].type){

            this._rewardList.dataProvider = this._param.rewards;   
        }else{
            this._rewardList.dataProvider = [];
        }
    }



    private _onCancel(): void {
        this.onClick(0);
        this.close();
    }

    private _onConfirm(): void {
        this.onClick(1);
        this.close();
    }

    private onClick(type: number): void {
        if (this._param.clickCB) {
            this._param.clickCB({
                type: type
            });
        }
        if (this._param.source != "" && this.cb_tips.isChecked) {
            UserCacheMgr.Ins.saveTodayData(this._param.source, { isSkip: true })
        }
    }

}