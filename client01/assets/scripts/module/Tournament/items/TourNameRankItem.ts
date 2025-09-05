import { IListItem } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { CommonRankItem_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";

const { ccclass, property } = cc._decorator;

export interface TourNameRankItemData {
    info: CommonRankItem_GameDef_S2C
}

@ccclass
export class TourNameRankItem extends cc.Component implements IListItem {



    index: number;
    @property(GameSprite)
    public itemBg: GameSprite = undefined;

    @property(GameSprite)
    public playerHead: GameSprite = undefined;
    @property(cc.Label)
    public rankTxt: cc.Label = undefined;

    @property(cc.Label)
    public valueTxt0: cc.Label = undefined;

    @property(cc.Label)
    public valueTxt1: cc.Label = undefined;
    @property(GameSprite)
    public rank_img: GameSprite = undefined;
    @property(cc.Label)
    public playerName: cc.Label = undefined;
    private _data: TourNameRankItemData = null;
    get data() {
        return this._data
    }

    set data(value: TourNameRankItemData) {
        this._data = value;
        let rankData = value.info




        this.valueTxt0.string = `${rankData.key}关`;
        this.valueTxt1.string = NumberFormatUtils.formatNumStyle1((JSON.parse(rankData.additionInfo)).fightCap);
        this.playerName.string = rankData.playerBaseInfo.name;

        let source = ''
        let avatar = rankData.playerBaseInfo.avatar
        if (!avatar) avatar = JSON.parse(ConstLO.get("DefaultAvatar").constValue)[0]
        if (avatar.indexOf("https://") >= 0) {
            source = avatar;
        } else {
            source = ResPathUtils.getShuzhiPath(avatar);
        }
        this.playerHead.source = source;


        if (rankData.rank <= 3) {
            let c = {
                1: "phb_img_diyiming",
                2: "phb_img_dierming",
                3: "phb_img_disanming",
            }
            this.rank_img.node.active = true;
            this.rank_img.source = `rank/ui/rank/${c[rankData.rank]}`;
            this.rankTxt.node.active = false;
            if (this.itemBg) this.itemBg.source = ResPathUtils.getCommonTexturePath(`common/phb_img_mcdi${rankData.rank}`);
        }
        else {
            this.rank_img.node.active = false;
            this.rankTxt.node.active = true;
            this.rankTxt.string = rankData.rank.toString();
            this.rankTxt.fontSize = 46;
            if (this.itemBg) this.itemBg.source = ResPathUtils.getCommonTexturePath(`common/common_img_touxiangditu`);
        }

        if (rankData.rank == 0) {
            this.rank_img.node.active = false;
            this.rankTxt.node.active = true;
            this.rankTxt.string = '未上榜'
            this.rankTxt.fontSize = 30;
        }

    }



}
