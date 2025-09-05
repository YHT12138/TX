/*
 * @Author: yg
 * @Date: 2023/06/05
 * @Description: 通用公会详情界面玩家item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EGuildPositionType_Guild_Enum } from "../../../proxy/proto/GuildProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

const OfficialImg = {
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter]: "guild/ui/guild/gonghui_img_jb3",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident]: "guild/ui/guild/gonghui_img_jb2",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresident]: "guild/ui/guild/gonghui_img_jb1",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeNone]: "",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary]: "",
};
const OfficialTxt = {
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresbyter]: "长老",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeVicePresident]: "副盟主",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypePresident]: "盟主",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeNone]: "",
    [EGuildPositionType_Guild_Enum.EGuildPositionTypeOridinary]: "",
};
export interface IGuildDetailViewPlayerItemData {
    // 玩家基本信息
    baseInfo?: BaseInfo_GameDef_S2C;

    //optional uint32 position = 2;
    position?: number;
}

@ccclass
export class GuildDetailViewPlayerItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    playerHeadNode: cc.Node = undefined;
    @property(GameSprite)
    offcialImg: GameSprite = undefined;
    @property(cc.Label)
    playerName: cc.Label = undefined;
    @property(cc.Label)
    playerFight: cc.Label = undefined;

    private _playerHead: PlayerHeadDataComponent = undefined;

    public index: number;
    private _data: IGuildDetailViewPlayerItemData;

    public get data(): IGuildDetailViewPlayerItemData {
        return this._data;
    }

    public set data(data: IGuildDetailViewPlayerItemData) {
        this.setData(data);
    }

    public setData(data: IGuildDetailViewPlayerItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._playerHead) {
            this._playerHead = this.playerHeadNode.getComponent(PlayerHeadDataComponent);
        }
        this._playerHead.data = { baseInfo: data.baseInfo };
        this.offcialImg.source = OfficialImg[this.data.position];
        this.playerHeadNode.getChildByName("offcialTxt").getComponent(cc.Label).string = OfficialTxt[this.data.position];
        this.playerFight.string = NumberFormatUtils.formatNumStyle1(this.data.baseInfo.fightCap);
    }
}