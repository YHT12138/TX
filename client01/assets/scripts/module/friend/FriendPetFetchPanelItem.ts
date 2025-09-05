import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { NumberFormatUtils } from "../../core/utils/NumberFormatUtils";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { FriendProxy } from "../../proxy/proxy/FriendProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { PlayerHeadDataComponent } from "../player/PlayerHeadDataComponent";
import { PlayerModule } from "../player/PlayerModule";
import { FriendModule } from "./FriendModule";
import { FriendPetFetchPanel } from "./FriendPetFetchPanel";
import { FriendView } from "./FriendView";
import { FriendViewItemData } from "./FriendViewItemComponent";


const { ccclass, property } = cc._decorator;


@ccclass
export class FriendPetFetchPanelItem extends ListItemRenderComponent<FriendViewItemData>{
    @property(cc.Label)
    public lb_name: cc.Label = undefined;
    @property(cc.Label)
    public lb_fightCap: cc.Label = undefined;
    @property(cc.Label)
    public lb_online: cc.Label = undefined;
    @property(cc.Label)
    public lb_risk: cc.Label = undefined;
    @property(cc.Node)
    public playerHeadNode: cc.Node = undefined;
    @property(CommonButtonComponent)
    public btn_conquer: CommonButtonComponent = undefined;

    public playerHead: PlayerHeadDataComponent = undefined;
    protected start(): void {
        if (this._data)
            this.dataChanged()
        this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent)
    }


    onEnable(): void {
        this.btn_conquer.addListener(BtnEventType.OnTouchTap, this._onBtnConquerTap, this)
    }


    onDisable(): void {
        this.btn_conquer.removeListener(BtnEventType.OnTouchTap, this._onBtnConquerTap, this)
    }

    dataCahanged() {
        if (!this.playerHead)
            this.playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent)

        this.updateBase()
    }

    updateBase() {
        this.playerHead.data = { baseInfo: this.data.vo.baseInfo }
        this.lb_name.string = this.data.vo.baseInfo.name
        let leaveTime = this.data.vo.baseInfo.offlineTime || 0
        let passTime = TimerManager.Ins.getServerTime() - leaveTime
        if (passTime > 0 && leaveTime != 0 && this.data.vo.baseInfo.playerId != PlayerModule.Ins.playerInfo.playerId) {
            this.lb_online.string = TimerManager.Ins.getFormatBySecond2(passTime)
        } else {
            this.lb_online.string = i18n`在线`
        }
        this.lb_fightCap.string = i18n`` + NumberFormatUtils.formatNumStyle1(this.data.vo.baseInfo.fightCap)
        this.lb_risk.string = i18n`关卡:${this.data.vo.baseInfo.riskLayer}`
    }

    private _onBtnConquerTap() {
        if (this.data && this.data.vo.baseInfo && this.data.vo.baseInfo.playerId) {
            FriendProxy.Ins.ChalPetPlayerRequest({ playerId: this.data.vo.baseInfo.playerId }, [])
            // UIMgr.Ins.close(FriendView)
            UIMgr.Ins.close(FriendPetFetchPanel)
        }
    }

    onUpdateComponentDone(keys: string[] = []) {
        this.dataCahanged()
    }
}
