import { BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ActivityModule } from "../ActivityModule";
import { Act35CompData, voteState } from "../view/ActView35";

const { ccclass, property } = cc._decorator;
@ccclass
export class ActView35TeamComp extends BaseComponent {
    @property(GameSprite)
    public img_flag: GameSprite = undefined;
    @property(GameLabel)
    public lb_teamName: GameLabel = undefined;
    @property(GameLabel)
    public lb_vote: GameLabel = undefined;
    @property(CommonButtonComponent)
    public buyBtn: CommonButtonComponent = undefined;

    private _data: Act35CompData;
    public index = 0;
    private _dirty = false;

    get data() {
        return this._data;
    }
    set data(data: Act35CompData) {
        this._data = data;
        this._dirty = true;
        this.updateDataChange();
    }

    protected onEnable() {
        this.buyBtn.addListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected onDisable() {
        this.buyBtn.removeListener(BtnEventType.OnTouchTap, this._onBtnTap, this)
    }

    protected update(dt: number) {
        if (this._dirty) {
            this._dirty = false;
            this.updateDataChange();
        }
    }

    updateDataChange() {
        this.img_flag.source = `activity/ui/35/auto/${this.data.src}`;
        this.lb_teamName.string = this.data.des;
        this.lb_vote.string = i18n`${this.data.popularity * 10}人气`;
        this.buyBtn.label.string = i18n("投 票");
        if (this.data.state == voteState.CanVote) {
            this.buyBtn.color = BTN_COLOR.YELLOW
        } else {
            if (this.data.state == voteState.Voted) {
                this.buyBtn.label.string = i18n("已投票");
            }
            this.buyBtn.color = BTN_COLOR.GRAY
        }
    }

    private _onBtnTap() {
        switch (this.data.state) {
            case voteState.CanVote:
                ActivityModule.Ins.doCommonOperation({
                    code: EActivityType_Activity_Enum.FootballQuiz,
                    jsonArgs: JSON.stringify({ id: this.data.id })
                });
                break;
            case voteState.Voted:
                PopMgr.Ins.show(i18n("已投票"));
                break;
            case voteState.TimeOut:
                PopMgr.Ins.show(i18n("当前竞猜已锁定，无法更改"));
                break;
        }
    }
}
