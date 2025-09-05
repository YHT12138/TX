import { SummonerTitleLO } from "../../../config/SummonerTitleLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { OtherPlayerInfoPanel } from "../../player/OtherPlayerInfoPanel";
import { PlayerInfoPanel } from "../../player/PlayerInfoPanel";
import { PlayerModule } from "../../player/PlayerModule";
import { TittleItemComp } from "../../summoner/components/TittleItemComp";
import { SummonerUtils } from "../../summoner/utils/SummonerUtils";

const { ccclass, property } = cc._decorator;

export interface HighPVPHistoryRankItemCompData {
    playerInfo: BaseInfo_GameDef_S2C;
    /**是否被点赞过 */
    isAdd?: boolean,
    /**点击函数 */
    clickFun?(data: HighPVPHistoryRankItemCompData): void,
    /**点赞次数 */
    addNum?: number,

    /**排名 */
    rank: number

    /**属于哪个赛季 */
    seaNum: number

    isShowAddBtn: boolean
}

@ccclass
export class HighPVPHistoryRankItemComp extends BaseComponent {

    @property(GameSpine)
    public playerModel: GameSpine = undefined;

    @property(cc.Label)
    public playerName: cc.Label = undefined;

    @property(cc.Node)
    public touchNode: cc.Node = undefined;

    @property(cc.Label)
    public addLb: cc.Label = undefined;

    @property(GameSprite)
    public addImg: GameSprite = undefined;

    @property(cc.Node)
    public tittleNode: cc.Node = undefined;

    private _data: HighPVPHistoryRankItemCompData;

    public get data(): HighPVPHistoryRankItemCompData {
        return this._data;
    }

    public set data(data: HighPVPHistoryRankItemCompData) {
        this._data = data
        this.playerModel.node.y = -80
        this.playerModel.node.parent.active = true;
        this.playerName.string = data.playerInfo.name;
        this.addLb.string = String(data.addNum)

        if (this._data.isAdd) {
            this.addImg.source = 'highPVP/ui/auto/pw_img_dianzan1'
        }
        else {
            this.addImg.source = 'highPVP/ui/auto/pw_img_dianzan2'
        }

        this.playerModel.qualityLevel = SummonerUtils.getSummonerModelQuality();
        this.playerModel.play(ROLE_ACTION.DJ, true);
        let dermaCode = data.playerInfo.dermaCode ?? 0;
        this.playerModel.source = SummonerUtils.getSummonerSkinPath(dermaCode);

        if (data.playerInfo.titleCode) {
            let config = SummonerTitleLO.get(data.playerInfo.titleCode)
            if (config) {
                this.tittleNode.active = true
                this.tittleNode.scale = 0.8
                this.tittleNode.setPosition(0, 0)
                this.tittleNode.getComponent(TittleItemComp).setConfig(config)
            }
            else {
                this.tittleNode.active = false
            }
        }
        else {
            this.tittleNode.active = false
        }
        if (this._data.isShowAddBtn) {
            this.addImg.node.parent.active = true;
            // this.addLb.node.parent.active = true;
        }
        else {
            this.addImg.node.parent.active = false;
            // this.addLb.node.parent.active = false;
        }
    }

    /**设置空状态 */
    public setEmptyInfo() {
        this.playerModel.node.parent.active = false;
        this.playerName.string = i18n('虚位以待');
    }

    private _click() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data)
        }
    }

    protected onEnable(): void {
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._openDetail, this)
        this.addImg.node.on(cc.Node.EventType.TOUCH_END, this._click, this)
    }
    protected onDisable(): void {
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._openDetail, this)
        this.addImg.node.off(cc.Node.EventType.TOUCH_END, this._click, this)

    }
    private _blockArrest: boolean = true;

    /**打开玩家详情界面时禁止抓捕为仆从的提示语 */
    public blockArrestTips: string = '无法抓捕仆从';
    private _openDetail() {
        let id = this.data?.playerInfo.playerId
        if (id) {
            if (id != PlayerModule.Ins.playerInfo.playerId) {
                JumpMgr.Ins.jumpTo(OtherPlayerInfoPanel, { playerId: id, blockArrest: this._blockArrest, blockArrestTips: this.blockArrestTips })
            } else {
                JumpMgr.Ins.jumpTo(PlayerInfoPanel)
            }
        }
    }
}