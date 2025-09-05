/*
 * @Author: yg
 * @Date: 2023/06/02
 * @Description: 堡垒战战场内排行榜界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GetRankInfoR_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { RankingType_Ranking_Enum } from "../../../proxy/proto/RankingProto";
import { GuildModule } from "../../guild/GuildModule";
import { PlayerModule } from "../../player/PlayerModule";
import { RankAndRewardConfig } from "../../rank/types/RankEnumType";
import { GuildFortressModule } from "../GuildFortressModule";
import { GuildFortressRankViewRankItem, IGuildFortressRankViewRankItemData } from "../items/GuildFortressRankViewRankItem";
import { GuildFortressModuleEventType } from "../types/GuildFortressModuleEventType";

@RefClass
export class GuildFortressRankView extends BaseView {
    private _title: GameLabel;
    private _rankList: ScrollerListComponent<IGuildFortressRankViewRankItemData>;
    private _selfRank: GuildFortressRankViewRankItem;

    private _parma: RankAndRewardConfig;

    public constructor() {
        super();
        this.skinName = "guildFortress/prefabs/guildFortressRankView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._title = this.ResBase.getComponent("title", GameLabel);
        this._rankList = this.ResBase.getComponent("rankList", ScrollerListComponent);
        this._rankList.setItemComponent(GuildFortressRankViewRankItem);
        this._selfRank = this.ResBase.getComponent("selfRank", GuildFortressRankViewRankItem);
    }

    protected addEvents(): void {
        super.addEvents();
        GuildFortressModule.Ins.addListener(GuildFortressModuleEventType.GuildFortressRankDataReturn, this._onGuildFortressRankDataReturn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        GuildFortressModule.Ins.removeListener(GuildFortressModuleEventType.GuildFortressRankDataReturn, this._onGuildFortressRankDataReturn, this);
    }

    public updateView(arg?: RankAndRewardConfig): void {
        super.updateView(arg);
        if (!arg) return;
        this._parma = arg;

        this._updateRankList();
        this._title.string = this._parma.titleStr ?? '排行';
        GuildFortressModule.Ins.getGuildFortessRankData(0, this._parma.rankType, 0);
    }

    private _updateRankList(s2c?: GetRankInfoR_GuildFortress_S2C): void {
        let guildRankTypes = [
            RankingType_Ranking_Enum.RankingTypeGuildFortressGuild,
            RankingType_Ranking_Enum.RankingTypeGuildFortressGuild2,
            RankingType_Ranking_Enum.RankingTypeGuildFortressMonthGuild,
        ];
        let isGuild = guildRankTypes.includes(this._parma.rankType);
        if (s2c) {
            let listData: IGuildFortressRankViewRankItemData[] = [];
            s2c.ranks?.forEach?.((rank) => {
                listData.push({ rankInfo: rank, isGuild: isGuild });
            })
            this._rankList.dataProvider = listData;

            let myRanks = s2c.myRanks;
            if (myRanks?.rank == 0) {
                // 后端在排行为0的时候不给数据，这里自己获取下
                if (isGuild) {
                    let guildInfo = GuildFortressModule.Ins.curFightRegisterGuildList.filter((guildInfo) => guildInfo.id == myRanks.id).get(0);
                    if (guildInfo) {
                        myRanks.avatar = guildInfo.avatar;
                        myRanks.name = guildInfo.name;
                        myRanks.serverId = guildInfo.serverId;
                        myRanks.icon = guildInfo.icon;
                        myRanks.fightCap = guildInfo.fightCap;
                    }
                } else {
                    let playerInfo = PlayerModule.Ins.playerInfo;
                    myRanks.id = playerInfo.playerId;
                    myRanks.avatar = playerInfo.avatar;
                    myRanks.name = playerInfo.name;
                    myRanks.serverId = 0;
                    myRanks.fightCap = playerInfo.fightCap;
                }
            }
            this._selfRank.data = {
                rankInfo: myRanks,
                isGuild: isGuild
            }
        } else {
            this._rankList.dataProvider = [];
            if (isGuild) {
                let myGuild = GuildModule.Ins.playerGuildDetail;
                if (myGuild) {
                    let guild = myGuild.guild;
                    let myData: IGuildFortressRankViewRankItemData = {
                        rankInfo: {
                            rank: 0,
                            id: guild.id,
                            score: 0,
                            avatar: guild.avatar,
                            name: guild.name,
                            serverId: guild.serverId,
                            icon: guild.icon,
                            fightCap: guild.fightCap
                        },
                        isGuild: isGuild,
                    }
                    this._selfRank.data = myData;
                }
            } else {
                let playerInfo = PlayerModule.Ins.playerInfo;
                if (playerInfo) {
                    let myData: IGuildFortressRankViewRankItemData = {
                        rankInfo: {
                            rank: 0,
                            id: playerInfo.playerId,
                            score: 0,
                            avatar: playerInfo.avatar,
                            name: playerInfo.name,
                            serverId: 0,
                            icon: '',
                            fightCap: playerInfo.fightCap
                        },
                        isGuild: isGuild,
                    }
                    this._selfRank.data = myData;
                }
            }
        }
    }

    private _onGuildFortressRankDataReturn(target: GuildFortressModule, args: any[]): void {
        if (!args) return;

        let gameId: number = args[0];
        let rankType: RankingType_Ranking_Enum = args[1];
        if (gameId == 0 && rankType == this._parma.rankType) {
            let s2c: GetRankInfoR_GuildFortress_S2C = args[2];
            this._updateRankList(s2c);
        }
    }
}