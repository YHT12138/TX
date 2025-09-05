import { IListItem, ListView } from "../../component/ui/list/ListView";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { GameHallModule } from "./GameHallModule";
import { GameHallRewardItemStatus } from "./GameHallRewardView";
import { MiniGameRankRewardItemCompData } from "./MiniGameRankRewardItemComp";
import { MiniGameRankView, MiniGameRankViewData } from "./MiniGameRankView";

const { ccclass, property } = cc._decorator;

export interface GameHallRewardItemCompData {
    /**标题 */
    title: string,
    /**奖励 */
    rewards: number[][],
    /**状态 */
    status: GameHallRewardItemStatus,
    /**小游戏类型 */
    gameType: number,
    /**当前关卡 */
    level: number
}


@ccclass
export class GameHallRewardItemComp extends BaseComponent implements IListItem {
    @property(CommonButtonComponent)
    startBtn: CommonButtonComponent = undefined

    @property(cc.Label)
    title: cc.Label = undefined

    @property(ListView)
    rewardList: ListView = undefined

    @property(GameButton)
    rankBtn: GameButton = undefined



    public index: number;
    private _data: GameHallRewardItemCompData = undefined
    get data() {
        return this._data
    }
    set data(value: GameHallRewardItemCompData) {
        this._data = value
        this.title.string = this._data.title;
        this.title.node.y=61
        let dataList: MiniGameRankRewardItemCompData[] = []
        this._data.rewards.forEach((info) => {
            let a: IEntityData = {
                type: info[0],
                code: info[1],
                num: info[2],
            }
            let b: MiniGameRankRewardItemCompData = {
                itemInfo: a,
                isPass: value.status == GameHallRewardItemStatus.Pass
            }
            dataList.push(b)
        })
        this.rewardList.dataProvider = dataList
        if (this._data.status == GameHallRewardItemStatus.CanPlay) {
            this.startBtn.string = '开始关卡'
            this.startBtn.color = BTN_COLOR.YELLOW
            this.rankBtn.node.active = true
        }
        else if (this._data.status == GameHallRewardItemStatus.Pass) {
            this.startBtn.string = '开始关卡'
            this.startBtn.color = BTN_COLOR.YELLOW
            this.rankBtn.node.active = true
        }
        else if (this._data.status == GameHallRewardItemStatus.lock) {
            this.startBtn.string = '暂未解锁'
            this.startBtn.color = BTN_COLOR.GRAY
            this.rankBtn.node.active = false

        }

    }

    protected onEnable(): void {
        this.startBtn.addListener(BtnEventType.OnTouchEnd, this.openGameView, this)
        this.rankBtn.addListener(BtnEventType.OnTouchEnd, this.openRankView, this)
    }

    protected onDisable(): void {
        this.startBtn.removeListener(BtnEventType.OnTouchEnd, this.openGameView, this)
        this.rankBtn.removeListener(BtnEventType.OnTouchEnd, this.openRankView, this)

    }

    private openRankView() {
        let data: MiniGameRankViewData = {
            type: this._data.gameType,
            level: this._data.level
        }
        UIMgr.Ins.open(MiniGameRankView, UILayerType.View, data)
    }

    private openGameView() {
        if (this._data.status != GameHallRewardItemStatus.lock) {
            GameHallModule.Ins.openMiniGameViewByTypeAndLevel(this._data.gameType, this._data.level)
        }
    }
}