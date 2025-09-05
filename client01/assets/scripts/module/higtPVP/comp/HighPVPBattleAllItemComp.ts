import { IListItem } from "../../../component/ui/list/ListView";
import { List } from "../../../extension/basecore/List";
import { EBattleResult_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { EEliminationArenaStage_Common_Enum } from "../../../proxy/proto/CommonProto";
import { BattleRecord_EliminationArena_S2C } from "../../../proxy/proto/EliminationArenaProto";

import { EliminationArenaModule } from "../EliminationArenaModule";
import { HighPVPLineSpriteComp, HighPVPLineSpriteCompData } from "./HighPVPLineSpriteComp";
import { HighPVPPlayerItemCompData } from "./HighPVPPlayerItemComp";
import { HighPVPPlayerPosComp } from "./HighPVPPlayerPosComp";
import { player16StageAllPos, playerPos16Stage } from "./HighPVPPosComp";
import { HighPVPTree } from "./HightPVPTree";

const { ccclass, property } = cc._decorator;



export interface HighPVPBattleAllItemCompData {
    /**64进32的当前页战斗数据 */
    battle64_32Info: List<BattleRecord_EliminationArena_S2C>,
    /**32进16的当前页战斗数据 */
    battle32_16Info: List<BattleRecord_EliminationArena_S2C>,


    battle16_8Info: List<BattleRecord_EliminationArena_S2C>,

    // battle8_4Info: List<BattleRecord_EliminationArena_S2C>,


    /**第几组  0-7 */
    index: number
}

/**
 * 只显示64-32以及32-16强的界面
 */
@ccclass
export class HighPVPBattleAllItemComp extends cc.Component implements IListItem {

    @property(HighPVPPlayerPosComp)
    playerPosDrawComp: HighPVPPlayerPosComp = undefined;

    //进度线的底色
    @property(HighPVPLineSpriteComp)
    schedulelineBase: HighPVPLineSpriteComp = undefined;

    //进度线的原色
    @property(HighPVPLineSpriteComp)
    schedulelineUse: HighPVPLineSpriteComp = undefined;


    index: number;




    private _data: HighPVPBattleAllItemCompData = undefined
    get data() {
        return this._data
    }
    set data(value: HighPVPBattleAllItemCompData) {
        this._data = value;
        this.updateInfo()
    }

    private _scheduleTreeArr: HighPVPTree[] = []


    private updateInfo() {
        //建立空节点树
        let iStage = EliminationArenaModule.Ins.getPVPCurStage()
        this._scheduleTreeArr = []
        this._bulidTree(0, [1, 2])
        this._bulidTree(1, [3, 4])
        this._bulidTree(2, [5, 6])
        this._bulidTree(3, [7, 8])
        this._bulidTree(4, [9, 10])
        this._bulidTree(5, [11, 12])
        this._bulidTree(6, [13, 14])

        ///建立空数据
        let battle8: HighPVPPlayerItemCompData[] = this.initEmptyData([0])
        let battle16_8: HighPVPPlayerItemCompData[] = this.initEmptyData([1])
        let battle32_16: HighPVPPlayerItemCompData[] = this.initEmptyData([2, 3])
        let battle64_32: HighPVPPlayerItemCompData[] = this.initEmptyData([4, 5, 6, 7])

        let stageArr = [battle16_8, battle32_16, battle64_32]
        let stageDataArr = [this._data.battle16_8Info, this._data.battle32_16Info, this._data.battle64_32Info]
        let stageEnumArr = [EEliminationArenaStage_Common_Enum.Elimination16, EEliminationArenaStage_Common_Enum.Elimination32, EEliminationArenaStage_Common_Enum.Elimination64]

        stageDataArr.forEach((valueUse, indexUse) => {
            if (valueUse && valueUse.length > 0) {
                valueUse.forEach((oneBattle) => {

                    let curStage = stageEnumArr[indexUse];
                    let result = EliminationArenaModule.Ins.checkBattleResult(oneBattle)
                    if (curStage == EEliminationArenaStage_Common_Enum.Elimination16) {

                        let player1 = oneBattle.challenger;
                        let player2 = oneBattle.beChallenger;
                        battle16_8[0].playerId = player1
                        battle16_8[1].playerId = player2

                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            battle8[0].playerId = player1
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            battle8[0].playerId = player2
                        }
                        this._fillTreeByPlayerData(battle8[0])
                        this._fillTreeByPlayerData(battle16_8[0])
                        this._fillTreeByPlayerData(battle16_8[1])

                    }
                    else {

                        let player1 = oneBattle.challenger
                        let player2 = oneBattle.beChallenger;
                        let winPlayer = undefined;

                        if (iStage != curStage) {
                            if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                                winPlayer = player1
                            }
                            else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                                winPlayer = player2
                            }

                        }

                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            winPlayer = player1
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            winPlayer = player2
                        }

                        //只有9点后才能看见结果，预览界面
                        if (winPlayer) {
                            this._setDicDataOnHaveResule(player1, player2, winPlayer, stageArr[indexUse], curStage)
                        }
                        else {
                            //随便放
                            this._setDicDataOnUnResult(player1, player2, stageArr[indexUse])
                        }
                    }



                })

            }
        })


        let newList = battle8.concat(battle16_8, battle32_16, battle64_32)
        this.playerPosDrawComp.drawPosPlayer(newList)
        this._drawScheduleLine(newList)
    }

    private _drawScheduleLine(playerList: HighPVPPlayerItemCompData[]) {
        //节点树画线
        //节点树的playerid不为0就代表战斗有结果--可以画线

        let lineBgConfigs: HighPVPLineSpriteCompData[] = []

        let lineSpriteConfigs: HighPVPLineSpriteCompData[] = []

        this._scheduleTreeArr.forEach((value, index) => {
            if (value.playerId) {
                let childPosArr = value.childPosArr;
                //子节点存在--而且玩家id和value.playerId一样，就可以连线画线
                for (let i = 0; i < childPosArr.length; i++) {
                    let onePos = player16StageAllPos[childPosArr[i]];
                    for (let j = 0; j < playerList.length; j++) {
                        let onePlayer = playerList[j];
                        if (onePlayer.playerId && onePlayer.playerId == value.playerId && onePlayer.posInfo.x == onePos.x && onePlayer.posInfo.y == onePos.y) {
                            //叶子坐标对应的玩家，并且id一样，代表是他们之间的连线。。
                            //而且这个界面不存在直线，我们需要转换
                            let rootPos = value.myPos;
                            let leafPos = onePlayer.posInfo
                            //这个界面都是根节点水平出去，
                            let midPos: { x: number, y: number } = { x: leafPos.x, y: rootPos.y }
                            let spSource = this._getLineSource(rootPos)
                            let bgSource = `${spSource}2`
                            //背景2条线
                            let bgData1: HighPVPLineSpriteCompData = {
                                pos1: leafPos,
                                pos2: midPos,
                                lineSource: bgSource,
                                lineWidth: 29
                            }
                            let bgData2: HighPVPLineSpriteCompData = {
                                pos1: rootPos,
                                pos2: midPos,
                                lineSource: bgSource,
                                lineWidth: 29
                            }
                            lineBgConfigs.push(bgData1, bgData2)

                            //原色2条线
                            let spData1: HighPVPLineSpriteCompData = {
                                pos1: rootPos,
                                pos2: midPos,
                                lineSource: spSource
                            }

                            let spData2: HighPVPLineSpriteCompData = {
                                pos1: leafPos,
                                pos2: midPos,
                                lineSource: spSource

                            }

                            lineSpriteConfigs.push(spData1, spData2)

                            return
                        }
                    }
                }
            }
        })



        this.schedulelineBase._drawSheduleLine(lineBgConfigs)
        this.schedulelineUse._drawSheduleLine(lineSpriteConfigs)
    }


    private _getLineSource(rootPos: { x: number, y: number }): string {
        if (rootPos.x == 0) {
            //32进16
            return 'wsdh_img_lianjiexianfen'
        }
        else {
            //64进32
            return 'wsdh_img_lianjiexianlv'
        }
    }



    /**
  * 
  * @param p1 玩家1
  * @param p2 玩家2
  * @param Dic 数据
  * @returns 
  */
    private _setDicDataOnUnResult(p1: number, p2: number, Dic: HighPVPPlayerItemCompData[]) {
        //找一个未被填写的dic数据
        let findDicInfo: HighPVPPlayerItemCompData = undefined
        for (let i = 0; i < Dic.length; i++) {
            let one = Dic[i];
            if (!one.playerId) {
                one.playerId = p1
                findDicInfo = one
                break
            }
        }
        if (!findDicInfo) return
        let pos1 = findDicInfo.posInfo
        let pos2: { x: number, y: number } = undefined
        //找到one的对立节点,,在树的子节点里面
        for (let i = 0; i < this._scheduleTreeArr.length; i++) {
            if (pos2) break
            let one = this._scheduleTreeArr[i];
            if (one.playerId) continue
            for (let j = 0; j < one.childPosArr.length; j++) {
                let jone = one.childPosArr[j];
                let posConfig = player16StageAllPos[jone];
                if (posConfig.x == pos1.x && posConfig.y == pos1.y) {
                    pos2 = player16StageAllPos[one.childPosArr[1 - j]]
                    // one.playerId = p2
                    break
                }
            }
        }
        if (!pos2) return

        //用pos去找回字典里面对应的数据
        for (let i = 0; i < Dic.length; i++) {
            let one = Dic[i];
            if (!one.playerId && pos2.x == one.posInfo.x && pos2.y == one.posInfo.y) {
                one.playerId = p2
                break
            }
        }

        // 走到这里，字典里面的数据全是正确的了,更新节点树
        let find = 0
        for (let i = 0; i < this._scheduleTreeArr.length; i++) {
            if (find == 2) return
            let one = this._scheduleTreeArr[i];
            if (!one.playerId && one.myPos.x == pos1.x && one.myPos.y == pos1.y) {
                one.playerId = p1
                find++
            }
            else if (!one.playerId && one.myPos.x == pos2.x && one.myPos.y == pos2.y) {
                one.playerId = p2
                find++
            }
        }
    }

    /**
 * 
 * @param player 填写树，可以根据树根的玩家id找到子节点坐标
 * @returns 
 */
    private _fillTreeByPlayerData(player: HighPVPPlayerItemCompData) {
        if (!player.playerId) return
        let pos = player.posInfo
        for (let i = 0; i < this._scheduleTreeArr.length; i++) {
            let one = this._scheduleTreeArr[i];
            if (!one.playerId) {
                if (one.myPos.x == pos.x && one.myPos.y == pos.y) {
                    one.playerId = player.playerId
                    break
                }
            }
        }
    }


    private _setDicDataOnHaveResule(p1: number, p2: number, winPlayer: number, Dic: HighPVPPlayerItemCompData[], useStage: number) {
        //找到胜利者所在的树
        for (let i = 0; i < this._scheduleTreeArr.length; i++) {
            let one = this._scheduleTreeArr[i];
            if (one.playerId == winPlayer && one.getCurTreeStage() == useStage) {
                //一定可以找到
                one.childPosArr.forEach((value, index) => {
                    let posConfig = player16StageAllPos[value];
                    //坐标找字典数据
                    for (let j = 0; j < Dic.length; j++) {
                        let jOne = Dic[j];
                        if (!jOne.playerId && jOne.posInfo.x == posConfig.x && jOne.posInfo.y == posConfig.y) {
                            jOne.playerId = index == 0 ? p1 : p2
                            //胜利者已经有树了，给战斗成员填写树
                            this._fillTreeByPlayerData(jOne)
                        }
                    }
                })
                break
            }
        }

    }


    //初始化空数据
    private initEmptyData(posIndexArr: number[]): HighPVPPlayerItemCompData[] {
        let dataList: HighPVPPlayerItemCompData[] = []
        posIndexArr.forEach((value) => {
            let arr = playerPos16Stage[value]
            arr.forEach((posIndex: { x: number, y: number, numpos: number }) => {
                let data: HighPVPPlayerItemCompData = {
                    playerId: undefined,
                    posInfo: { x: posIndex.x, y: posIndex.y },
                    posNum: posIndex.numpos,
                    nodeScale: 0.85
                }
                dataList.push(data)
            })
        })
        return dataList
    }


    private _bulidTree(parent: number, children: number[]) {
        let tree = new HighPVPTree();
        tree.myPos = player16StageAllPos[parent];
        tree.childPosArr = children

        tree.childPosDic.clear()
        children.forEach((value) => {
            tree.childPosDic.setValue(value, player16StageAllPos[value])
        })

        this._scheduleTreeArr.push(tree)
    }


}


