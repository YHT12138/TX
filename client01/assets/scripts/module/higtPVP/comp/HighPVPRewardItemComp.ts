import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;

export interface HighPVPRewardItemCompData {
    rankLower: number,
    rankUpper: number
    reward: number[][],

}

@ccclass
export class HighPVPRewardItemComp extends cc.Component implements IListItem {

    @property(cc.Label)
    rankLb: cc.Label = null;


    @property(GameSprite)
    rankImg: GameSprite = null;

    @property(ListView)
    rewList: ListView = null;

    @property(cc.Node)
    myNode: cc.Node = null;

    index: number;

    private _data: HighPVPRewardItemCompData = undefined

    set data(value: HighPVPRewardItemCompData) {
        this._data = value;
        let rankString = ''
        if (this._data.rankLower == this._data.rankUpper) {
            rankString = String(this._data.rankLower)
            this.rankLb.fontSize = 50
            this.rankLb.lineHeight = 50
        }
        else {
            if (this._data.rankLower >= 1000 || this._data.rankUpper >= 1000) {
                rankString = `${this._data.rankUpper}\n~\n${this._data.rankLower}`

            }
            else {
                rankString = `${this._data.rankUpper}~${this._data.rankLower}`
            }
            this.rankLb.fontSize = 27
            this.rankLb.lineHeight = 27
        }

        //前3不显示文字
        if (this._data.rankLower <= 3) {
            this.rankLb.node.opacity = 0
            this.rankImg.node.opacity = 255
            if (this._data.rankLower == 1) {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_diyiming'
            }
            else if (this._data.rankLower == 2) {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_dierming'
            }
            else {
                this.rankImg.source = 'highPVP/ui/auto/phb_img_disanming'
            }
            this.rankImg.node.scale = 0.8
        }
        else {
            this.rankLb.node.opacity = 255
            this.rankImg.node.opacity = 0
            this.rankLb.string = rankString
            this.rankLb.node.x = -271
        }



        let rew = []
        if (this._data.reward) {
            this._data.reward.forEach((c) => {
                let i: IEntityData = {
                    type: c[0],
                    code: c[1],
                    num: c[2],

                }
                rew.push(i)
            })
        }


        this.rewList.dataProvider = rew

    }

    get data() {
        return this._data
    }
}
