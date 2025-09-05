
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { MinigameLO } from "../../config/MinigameLO";

import { ConstListRender } from "../../core/render/ConstListRender";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { EMiniGameType_Common_Enum } from "../../proxy/proto/CommonProto";
import { GameHallEntranceConfig, GameHallEntranceConfigData } from "./GameHallEntranceConfig";
import { GameHallModule, GameHallModuleEventType } from "./GameHallModule";
import { GameHallRewardItemComp, GameHallRewardItemCompData } from "./GameHallRewardItemComp";

export enum GameHallRewardItemStatus {
    /**锁定 */
    lock = 1,
    /**可玩 */
    CanPlay = 2,
    /**已通过 */
    Pass = 3 //
}

@RefClass
export class GameHallRewardView extends BasePanel {

    private _scrollView: ScrollerListComponent<GameHallRewardItemCompData>;
    private _backBtn: GameButton;
   
    // private btn_rank: GameButton;
    private label_info: cc.Label;
    private label_name: cc.Label;
    private _banner: GameSprite;

    private _config: GameHallEntranceConfigData = undefined

    constructor() {
        super();
        this.skinName = 'GameHall/prefabs/GameHallRewardView'
    }

    public init(root: cc.Node) {
        super.init(root);

        // this.btn_rank = this.ResBase.getComponent("btnRank", GameButton);
        this.label_info = this.ResBase.getComponent("label_info", cc.Label);
        this.label_name = this.ResBase.getComponent("label_name", cc.Label);
        this._scrollView = this.ResBase.getComponent("scollview", ScrollerListComponent);
        this._scrollView.content.addComponent(ConstListRender)
        this._scrollView.setItemComponent(GameHallRewardItemComp)
        this._banner = this.ResBase.getComponent("banner", GameSprite);
       
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);
    }

    protected addEvents(): void {
        // this.btn_rank.addListener(BtnEventType.OnTouchEnd, this._openRankView, this)
        this._backBtn.addListener(BtnEventType.OnTouchEnd,this.close,this)

        GameHallModule.Ins.addListener(GameHallModuleEventType.DataUpdate, this._passCallBack, this)
    }

    protected removeEvents(): void {
        // this.btn_rank.removeListener(BtnEventType.OnTouchEnd, this._openRankView, this)
        this._backBtn.removeListener(BtnEventType.OnTouchEnd,this.close,this)

        GameHallModule.Ins.removeListener(GameHallModuleEventType.DataUpdate, this._passCallBack, this)
    }

    // private _openRankView() {
    //     UIMgr.Ins.open(MiniGameRankView, UILayerType.View, this._config.miniGameType)
    // }

    public updateView(args: EMiniGameType_Common_Enum): void {
        if (!args) return
        let config = GameHallEntranceConfig[args]
        if (!config) return
        this._config = config
        this._updateBaseInfo()
        this._updateDataInfo()
    }


    private _updateBaseInfo() {
        this.label_name.string = this._config.playName
        this._banner.source = this._config.bannerIcon
    }

    private _updateDataInfo() {
        let max = GameHallModule.Ins.getMaxPassLevelByType(this._config.miniGameType)
        let dataList = this.getGameHallRewardListData(this._config.miniGameType, max)
        this._scrollView.dataProvider = dataList
        this._scrollView.scrollToIndex(max)
        let showMax = max == dataList.length ? max : max + 1
        this.label_info.string = `当前关卡:${showMax}关`
    }

    /**游戏通关 */
    private _passCallBack() {
        let max = GameHallModule.Ins.getMaxPassLevelByType(this._config.miniGameType)
        let next = max + 1;
        //更新当前
        let dataList = this._scrollView.dataProvider
        let data1 = dataList[max - 1]
        data1.status = GameHallRewardItemStatus.Pass
        this._scrollView.updateItem(max - 1, data1)
        //更新下一个
        if (next <= dataList.length) {
            let data2 = dataList[next - 1]
            data2.status = GameHallRewardItemStatus.CanPlay
            this._scrollView.updateItem(next - 1, data2)
        }
        this._scrollView.scrollToIndex(next - 1)
        let showMax = max == dataList.length ? max : max + 1
        this.label_info.string = `当前关卡:${showMax}关`
    }

    private getGameHallRewardListData(gameType: number, max: number): GameHallRewardItemCompData[] {
        let dataList: GameHallRewardItemCompData[] = []
        let store: Dictionary<number, MinigameLO> = new Dictionary()
        MinigameLO.store.foreach((key, val) => {
            if (val.type == gameType) {
                store.setValue(val.level, val)
            }
        })


        if (!store) return dataList

        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            let aLevel = one.level
            let status = GameHallRewardItemStatus.lock
            if (aLevel <= max) {
                status = GameHallRewardItemStatus.Pass
            }
            else if (aLevel - 1 == max) {
                status = GameHallRewardItemStatus.CanPlay
            }


            let rew: number[][] = one.rewards



            let aData: GameHallRewardItemCompData = {
                title: `突破第${aLevel}关`,
                rewards: rew,
                status: status,
                gameType: gameType,
                level: aLevel
            }
            dataList.push(aData)
        }
        return dataList
    }

}
