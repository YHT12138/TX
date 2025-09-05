/*
 * @Author: yg
 * @Date: 2023/08/04
 * @Description: 角斗场选择英雄界面
 */

import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirSelectHeroViewHeroItem } from "../items/AbattoirSelectHeroViewHeroItem";
import { AbattoirModuleEventType } from "../types/AbattoirModuleEventType";

export interface IAbattoirSelectHeroViewData {
    
}

@RefClass
export class AbattoirSelectHeroView extends BaseView {
    private _hero1: AbattoirSelectHeroViewHeroItem;
    private _hero2: AbattoirSelectHeroViewHeroItem;
    private _hero3: AbattoirSelectHeroViewHeroItem;
    private _refreshBtn: CommonButtonComponent;
    private _confirmBtn: CommonButtonComponent;
    private _refreshTimeTxt: GameLabel;
    private _confirmEffect: GameSpine;
    private _chooseEffect: GameSpine;
    private _closeBtn: GameButton;

    private _curIndex = 1;
    private _callChoose: boolean = false;
    private _callRefresh: boolean = false;

    private _hideTimer: number;

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirSelectHeroView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._hero1 = this.ResBase.getComponent("hero1", AbattoirSelectHeroViewHeroItem);
        this._hero2 = this.ResBase.getComponent("hero2", AbattoirSelectHeroViewHeroItem);
        this._hero3 = this.ResBase.getComponent("hero3", AbattoirSelectHeroViewHeroItem);
        this._refreshBtn = this.ResBase.getComponent("refreshBtn", CommonButtonComponent);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
        this._refreshTimeTxt = this.ResBase.getComponent("refreshTimeTxt", GameLabel);
        this._confirmEffect = this.ResBase.getComponent("confirmEffect", GameSpine);
        this._chooseEffect = this.ResBase.getComponent("chooseEffect", GameSpine);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        this._refreshBtn.addListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onCloseBtnClick, this);

        AbattoirModule.Ins.addListener(AbattoirModuleEventType.ChanllengeInfoUpdate, this._onChallengeInfoUpdata, this);
        AbattoirModule.Ins.addListener(AbattoirModuleEventType.ChoseHeroRResponse, this._onChoseHeroRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._refreshBtn.removeListener(BtnEventType.OnTouchTap, this._onRefreshBtnClick, this);
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onCloseBtnClick, this);

        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.ChanllengeInfoUpdate, this._onChallengeInfoUpdata, this);
        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.ChoseHeroRResponse, this._onChoseHeroRResponse, this);
    }

    public updateView(arg?: IAbattoirSelectHeroViewData): void {
        super.updateView(arg);

        this._curIndex = 1;
        this._chooseEffect.node.active = true;
        this._confirmEffect.node.active = false;
        this._callChoose = false;
        this._callRefresh = false;
        this._udpateHero();
        this._udpateBtn();
    }

    private _udpateHero(): void {
        if (this._callChoose) return;

        let choseHeroList = AbattoirModule.Ins.challengeInfo?.choseHeroList;
        if (!choseHeroList) return;

        let heroCode = choseHeroList.heroCodes;
        for (let i = 0; i < 3; i++) {
            let code = heroCode.get(i);
            let index = i + 1;
            let item: AbattoirSelectHeroViewHeroItem = this['_hero' + index];
            if (code) {
                item.node.active = true;
                item.data = {
                    code: code,
                    index: index,
                    onTouchNodeClick: this._onTouchNodeClick.bind(this),
                }
                if (this._curIndex == index) {
                    let targetWorldPos = item.node.parent.convertToWorldSpaceAR(item.node.position);
                    let targetLocalPos = this._chooseEffect.node.parent.convertToNodeSpaceAR(targetWorldPos);
                    this._chooseEffect.node.setPosition(targetLocalPos);
                }
            } else {
                item.node.active = false;
            }
        }
    }

    private _udpateBtn(): void {
        let refreshCount = AbattoirModule.Ins.challengeInfo?.choseHeroList?.refreshCount ?? 0;
        this._refreshTimeTxt.string = `${refreshCount}/1`;
        this._refreshBtn.color = refreshCount > 0 ? BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
    }

    private _onTouchNodeClick(index: number): void {
        this._curIndex = index;
        this._udpateHero();
    }

    private _onChallengeInfoUpdata(): void {
        this._udpateHero();
        this._udpateBtn();
        this._callRefresh = false;
    }

    private _onChoseHeroRResponse(target: AbattoirModule, args: any[]): void {
        let index: number = args[0];
        if (index) {
            this._chooseEffect.node.active = false;
            this._confirmEffect.node.active = true;
            let item: AbattoirSelectHeroViewHeroItem = this['_hero' + index];
            let targetWorldPos = item.node.parent.convertToWorldSpaceAR(item.node.position);
            let targetLocalPos = this._confirmEffect.node.parent.convertToNodeSpaceAR(targetWorldPos);
            this._confirmEffect.node.setPosition(targetLocalPos);
            this._clearTimer();
            item.node.active = true;
            this._confirmEffect.setStartListener(() => {
                this._confirmEffect.setStartListener(null);
                this._hideTimer = TimeMgr.Ins.callLater(1, () => {
                    item.node.active = false;
                })
            })
            this._confirmEffect.setCompleteListener(() => {
                this._confirmEffect.setCompleteListener(null);
                this.close();
            });
            this._confirmEffect.play('ui_yxxs', false, true);
        }
    }

    private _onRefreshBtnClick(): void {
        if (this._callRefresh) return;

        let refreshCount = AbattoirModule.Ins.challengeInfo?.choseHeroList?.refreshCount ?? 0;
        if (refreshCount <= 0) {
            PopMgr.Ins.show(`无刷新次数`);
            return;
        }

        let param: ICommonTipsDialogData = {
            commonTips: "确定刷新可选队士列表？（仅有一次刷新机会）",
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                    this._callRefresh = true;
                    AbattoirProxy.Ins.RefreshChoseHeroListRequest({ code: AbattoirModule.Ins.AbattoirActCode });
                }
            },
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
    }

    private _onConfirmBtnClick(): void {
        if(this._curIndex && !this._callChoose) {
            let indexes = new List<number>(this._curIndex);
            AbattoirProxy.Ins.ChoseHeroRequest({ code: AbattoirModule.Ins.AbattoirActCode, indexes: indexes }, [this._curIndex]);
            this._callChoose = true;
        }
    }

    private _clearTimer(): void {
        if (this._hideTimer) {
            TimeMgr.Ins.remove(this._hideTimer);
            this._hideTimer = 0;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clearTimer();
        this._confirmEffect.setCompleteListener(null);
    }

    private _onCloseBtnClick(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Risk, true);
        this.close();
    }
}