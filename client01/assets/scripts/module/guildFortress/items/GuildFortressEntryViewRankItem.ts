/*
 * @Author: yg
 * @Date: 2023/05/24
 * @Description: 堡垒战报名界面排行item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { RankInfo_GuildFortress_S2C } from "../../../proxy/proto/GuildFortressProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildDetailView, IGuildDetailViewData } from "../../guild/GuildDetailView";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";
import { GuildForTressGuildWarReportView } from "../views/GuildFortressGuildWarReportView";

const { ccclass, property } = cc._decorator;

const Rank2Img = {
	1: "phb_img_diyiming",
	2: "phb_img_dierming",
	3: "phb_img_disanming",
};

export interface IGuildFortressEntryViewRankItemData {
    rankInfo: RankInfo_GuildFortress_S2C;
    isGuild: boolean;
    isSelf: boolean;
    gameId: number;
    showDetailBtn?: boolean;
    noRankTxt?: string;
}

@ccclass
export class GuildFortressEntryViewRankItem extends BaseComponent implements IListItem {
    @property(GameSprite)
	public guild_bg: GameSprite = undefined;
	@property(GameSprite)
	public guild_avatar: GameSprite = undefined;
    @property(cc.Label)
    public nameTxt: cc.Label = undefined;
    @property(cc.Label)
	public serverTxt: cc.Label = undefined;
    @property(cc.Label)
    public scoreTxt: cc.Label = undefined;
    @property(GameSprite)
	public rankImg: GameSprite = undefined;
    @property(GameSprite)
	public headFrame: GameSprite = undefined;
    @property(cc.Label)
	public rankTxt: cc.Label = undefined;
    @property(cc.Node)
	public guildHeadNode: cc.Node = undefined;
    @property(cc.Node)
	public playerHead: cc.Node = undefined;
    @property(cc.Label)
	public noRankTxt: cc.Label = undefined;
    @property(CommonButtonComponent)
	public detailBtn: CommonButtonComponent = undefined;

    private _playerHeadItem: PlayerHeadDataComponent;

    public index: number;
    private _data: IGuildFortressEntryViewRankItemData;

    public get data(): IGuildFortressEntryViewRankItemData {
        return this._data;
    }

    public set data(data: IGuildFortressEntryViewRankItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressEntryViewRankItemData): void {
        if (!data) return;
        this._data = data;

        let rankInfo = data.rankInfo;
        if (rankInfo) {
            this.nameTxt.string = rankInfo.name;
            this.serverTxt.string = i18n`[${rankInfo.serverId}服]`;
            this.scoreTxt.string = (rankInfo.score ?? 0).toString();
            if (data.isGuild) {
                this.guildHeadNode.active = true;
                this.playerHead.active = false;

                this.guild_bg.source = `guild/ui/guild/${rankInfo.icon}`;
                this.guild_avatar.source = `guild/ui/guild/${rankInfo.avatar}`;
            } else {
                this.guildHeadNode.active = false;
                this.playerHead.active = true;

                if (!this._playerHeadItem) {
                    this._playerHeadItem = this.playerHead.getComponent(PlayerHeadDataComponent);
                }
                this._playerHeadItem.data = { playerId: rankInfo.id };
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
        } else {
            this.nameTxt.string = '异常数据';
            this.serverTxt.string = '';
            this.scoreTxt.string = '0';
            this.rankImg.node.active = false;
            this.headFrame.node.active = false;
            this.rankTxt.node.active = false;
            if (this.noRankTxt) this.noRankTxt.node.active = true;
        }
        this.headFrame.node.active = false;

        if (this.detailBtn) {
            this.detailBtn.node.active = !!data.showDetailBtn;
        }

        if (this.noRankTxt) this.noRankTxt.string = data.noRankTxt ?? '未上榜';
    }

    public onEnable(): void {
        this.guildHeadNode.on(cc.Node.EventType.TOUCH_END, this._onGuildHeadClick, this);
        if (this.detailBtn) {
            this.detailBtn.addListener(BtnEventType.OnTouchTap, this._onDetailBtnClick, this);
        }
    }

    public onDisable(): void {
        this.guildHeadNode.off(cc.Node.EventType.TOUCH_END, this._onGuildHeadClick, this);
        if (this.detailBtn) {
            this.detailBtn.removeListener(BtnEventType.OnTouchTap, this._onDetailBtnClick, this);
        }
    }

    private _onGuildHeadClick(): void {
        let data = this.data;
        if (data?.isGuild) {
            let guildId = data.rankInfo?.id;
            if (guildId) {
                let param: IGuildDetailViewData = {
                    guildId: guildId
                }
                UIMgr.Ins.open(GuildDetailView, UILayerType.View, param);
            }
        }
    }

    private _onDetailBtnClick(): void {
        if (this.data?.gameId) {
            UIMgr.Ins.open(GuildForTressGuildWarReportView, UILayerType.View, { gameId: this.data.gameId });
        }
    }
}