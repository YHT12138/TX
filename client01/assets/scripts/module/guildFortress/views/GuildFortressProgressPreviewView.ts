/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒战赛事预览界面
 */

import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { List } from "../../../extension/basecore/List";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GetHistoryWinnersR_GuildFortress_S2C, GuildWinner_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { GuildFortressProxy } from "../../../proxy/proxy/GuildFortressProxy";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";

@RefClass
export class GuildFortressProgressPreviewView extends BasePanel {
    private _ChampionName: GameLabel;
    private _SeasonLb: GameLabel;
    private _NameNodeAll: cc.Node;



    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressProgressPreviewView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._ChampionName = this.ResBase.getComponent("numberName", GameLabel);
        this._SeasonLb = this.ResBase.getComponent("SeasonLb", GameLabel);
        this._NameNodeAll = this.ResBase.getNode("NameNodeAll");

    }

    protected addEvents(): void {
        super.addEvents();
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GetPreViewInfo, this._updateAllName, this)
    }

    protected removeEvents(): void {
        super.removeEvents();
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GetPreViewInfo, this._updateAllName, this)

    }

    public updateView(arg?: any): void {
        super.updateView(arg);
        let curGame = GuildFortressModule.Ins.curGameId;
        this._SeasonLb.string = `S${Math.ceil(curGame / GuildFortressModule.Ins.roundPerSeason)}赛季`;
        GuildFortressProxy.Ins.GetHistoryWinnersRequest({ isMonth: false }, [{ isMonth: false }]);
    }


    private _useName1: string = '虚位以待'
    private _useName2: string = '虚位以待'
    private _useName3: string = '虚位以待'
    private _useName4: string = '虚位以待'
    private _useName5: string = '虚位以待'



    private _updateAllName(arg, args1) {
        let extInfo: { isMonth: boolean } = args1[1];
        if (extInfo?.isMonth) return;
        
        let c: GetHistoryWinnersR_GuildFortress_S2C = args1[0] ?? undefined
        let dic = new Dictionary<number, List<GuildWinner_GuildFortress_S2C>>()
        let gameArr: number[] = []
        if (c && c.winners) {
            c.winners.forEach((value) => {
                let gameId = value.gameId;
                let list = dic.getValue(gameId);
                if (!list) {
                    list = new List<GuildWinner_GuildFortress_S2C>()
                    dic.setValue(gameId, list)
                }
                list.push(value)
                if (!gameArr.includes(gameId)) {
                    gameArr.push(gameId)
                }
            })
        }

        if (gameArr.length > 0) {
            let one = gameArr[0];
            //12345
            let d = Math.floor((one - 1) / 4)
            let min = (d * 4) + 1
            gameArr = []
            for (let i = min; i < min + 4; i++) {
                gameArr.push(i)
            }
        }



        // if (weekArr.length > 1) {
        //     weekArr.sort((a, b) => {
        //         return a - b
        //     })
        // }


        //4个子节点对应四个角
        let originWeek: number = 1
        this._NameNodeAll.children.forEach((value, index) => {
            let lbTitle: GameLabel = value.children[0].getComponent(GameLabel)
            let lbNameAll: GameLabel = value.children[2].getComponent(GameLabel)
            lbTitle.string = `第${NumberFormatUtils.formatToCNNum(originWeek + index)}周`
            this._useName1 = '虚位以待'
            this._useName2 = '虚位以待'
            this._useName3 = '虚位以待'
            this._useName4 = '虚位以待'
            this._useName5 = '虚位以待'
            if (gameArr.length > 0) {
                let curWeek = gameArr[index] ?? undefined
                if (curWeek) {
                    let weekList = dic.getValue(curWeek);
                    if (weekList) {
                        if (weekList.length > 0) {
                            weekList.sort((e, f) => {
                                return e.wafieldId - f.wafieldId
                            })
                        }
                        for (let i = 0; i < 5; i++) {
                            let info = weekList.get(i);
                            if (info) {
                                this[`_useName${i + 1}`] = `【${info.serverId}服】${info.name}`
                            }
                        }
                    }

                }
            }
            lbNameAll.lineHeight = 53
            lbNameAll.node.y = -23
            lbNameAll.string = `${this._useName1}\n${this._useName2}\n${this._useName3}\n${this._useName4}\n${this._useName5}`
        })
    }
}