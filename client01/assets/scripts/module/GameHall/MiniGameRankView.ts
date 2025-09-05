import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { EMiniGameType_Common_Enum } from "../../proxy/proto/CommonProto";
import { RankInfo_MiniGame_S2C } from "../../proxy/proto/MiniGameProto";
import { MiniGameProxy } from "../../proxy/proxy/MiniGameProxy";
import { PlayerModule } from "../player/PlayerModule";
import { GameHallModule, GameHallModuleEventType } from "./GameHallModule";
import { MiniGameRankItemData, MiniGameRankItem } from "./MiniGameRankItem";



export interface MiniGameRankViewData {
    type: EMiniGameType_Common_Enum,
    level: number
}


@RefClass
export class MiniGameRankView extends BasePanel {
    private _content: ScrollerListComponent<MiniGameRankItemData>;

    private _selfRank: MiniGameRankItem;
    private _backBtn: GameButton;

    private _level: number = undefined
    private _type: number = undefined

    public constructor() {
        super();
        this.skinName = 'GameHall/prefabs/MiniGameRankView'
    }

    public init(root: cc.Node) {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(MiniGameRankItem);
        this._selfRank = this.ResBase.getComponent("selfRank", MiniGameRankItem);
        this._backBtn = this.ResBase.getComponent("backBtn", GameButton);

    }

    public initRunData(args: MiniGameRankViewData): void {
        if (!args) return;
        this._type = args.type;
        this._level = args.level
        MiniGameProxy.Ins.GetRankListRequest({ type: this._type, level: this._level })
    }


    protected addEvents(): void {
        GameHallModule.Ins.addListener(GameHallModuleEventType.RankInfoUpdate, this._rankUpdate, this)
        this._backBtn.addListener(BtnEventType.OnTouchEnd, this.close, this)
    }

    protected removeEvents(): void {
        GameHallModule.Ins.removeListener(GameHallModuleEventType.RankInfoUpdate, this._rankUpdate, this)
        this._backBtn.removeListener(BtnEventType.OnTouchEnd, this.close, this)

    }

    private _rankUpdate(args, args1) {
        let dataList: MiniGameRankItemData[] = []

        let selfData: MiniGameRankItemData = {
            isSelf: true,
            info: undefined,
            level: this._level,
            type: this._type
        }

        if (args1 && args1[0]) {
            let dataProxy: List<RankInfo_MiniGame_S2C> = args1[0];
            let myId = PlayerModule.Ins.playerInfo.playerId
            dataProxy.forEach((value) => {
                let data: MiniGameRankItemData = {
                    info: value,
                    isSelf: false,
                    level: this._level,
                    type: this._type
                }
                if (!selfData.info && value.info.playerId == myId) {
                    selfData.info = value
                }
                dataList.push(data)
            })
        }
        this._content.dataProvider = dataList
        this._selfRank.data = selfData
    }



}
