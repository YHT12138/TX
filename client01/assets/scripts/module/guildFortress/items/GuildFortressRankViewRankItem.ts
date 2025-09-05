/*
 * @Author: yg
 * @Date: 2023/06/02
 * @Description: 堡垒战排行榜界面排行item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RankInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

const Rank2Img = {
    1: "phb_img_diyiming",
    2: "phb_img_dierming",
    3: "phb_img_disanming",
};

export interface IGuildFortressRankViewRankItemData {
    rankInfo: RankInfo_GuildFortress_S2C;
    isGuild: boolean;
}

@ccclass
export class GuildFortressRankViewRankItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    public rankTxt: cc.Label = undefined;
    @property(cc.Label)
    public noRankTxt?: cc.Label = undefined;
    @property(cc.Node)
    public playerHead: cc.Node = undefined;
    @property(GameSprite)
    public guild_bg: GameSprite = undefined;
    @property(GameSprite)
    public guild_avatar: GameSprite = undefined;
    @property(cc.Label)
    public nameTxt: cc.Label = undefined;
    @property(cc.Label)
    public playerScore: cc.Label = undefined;
    @property(cc.Label)
    public guildScore: cc.Label = undefined;
    @property(cc.Label)
    public guildServer: cc.Label = undefined;
    @property(cc.Label)
    public guildFight: cc.Label = undefined;
    @property(GameSprite)
    public headFrame: GameSprite = undefined;
    @property(GameSprite)
    public rankImg: GameSprite = undefined;
    @property(cc.Node)
    public playerInfoGp: cc.Node = undefined;
    @property(cc.Node)
    public guildInfoGp: cc.Node = undefined;

    private _playerHeadItem: PlayerHeadDataComponent;


    public index: number;
    private _data: IGuildFortressRankViewRankItemData;

    public get data(): IGuildFortressRankViewRankItemData {
        return this._data;
    }

    public set data(data: IGuildFortressRankViewRankItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressRankViewRankItemData): void {
        if (!data) return;
        this._data = data;

        let rankInfo = data.rankInfo;
        if (rankInfo) {
            this.nameTxt.string = rankInfo.name;
            if (data.isGuild) {
                this.guildInfoGp.active = true;
                this.playerInfoGp.active = false;

                this.guild_bg.source = `guild/ui/guild/${rankInfo.icon}`;
                this.guild_avatar.source = `guild/ui/guild/${rankInfo.avatar}`;
                this.guildServer.string = i18n`[${rankInfo.serverId}服]`;
                this.guildFight.string = `战力：${NumberFormatUtils.formatNumStyle1(rankInfo.fightCap)}`;
                this.guildScore.string = (rankInfo.score ?? 0).toString();
            } else {
                this.guildInfoGp.active = false;
                this.playerInfoGp.active = true;

                if (!this._playerHeadItem) {
                    this._playerHeadItem = this.playerHead.getComponent(PlayerHeadDataComponent);
                }
                this._playerHeadItem.data = { playerId: rankInfo.id };
                this.playerScore.string = (rankInfo.score ?? 0).toString();
            }


            if (rankInfo.rank > 0) {
                if (rankInfo.rank < 4) {
                    this.rankImg.node.active = true;
                    this.headFrame.node.active = false;
                    this.rankTxt.node.active = false;
                    this.rankImg.source = `resources/ui/common/common/${Rank2Img[rankInfo.rank]}`;
                    this.headFrame.source = `resources/ui/common/common/phb_img_txk${rankInfo.rank}`;
                } else {
                    this.rankImg.node.active = false;
                    this.headFrame.node.active = false;
                    this.rankTxt.node.active = true;
                    this.rankTxt.string = rankInfo.rank.toString();
                }
                if (this.noRankTxt) this.noRankTxt.node.active = false;
            } else {
                // 没有排名
                this.rankImg.node.active = false;
                this.headFrame.node.active = false;
                this.rankTxt.node.active = false;
                if (this.noRankTxt) this.noRankTxt.node.active = true;
            }

            this.headFrame.node.active = false;

        }
    }
}