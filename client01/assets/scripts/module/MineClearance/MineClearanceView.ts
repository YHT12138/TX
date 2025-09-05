
/**地图主界面 */
import { AbyssMazeEventLO } from "../../config/AbyssMazeEventLO";
import { EntranceTimeLO } from "../../config/EntranceTimeLO";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { MathUtils } from "../../core/utils/MathUtils";
import { BaseView } from "../../core/view/compoment/BaseView";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";

import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { AbyssMazeGameStatus_AbyssMaze_Enum, AbyssMazeGridType_AbyssMaze_Enum } from "../../proxy/proto/AbyssMazeProto";
import { EBattleType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { BattleMgr } from "../battle/BattleMgr";
import { BattleModule } from "../battle/BattleModule";
import { BattleModuleEventType } from "../battle/types/BattleModuleEventType";
import { BattleVo } from "../battle/vos/BattleVo";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { GameHeroItemComp, GameHeroItemCompData } from "./GameHeroItemComp";
import { MineClearanceModule, MineClearanceModuleEventType } from "./MineClearanceModule";
import { MineItemComp } from "./MineItemComp";
import { TipsUseComp, TipsUseCompData } from "./rise/tipsUseComp";



@RefClass
export class MineClearanceView extends BaseView {
    private _btn_close: CommonButtonComponent;
    private _gameHeroItem1: GameHeroItemComp;
    private _gameHeroItem2: GameHeroItemComp;
    private _gameHeroItem3: GameHeroItemComp;
    private _gameHeroItem4: GameHeroItemComp;
    private _gameHeroItem5: GameHeroItemComp;
    private _curLayer_1: cc.Label;
    private _box_node: TipsUseComp;
    private _maze_node: TipsUseComp;
    private _boss_node: TipsUseComp;
    private _time_lb: cc.Label;
    private _btn_help: CommonButtonComponent;
    private _warnSP: GameSpine;
    private _sy_img_jinggao: GameSprite;
    private _tipsTimeOut: NodeJS.Timer = undefined
    private _time_use_1: GameLabel;

    ///////////////////////////////////////////////
    /**原始节点 */
    private _mineOriginItem: MineItemComp;
    private _NodeParent_use: cc.Node;
    /**节点池子 */
    private _nodePool: List<cc.Node> = new List<cc.Node>()
    /**组件字典 */
    private _nodeCompDic: Dictionary<number, MineItemComp> = new Dictionary<number, MineItemComp>()


    private _nextNodeTime: NodeJS.Timer = undefined

    public init(root: cc.Node): void {
        super.init(root)
        this._mineOriginItem = this.ResBase.getComponent("mineItem", MineItemComp);
        this._NodeParent_use = this.ResBase.getNode("NodeParent_use");
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        for (let i = 1; i < 6; i++) {
            this[`_gameHeroItem${i}`] = this.ResBase.getComponent(`gameHeroItem${i}`, GameHeroItemComp);

        }
        this._box_node = this.ResBase.getComponent("box_node", TipsUseComp);
        this._maze_node = this.ResBase.getComponent("maze_node", TipsUseComp);
        this._boss_node = this.ResBase.getComponent("boss_node", TipsUseComp);
        this._time_lb = this.ResBase.getComponent("time_lb", cc.Label);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this._warnSP = this.ResBase.getComponent("warnSP", GameSpine);
        this._sy_img_jinggao = this.ResBase.getComponent("sy_img_jinggao", GameSprite);
        this._curLayer_1 = this.ResBase.getComponent("curLayer_1", cc.Label);
        this._time_use_1 = this.ResBase.getComponent("time_use_1", GameLabel);
        this.creatNode()
    }

    constructor() {
        super()
        this.skinName = 'MineClearance/prefabs/MineClearanceView'
        this.isOpaque = true;
        this.ignoreWidgetTopAdjust = true;
    }

    public initRunData(args?: any): void {
        this._time_use_1.node.parent.active = false
        this.updateHeroList()
        this.initMapData()
        this._warnSP.node.active = false
        this._sy_img_jinggao.node.active = false
        this.updateTime()
        this.updateNexLayer()
        if (NoticeMgr.Ins.isNoticeShow(NoticeType.AbyssMaze)) {
            ///不再显示
            MineClearanceModule.Ins._isFirstEnter = false
            NoticeMgr.Ins.updateNotice(NoticeType.AbyssMaze)
        }
    }

    updateNexLayer() {
        let a = MineClearanceModule.Ins.getModuleData().curLayer
        // let b = MathUtils.formatNumToCharacter(a)
        this._curLayer_1.string = `第${a}层`
    }

    stopTips2Time() {
        if (this._tipsTimeOut) {
            clearInterval(this._tipsTimeOut)
            this._tipsTimeOut = undefined
        }
    }



    stopNextTimer() {
        if (this._nextNodeTime) {
            clearInterval(this._nextNodeTime);
            this._nextNodeTime = undefined
        }
    }

    updateTime() {
        this.stopTips2Time()
        let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
        let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
      
        let leftTime =TimerManager.Ins.getLeftTime([24, 0, 0]);
        let timeIndex = undefined
        for (let i = 0; i < timeInf.length; i++) {
            let config = timeInf[i]
            if (config[2].includes(curDay)) {
                timeIndex = i
                break
            }
        }

        let curConfig = timeInf[timeIndex]
        let endDay = curConfig[2][curConfig[2].length - 1]
        //整天剩余
        let haveDay = endDay - curDay
        let allTime = leftTime + (haveDay) * 24 * 60 * 60

        this._time_lb.string = TimerManager.Ins.getFormatBySecond1(allTime)

        this._tipsTimeOut = setInterval(() => {
            allTime--
            if (allTime <= 0) {
                this._onClickCloseBtn()
                this.stopTips2Time()
            }
            this._time_lb.string = TimerManager.Ins.getFormatBySecond1(allTime)
        }, 1000)
    }

    //战斗英雄
    updateHeroList() {
        let a = MineClearanceModule.Ins.getBattleHeroList()
        for (let i = 1; i < 6; i++) {
            let info = a.getValue(i)
            let data: GameHeroItemCompData = {
                hero: info,
            }
            let comp: GameHeroItemComp = this[`_gameHeroItem${i}`]
            let preData: GameHeroItemCompData = comp.data
            if (info && preData && preData.hero && info.hero.uuid == preData.hero.hero.uuid) {
                if (preData.hero.isAlive && !data.hero.isAlive) {
                    //死亡
                    comp.playSpine(1)
                }
                else if (!preData.hero.isAlive && data.hero.isAlive) {
                    //复活
                    comp.playSpine(2)
                }
            }
            comp.data = data
        }
    }

    /**敲地板 */
    updateMapInfo(args1, args2) {
        let orindex = args2[0][0]
        let mapInfo = MineClearanceModule.Ins.getMapInfo()
        let oriData = mapInfo.getValue(orindex);
        let eventId = oriData.eventId
        let type = AbyssMazeEventLO.get(eventId).type
        if (type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
            //地雷更新一个就好
            let comp = this._nodeCompDic.getValue(orindex);
            let moveToPos = MineClearanceModule.Ins.mazeBloodPos
            if (moveToPos) {
                let heroComp: GameHeroItemComp = this[`_gameHeroItem${moveToPos}`]
                let targetNode = heroComp.node
                let ax = targetNode.convertToWorldSpaceAR(cc.v2(0, 0));
                let maze_item_node = comp.node
                let posconve = maze_item_node.convertToNodeSpaceAR(ax)
                comp.brokenFunc(orindex, oriData, posconve)
                heroComp.damage()
            }

        }
        else {
            this._nodeCompDic.foreach((key, value) => {
                let oldData = value.data
                let newData = mapInfo.getValue(key)
                if ((!oldData.isTurn && newData.isTurn)) {
                    value.brokenFunc(orindex, newData)
                }
            })
        }
        this.updateProp()
    }

    /**进入游戏调用一次,更新全部的地图块数据 */
    initMapData() {
        let mapInfo = MineClearanceModule.Ins.getMapInfo()
        this._nodeCompDic.foreach((key, value) => {
            let data = mapInfo.getValue(key)
            value.data = data
        })
        this.updateProp()
        this.updateNexLayer()
    }

    //更新道具
    updateProp() {
        let mapProp = MineClearanceModule.Ins.getMapProp()
        let propDie = false
        mapProp.foreach((key, value) => {
            let data: TipsUseCompData = {
                type: key,
                numDesc: (value[1] - value[0]) + '/' + value[1]
            }
            if (key == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
                data.numDesc = value[0] >= value[1] ? i18n('已击杀') : (value[0] + '/' + value[1])
                this._boss_node.data = data
            }
            else if (key == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
                this._maze_node.data = data
            }
            else if (key == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest) {
                this._box_node.data = data
                propDie = value[0] == value[1]
            }
        })
        let status = MineClearanceModule.Ins.getModuleData().status
        if (status == AbyssMazeGameStatus_AbyssMaze_Enum.End && propDie) {
            //通关提示，出现一个界面
            this.showEndView()
        }
    }

    showEndView() {
        this.stopNextTimer()
        this._time_use_1.node.parent.active = true;

        let timeInf = JSON.parse(EntranceTimeLO.get(MODULE_Common_Enum.AbyssMaze).timeConfig)
        let curDate: Date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = curDate.getDay() == 0 ? 7 : curDate.getDay();
        let timeIndex = undefined
        for (let i = 0; i < timeInf.length; i++) {
            let config = timeInf[i]
            if (config[2].includes(curDay)) {
                timeIndex = i
                break
            }
        }
        timeIndex++
        if (timeIndex > timeInf.length - 1) {
            timeIndex = 0
        }

        let next = timeInf[timeIndex];
        let nextDay = next[2][0]
        let needFixDay = 0

        let useDay = curDay
        for (let i = 1; i < 7; i++) {
            useDay = curDay + i;
            if (useDay > 7) useDay = 1
            if (useDay == nextDay) {
                needFixDay = i
                break
            }
        }


       
        let leftTime =TimerManager.Ins.getLeftTime([24, 0, 0]);

        let alltime = leftTime + (needFixDay - 1) * 24 * 60 * 60

        this._time_use_1.string = TimerManager.Ins.getFormatBySecond1(alltime)


        this._nextNodeTime = setInterval(() => {
            alltime--
            this._time_use_1.string = TimerManager.Ins.getFormatBySecond1(alltime)
        }, 1000)
    }

    updateOneMap(args1, args2) {
        let pos = args2[0][1]
        let comp = this._nodeCompDic.getValue(pos);
        let data = MineClearanceModule.Ins.getMapInfo().getValue(pos);
        comp.data = data

        this.updateProp()
        comp.showNum()
    }


    addEvents() {
        this._btn_close.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this)

        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.KnockFloor, this.updateMapInfo, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.getReward, this.updateOneMap, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.updateMapNum, this.updateMapNum, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.updateHeroList, this.updateHeroList, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.bossFind, this.warnFun, this)
        MineClearanceModule.Ins.addListener(MineClearanceModuleEventType.NextLevel, this.initMapData, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);


        BattleModule.Ins.addListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewShow(EBattleType_Battle_Enum.EBattleTypeAbyssMaze);


    }

    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.AbyssMaze,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    removeEvents() {
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this)

        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.KnockFloor, this.updateMapInfo, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.getReward, this.updateOneMap, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.updateMapNum, this.updateMapNum, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.updateHeroList, this.updateHeroList, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.bossFind, this.warnFun, this)
        MineClearanceModule.Ins.removeListener(MineClearanceModuleEventType.NextLevel, this.initMapData, this)

        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        BattleModule.Ins.removeListener(BattleModuleEventType.BattleViewClose, this._onCloseBattleResultView, this);

        BattleMgr.Ins.onViewHide(EBattleType_Battle_Enum.EBattleTypeAbyssMaze);

        this.stopTips2Time()
        this.stopNextTimer()
    }

    _onCloseBattleResultView(target: BattleModule, args: any[]): void {
        let battleVo: BattleVo = args[0];
        if (battleVo.battleType == EBattleType_Battle_Enum.EBattleTypeAbyssMaze) {
            //战斗结束,失败没有任何反应
            let findPos = undefined
            let mapInfo = MineClearanceModule.Ins.getMapInfo()
            let status = MineClearanceModule.Ins.getModuleData().status
            for (let i = 0; i < mapInfo.length; i++) {
                let info = mapInfo.getValue(i + 1)
                if (info) {
                    let type = AbyssMazeEventLO.get(info.eventId).type;
                    // if (type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
                    //     let comp=this._nodeCompDic.getValue(i+1)
                    //     comp.data
                    //     break
                    // }
                    if (type == AbyssMazeGridType_AbyssMaze_Enum.NextLevel) {
                        let comp = this._nodeCompDic.getValue(i + 1)
                        comp.data = info;
                        findPos = i + 1
                        if (status != AbyssMazeGameStatus_AbyssMaze_Enum.End) {
                            comp.openDoor()
                        }
                        break
                    }

                }
            }

            //全部翻开
            if (findPos) {
                this._nodeCompDic.foreach((key, value) => {
                    let oldData = value.data
                    let newData = mapInfo.getValue(key)
                    if ((!oldData.isTurn && newData.isTurn)) {
                        value.brokenFunc(findPos, newData)
                    }
                })
             
            }


            let battleHero = MineClearanceModule.Ins.getBattleHeroList();
            battleHero.foreach((key, value) => {
                if (value.isAlive) {
                    let comp: GameHeroItemComp = this[`_gameHeroItem${key}`]
                    comp.playSpine(2)
                }
            })

            this.updateProp()
        }

    }

    updateMapNum() {
        this._nodeCompDic.foreach((key, value) => {
            value.showNum()
        })
    }


    /**创建节点 */
    creatNode() {
        let row = 6
        let col = 5
        let allNum = 0
        for (let i = 0; i < row; i++) {
            for (let j = 0; j < col; j++) {
                allNum++
                let node = cc.instantiate(this._mineOriginItem.node)
                let comp = node.getComponent(MineItemComp);
                node.name = `mineItem${allNum}`
                comp.name = `mineItemComp${allNum}`
                this._nodePool.push(node)
                this._nodeCompDic.setValue(allNum, comp)
                let pos = this.getPosByIndex(i, j)
                node.parent = this._NodeParent_use
                node.x = pos.x
                node.y = pos.y
            }
        }
    }
    /**清空节点 */
    clearNode() {
        if (this._NodeParent_use) {
            this._NodeParent_use.children.forEach((value) => {
                value.removeFromParent();
                this._nodePool.push(value)
            })
        }
        this._nodePool.forEach((value) => {
            value.destroy()
        })
        this._nodePool.clear()
        this._nodeCompDic.clear()
    }
    /**拿到坐标 */
    getPosByIndex(row: number, col: number) {
        let x = -260
        let y = 353
        let itemLengtW = 133
        let itemLengtH = 114
        let xX = x + (col - 0) * (itemLengtW)
        let yY = y - (row - 0) * (itemLengtH)
        return { x: xX, y: yY }
    }
    destroy() {
        this.clearNode()
        super.destroy()
    }
    private _onClickCloseBtn(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        if (this._warnSP) {
            this._warnSP.node.active = false
            this._sy_img_jinggao.node.active = false
            this._warnSP.setCompleteListener(null)
        }
        this.close();
    }


    warnFun() {
        this._warnSP.node.active = true
        this._sy_img_jinggao.node.active = true
        this._warnSP.play('ui_shenyuanmigong_jg', false, true)
        this._warnSP.setCompleteListener(() => {
            this._warnSP.node.active = false
            this._sy_img_jinggao.node.active = false
            this._warnSP.setCompleteListener(null)
        })
    }
}

   // comp.brokenFunc(orindex, oriData, () => {
            //     let moveToPos = MineClearanceModule.Ins.mazeBloodPos
            //     if (moveToPos) {
            //         let maze_item_node = comp.sp_use.node
            //         let heroComp: GameHeroItemComp = this[`_gameHeroItem${moveToPos}`]
            //         let targetNode = heroComp.node
            //         let ax = targetNode.convertToWorldSpaceAR(cc.v2(0, 0));
            //         let posconve = maze_item_node.convertToNodeSpaceAR(ax)
            //         posconve.y -= 50
            //         let pos1 = maze_item_node.getPosition();
            //         let xNum = 300
            //         if (posconve.x < pos1.x) {
            //             xNum = -300
            //         }
            //         let pos2 = cc.v2(xNum, 300)
            //         this.tweenMaze = cc.tween(maze_item_node)
            //             .bezierTo(0.4, pos1, pos2, posconve)

            //             .start()
            //     }
            // })
