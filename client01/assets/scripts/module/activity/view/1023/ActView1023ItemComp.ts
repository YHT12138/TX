
import { AvatarLO } from "../../../../config/AvatarLO";
import { SummonerDermaLO } from "../../../../config/SummonerDermaLO";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { RoleSpine, ROLE_ACTION } from "../../../../extension/game/RoleSpine";
import { PlayerModule } from "../../../player/PlayerModule";



const { ccclass, property } = cc._decorator;



export interface ActView1023ItemCompData {
    rankData: any,

}

@ccclass
export class ActView1023ItemComp extends cc.Component {

    @property(RoleSpine)
    itemIcon: RoleSpine = undefined


    @property(cc.Label)
    itemnum: cc.Label = undefined

    @property(cc.Label)
    itemName: cc.Label = undefined

    @property(cc.Label)
    itemRank: cc.Label = undefined

    @property(cc.Node)
    RankNode: cc.Node = undefined


    private _data: ActView1023ItemCompData = null
    /**出去 */
    private _tween_out: cc.Tween = undefined
    /**进来 */
    private _tween_in: cc.Tween = undefined

    private _time: number = 0.2
    get data() {
        return this._data
    }
    set data(value: ActView1023ItemCompData) {
        this._data = value
        if (value.rankData) {
            this.node.opacity = 255
            let serverId = ''
            if (value.rankData.playerBaseInfo.serverId) {
                serverId = '[' + value.rankData.playerBaseInfo.serverId + i18n('服') + ']'
            }
            this.itemName.string = serverId + value.rankData.playerBaseInfo.name
            this.itemnum.string = (value.rankData.key) + i18n('只');
            this.itemRank.string = (value.rankData.rank)
            this.itemRank.fontSize = 23
            let id = PlayerModule.Ins.playerInfo.playerId

            if (value.rankData.playerBaseInfo.playerId == id) {
                this.itemName.node.color = (new cc.Color).fromHEX('#ff84ec')
            }
            else {
                this.itemName.node.color = (new cc.Color).fromHEX('#67FFC0')
            }
            let skinCode = value.rankData.playerBaseInfo.summonerDerma
            let skinConfig = SummonerDermaLO.get(skinCode)
            let a = AvatarLO.get(skinConfig.code).model
            let b = ResPathUtils.getModelPath(`${a}/${a}`);
            this.itemIcon.source = b
            this.itemIcon.play(ROLE_ACTION.DJ, true, true)
            if (this.node.name == 'ActView99Item1') {
                this.itemIcon.node.scale = 0.38
            }
            else {
                this.itemIcon.node.scale = 0.35
            }

            if (this.node.name == 'ActView99Item3'
                || this.node.name == 'ActView99Item5'
                || this.node.name == 'ActView99Item7') {
                this.itemIcon.node.scaleX = -0.35
            }
        }
        else {
            this.node.opacity = 0
        }
    }


    /**执行动作 */
    actionFunc(newData: ActView1023ItemCompData) {
        this.stopTween()
        let oriPos = this.getOriginalPos()
        let endPos = this.getMoveEndPos()
        let preData = this._data
        if (preData.rankData && newData.rankData) {
            let preId = preData.rankData.playerBaseInfo.playerId
            let newId = newData.rankData.playerBaseInfo.playerId
            if (preId == newId) {
                this.data = newData
            }
            else {
                this.action_1(newData)
            }
        }
        //走出去
        else if (preData.rankData && !newData.rankData) {
            this.node.x = oriPos[0]
            this.node.y = oriPos[1]
            this._tween_out = cc.tween(this.node)
                .to(this._time, { x: endPos[0] })
                .call(() => {
                    this.data = newData
                })
                .start()
        }
        else if (!preData.rankData && !newData.rankData) {
            this.data = newData
        }
        //走进来
        else if (!preData.rankData && newData.rankData) {
            this.node.opacity = 255
            if (this.node.name == 'ActView99Item1') {
                this.node.x = -endPos[0]
                this.node.y = endPos[1]
            }
            else {
                this.node.x = endPos[0]
                this.node.y = endPos[1]
            }
            this.data = newData
            this._tween_in = cc.tween(this.node)
                .to(this._time, { x: oriPos[0] })
                .start()

        }

    }


    /**出去又离开（位置数据全部存在，只是人换了） */
    action_1(newData: ActView1023ItemCompData) {
        let oriPos = this.getOriginalPos()
        let endPos = this.getMoveEndPos()
        this.node.x = oriPos[0]
        this.node.y = oriPos[1]
        this.node.opacity = 255

        //出去
        this._tween_out = cc.tween(this.node)
            .to(this._time, { x: endPos[0] })
            .call(() => {
                this.data = newData
                if (this.node.name == 'ActView99Item1') {
                    this.node.x = -500
                }
                this._tween_in = cc.tween(this.node)
                    .to(this._time, { x: oriPos[0] })
                    .start()
            })
            .start()
    }




    getOriginalPos() {
        let a = {
            ['ActView99Item1']: [0, 260],
            ['ActView99Item2']: [-260, 150],
            ['ActView99Item3']: [260, 150],
            ['ActView99Item4']: [-280, -10],
            ['ActView99Item5']: [280, -10],
            ['ActView99Item6']: [-280, -180],
            ['ActView99Item7']: [280, -180],
        }
        return a[this.node.name]
    }

    getMoveEndPos() {
        let a = {
            ['ActView99Item1']: [500, 260],
            ['ActView99Item2']: [-500, 150],
            ['ActView99Item3']: [500, 150],
            ['ActView99Item4']: [-500, -10],
            ['ActView99Item5']: [500, -10],
            ['ActView99Item6']: [-500, -180],
            ['ActView99Item7']: [500, -180],
        }
        return a[this.node.name]
    }

    stopTween() {
        if (this._tween_out) {
            this._tween_out.stop()
            this._tween_out = undefined
        }
        if (this._tween_in) {
            this._tween_in.stop()
            this._tween_in = undefined
        }
    }

    protected onDisable(): void {
        this._data = undefined
        this.stopTween()
    }

    protected onEnable(): void {


    }

}