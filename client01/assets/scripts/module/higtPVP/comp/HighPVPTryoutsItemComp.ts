import { IListItem } from "../../../component/ui/list/ListView";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { BaseInfo_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { PlayerHeadDataComponent } from "../../player/PlayerHeadDataComponent";


const { ccclass, property } = cc._decorator;

export interface HighPVPTryoutsItemCompData {
    playerInfo: BaseInfo_GameDef_S2C,
    rank: number,
    score: number
}

/**
 * 入口选拔赛排行榜item组件
 */
@ccclass
export class HighPVPTryoutsItemComp extends cc.Component implements IListItem {

    index: number;

    @property(GameLabel)
    rankText: GameLabel = null;

    @property(GameSprite)
    rankImg: GameSprite = null;

    @property(GameSprite)
    bg: GameSprite = null;

    @property(cc.Node)
    playerNode: cc.Node = null;


    @property(GameLabel)
    severLb: GameLabel = null;

    @property(GameLabel)
    playerName: GameLabel = null;

    @property(GameLabel)
    scoreLb: GameLabel = null;

    private _data: HighPVPTryoutsItemCompData = undefined;
    get data() {
        return this._data
    }
    set data(va: HighPVPTryoutsItemCompData) {
        this._data = va
        this.scoreLb.string = String(va.score)

        let comp = this.playerNode.children[0].getComponent(PlayerHeadDataComponent)
        comp.data = { baseInfo: va.playerInfo }
        comp.blockArrest = true
        this.severLb.string = `【${va.playerInfo.serverId}服】`


        this.playerName.string = va.playerInfo.name;


        //前3不显示文字
        if (this._data.rank <= 3) {
            this.rankText.node.opacity = 0
            this.rankImg.node.opacity = 255
            if (this._data.rank == 1) {
                this.rankImg.source = 'highPVP/ui/auto/wushen2_img_1'
                this.bg.source = 'highPVP/ui/auto2/wsdh_img_liebiao1'
                this.playerNode.children[0].getChildByName("img_frame").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang1_2.png"
                this.playerNode.children[0].getChildByName("img_top").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang1_1.png"
            }
            else if (this._data.rank == 2) {
                this.rankImg.source = 'highPVP/ui/auto/wushen2_img_2'
                this.bg.source = 'highPVP/ui/auto2/wsdh_img_liebiao1'
                this.playerNode.children[0].getChildByName("img_frame").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang2_2.png"
                this.playerNode.children[0].getChildByName("img_top").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang2_1.png"
            }
            else {
                this.rankImg.source = 'highPVP/ui/auto/wushen2_img_3'
                this.bg.source = 'highPVP/ui/auto2/wsdh_img_liebiao1'
                this.playerNode.children[0].getChildByName("img_frame").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang3_2.png"
                this.playerNode.children[0].getChildByName("img_top").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang3_1.png"
            }
            this.rankImg.node.scale = 0.8
        }
        else {
            this.rankText.node.opacity = 255
            this.rankImg.node.opacity = 0
            this.rankText.string = String(this._data.rank)
            this.bg.source = 'highPVP/ui/auto2/wsdh_img_liebiao1'
            this.playerNode.children[0].getChildByName("img_frame").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang4_2.png"
            this.playerNode.children[0].getChildByName("img_top").getComponent(GameSprite).source = "highPVP/ui/auto/wushen2_touxiang4_1.png"
        }   




    }


}
