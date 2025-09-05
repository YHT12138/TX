
import { BaseView } from "../../core/view/compoment/BaseView"

import { RefClass } from "../../extension/basecore/RefDecorator"
import { EBattleResult_Battle_Enum } from "../../proxy/proto/BattleProto";
import { EEliminationArenaStage_Common_Enum } from "../../proxy/proto/CommonProto";

import { EliminationArenaModule } from "./EliminationArenaModule";
import { EliminationArenaEventType } from "./comp/EliminationArenaEventType";
import { HighPVPLineSpriteComp, HighPVPLineSpriteCompData } from "./comp/HighPVPLineSpriteComp";
import { HighPVPPlayerItemCompData } from "./comp/HighPVPPlayerItemComp";
import { HighPVPPlayerPosComp } from "./comp/HighPVPPlayerPosComp";
import { champPlayerPosConfig, champViewAllPos } from "./comp/HighPVPPosComp";
import { HighPVPTree } from "./comp/HightPVPTree";

/**
 * 总决赛界面
 */
@RefClass
export class HighPVPChampionView extends BaseView {
    private _content: cc.Node;
    private _playerItemLayer: HighPVPPlayerPosComp;
    private _scheduleTreeArr: HighPVPTree[] = []
    private _lineBgLayer: HighPVPLineSpriteComp;
    private _lineSpLayer: HighPVPLineSpriteComp;

    private _battle1: HighPVPPlayerItemCompData[] = []
    private _battle2_1: HighPVPPlayerItemCompData[] = []
    private _battle4_2: HighPVPPlayerItemCompData[] = []
    private _battle8_4: HighPVPPlayerItemCompData[] = []
    private _battle16_8: HighPVPPlayerItemCompData[] = []



    public constructor() {
        super()
        this.skinName = 'highPVP/prefab/highPVPChampionView'
    }
    public init(root: cc.Node) {
        super.init(root, false)
        this._content = this.ResBase.getNode("content");
        this._playerItemLayer = this.ResBase.getComponent("playerItemLayer", HighPVPPlayerPosComp);
        this._lineBgLayer = this.ResBase.getComponent("lineBgLayer", HighPVPLineSpriteComp);
        this._lineSpLayer = this.ResBase.getComponent("lineSpLayer", HighPVPLineSpriteComp);
        this._buildEmptTree()
        this._buildEmptyPlayeData()
    }


    //创建空树
    private _buildEmptTree() {
        this._scheduleTreeArr = []
        this._bulidTree(0, [1, 2])
        this._bulidTree(1, [3, 4])
        this._bulidTree(2, [5, 6])
        this._bulidTree(3, [7, 8])
        this._bulidTree(4, [9, 10])
        this._bulidTree(5, [11, 12])
        this._bulidTree(6, [13, 14])
        this._bulidTree(7, [23, 24])
        this._bulidTree(8, [15, 16])
        this._bulidTree(9, [29, 30])
        this._bulidTree(10, [21, 22])
        this._bulidTree(11, [25, 26])
        this._bulidTree(12, [17, 18])
        this._bulidTree(13, [27, 28])
        this._bulidTree(14, [19, 20])
    }

    private _bulidTree(parent: number, children: number[]) {
        let tree = new HighPVPTree();
        tree.myPos = champViewAllPos[parent];
        tree.childPosArr = children
        tree.childPosDic.clear()
        children.forEach((value) => {
            tree.childPosDic.setValue(value, champViewAllPos[value])
        })
        this._scheduleTreeArr.push(tree)
    }

    private _clearTreePlayer() {
        this._scheduleTreeArr.forEach((value) => {
            value.playerId = undefined
        })
    }

    //创建空玩家
    private _buildEmptyPlayeData() {
        this._battle1 = this.initEmptyData([0])
        this._battle2_1 = this.initEmptyData([1])
        this._battle4_2 = this.initEmptyData([2, 3])
        this._battle8_4 = this.initEmptyData([4, 5, 6, 7])
        this._battle16_8 = this.initEmptyData([8, 9, 10, 11, 12, 13, 14, 15])
    }

    //初始化空数据
    private initEmptyData(posIndexArr: number[]): HighPVPPlayerItemCompData[] {
        let dataList: HighPVPPlayerItemCompData[] = []
        posIndexArr.forEach((value) => {
            let arr = champPlayerPosConfig[value]
            arr.forEach((posIndex) => {
                let data: HighPVPPlayerItemCompData = {
                    playerId: undefined,
                    posInfo: { x: posIndex.x, y: posIndex.y },
                    posNum: posIndex.numpos,
                    nodeScale: 1,
                    groupId: posIndex.groupId
                }
                dataList.push(data)
            })
        })
        return dataList
    }

    private _clearPlayerData() {
        let c = [this._battle1, this._battle2_1, this._battle4_2, this._battle8_4, this._battle16_8]
        c.forEach((value) => {
            value.forEach((d) => {
                d.playerId = undefined
            })
        })
    }

    public initRunData(args?: any): void {
        EliminationArenaModule.Ins.addListener(EliminationArenaEventType.GetScheduleinfo, this._updataScheduleInfo, this)

        this._content.x = 0
        if (this._scheduleTreeArr.length == 0) this._buildEmptTree()
        if (this._battle16_8.length == 0) this._buildEmptyPlayeData()
        this._clearTreePlayer()
        this._clearPlayerData()
        EliminationArenaModule.Ins.getPVPScheduleInfo()
    }


    private _updataScheduleInfo() {
        let scheduleInfo = EliminationArenaModule.Ins.scheduleInfo()

        //从大到小排序--总决赛--半决赛--8进4--16进8，大到小排序
        scheduleInfo.sort((b, a) => {
            return a.stage - b.stage
        })

        let stageDic = {
            [EEliminationArenaStage_Common_Enum.Elimination16]: this._battle16_8,
            [EEliminationArenaStage_Common_Enum.Elimination8]: this._battle8_4,
            [EEliminationArenaStage_Common_Enum.SemifinalStage]: this._battle4_2,

        }

        let curStage = EliminationArenaModule.Ins.getPVPCurStage()

        scheduleInfo.forEach((value) => {
            if (value.stage <= EEliminationArenaStage_Common_Enum.Elimination32) {
                return
            }

            value.records.sort((a, b) => {
                return a.groupId - b.groupId
            })


            if (value.stage == EEliminationArenaStage_Common_Enum.FinalStage) {
                //2个选手
                this._findChampion()
            }
            else {

                value.records.forEach((oneBattle) => {
                    let result = EliminationArenaModule.Ins.checkResult2(oneBattle.teamBattleRecords)
                    let player1 = oneBattle.challenger
                    let player2 = oneBattle.beChallenger;
                    let winPlayer = undefined;
                    if (value.stage != curStage) {
                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            winPlayer = player1
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            winPlayer = player2
                        }
                    }
                    if (winPlayer) {
                        this._setDicDataOnHaveResule(player1, player2, winPlayer, stageDic[value.stage], value.stage)
                    }
                    else {
                        //随便放
                        this._setDicDataOnUnResult(player1, player2, stageDic[value.stage], oneBattle.groupId)
                    }
                })
            }
        })

        let newList = this._battle1.concat(this._battle2_1, this._battle4_2, this._battle8_4, this._battle16_8)
        this._playerItemLayer.drawPosPlayer(newList)
        this._drawScheduleLine(newList)
    }



    private _findChampion() {
        // let scheduleInfo = EliminationArenaModule.Ins.scheduleInfo();
        // let winPlayer = undefined

        // for (let i = 0; i < scheduleInfo.length; i++) {
        //     if (winPlayer) break
        //     let one = scheduleInfo.get(i);
        //     if (one.stage == EEliminationArenaStage_Common_Enum.SemifinalStage) {
        //         //找到半决赛的胜利者；
        //         for (let j = 0; j < one.records.length; j++) {
        //             let oneBattle = one.records.get(j)
        //             let result = EliminationArenaModule.Ins.checkResult2(oneBattle.teamBattleRecords)
        //             let player1 = oneBattle.challenger
        //             let player2 = oneBattle.beChallenger;
        //             if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
        //                 winPlayer = player1
        //             }
        //             else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
        //                 winPlayer = player2
        //             }
        //             break
        //         }
        //     }
        // }

        // let oneBattleEnd = undefined

        // for (let i = 0; i < scheduleInfo.length; i++) {
        //     if (oneBattleEnd) break
        //     let one = scheduleInfo.get(i);
        //     if (one.stage == EEliminationArenaStage_Common_Enum.FinalStage) {
        //         for (let j = 0; j < one.records.length; j++) {
        //             let oneBattle = one.records.get(j)
        //             let player1 = oneBattle.challenger
        //             let player2 = oneBattle.beChallenger;

        //             if (player1 == winPlayer || player2 == winPlayer) {
        //                 oneBattleEnd = oneBattle
        //                 break
        //             }
        //         }
        //     }
        // }
        // if (!oneBattleEnd) return


        // // let oneBattleEnd = value.records.get(1)
        // let result = EliminationArenaModule.Ins.checkResult2(oneBattleEnd.teamBattleRecords)
        // let player1 = oneBattleEnd.challenger;
        // let player2 = oneBattleEnd.beChallenger;
        let find = false;


        //半决赛第一场，第一场放胜利者放在左边 对应数组第0个     this._battle2_1[0]

        //半决赛第二场，第二场放胜利者放在右边 对应数组第1个     this._battle2_1[1]
        let scheduleInfo = EliminationArenaModule.Ins.scheduleInfo();
        for (let i = 0; i < scheduleInfo.length; i++) {
            if (find) break;
            let one = scheduleInfo.get(i);
            if (one.stage == EEliminationArenaStage_Common_Enum.SemifinalStage) {
                //半决赛肯定有胜利者，而且有2场
                for (let j = 0; j < one.records.length; j++) {
                    let two = one.records.get(j);
                    if (two.groupId == 1) {
                        let result = EliminationArenaModule.Ins.checkResult2(two.teamBattleRecords);
                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            this._battle2_1[0].playerId = two.challenger;
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            this._battle2_1[0].playerId = two.beChallenger;

                        }
                    }
                    else if (two.groupId == 2) {
                        let result = EliminationArenaModule.Ins.checkResult2(two.teamBattleRecords);
                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            this._battle2_1[1].playerId = two.challenger;
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            this._battle2_1[1].playerId = two.beChallenger;
                        }

                    }
                }
                find = true;
                break
            }
        }

        find = false;
        //填写冠军
        for (let i = 0; i < scheduleInfo.length; i++) {
            if (find) break;
            let one = scheduleInfo.get(i);
            if (one.stage == EEliminationArenaStage_Common_Enum.FinalStage) {
                for (let j = 0; j < one.records.length; j++) {
                    let two = one.records.get(j);
                    if (two.challenger == this._battle2_1[0].playerId
                        || two.beChallenger == this._battle2_1[0].playerId
                        || two.challenger == this._battle2_1[1].playerId
                        || two.beChallenger == this._battle2_1[1].playerId) {
                        //代表是决赛场次
                        let result = EliminationArenaModule.Ins.checkResult2(two.teamBattleRecords);
                        if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
                            this._battle1[0].playerId = two.challenger;
                        }
                        else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
                            this._battle1[0].playerId = two.beChallenger;
                        }
                        find = true;
                        break
                    }

                }
            }
        }

        this._fillTreeByPlayerData(this._battle1[0])
        this._fillTreeByPlayerData(this._battle2_1[0])
        this._fillTreeByPlayerData(this._battle2_1[1])






        // this._battle2_1[0].playerId = player1
        // this._battle2_1[1].playerId = player2
        // if (result == EBattleResult_Battle_Enum.EBattleResultWin) {
        //     this._battle1[0].playerId = player1
        // }
        // else if (result == EBattleResult_Battle_Enum.EBattleResultLose) {
        //     this._battle1[0].playerId = player2
        // }
        // this._fillTreeByPlayerData(this._battle1[0])
        // this._fillTreeByPlayerData(this._battle2_1[0])
        // this._fillTreeByPlayerData(this._battle2_1[1])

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
                    let onePos = champViewAllPos[childPosArr[i]];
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



        this._lineBgLayer._drawSheduleLine(lineBgConfigs)
        this._lineSpLayer._drawSheduleLine(lineSpriteConfigs)
    }

    private _getLineSource(rootPos: { x: number, y: number }): string {
        if (rootPos.x == 0) {
            //2进1
            return 'wsdh_img_lianjiexianhuang'
        }
        else if (rootPos.y == 0) {
            //4进2'

            return 'wsdh_img_lianjiexianlan'
        }
        else if (Math.abs(rootPos.x) == 430) {
            //8进4
            return 'wsdh_img_lianjiexiancheng'
        }
        else if (Math.abs(rootPos.y) == 250) {
            //16进8
            return 'wsdh_img_lianjiexianzi'
        }
    }





    private _setDicDataOnHaveResule(p1: number, p2: number, winPlayer: number, Dic: HighPVPPlayerItemCompData[], curStage: number) {

        for (let i = 0; i < this._scheduleTreeArr.length; i++) {
            let one = this._scheduleTreeArr[i];
            if (one.playerId == winPlayer && curStage == one.getCurTreeStage()) {
                one.childPosArr.forEach((value, index) => {
                    let posConfig = champViewAllPos[value];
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


    /**
     * 
     * @param p1 玩家1
     * @param p2 玩家2
     * @param Dic 数据
     * @param groupId 组id
     * 
     * @returns 
     */
    private _setDicDataOnUnResult(p1: number, p2: number, Dic: HighPVPPlayerItemCompData[], groupId: number) {
        //找一个未被填写的dic数据
        let findDicInfo: HighPVPPlayerItemCompData = undefined
        for (let i = 0; i < Dic.length; i++) {
            let one = Dic[i];
            if (!one.playerId && one.groupId == groupId) {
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
                let posConfig = champViewAllPos[jone];
                if (posConfig.x == pos1.x && posConfig.y == pos1.y) {
                    pos2 = champViewAllPos[one.childPosArr[1 - j]]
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




    protected addEvents(): void {
    }


    protected removeEvents(): void {
        EliminationArenaModule.Ins.removeListener(EliminationArenaEventType.GetScheduleinfo, this._updataScheduleInfo, this)

    }



}

