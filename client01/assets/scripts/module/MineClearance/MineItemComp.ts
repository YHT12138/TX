/**地图的item */
import { AbyssMazeEventLO } from "../../config/AbyssMazeEventLO";
import { AvatarLO } from "../../config/AvatarLO";
import { CreepLO } from "../../config/CreepLO";
import { HeroLO } from "../../config/HeroLO";
import { BTN_COLOR } from "../../core/constant/ClientEnum";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Json } from "../../extension/basecore/Json";
import { List } from "../../extension/basecore/List";
import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { GridInfo_AbyssMaze_S2C, AbyssMazeGridType_AbyssMaze_Enum, AbyssMazeGameStatus_AbyssMaze_Enum } from "../../proxy/proto/AbyssMazeProto";
import { AbyssMazeProxy } from "../../proxy/proxy/AbyssMazeProxy";
import { IEntityData } from "../common/entites/base/IEntityData";
import { CommonStageInfoView, ICommonStageInfoViewData } from "../common/view/CommonStageInfoView";
import { CommonTipsDialog, ICommonTipsDialogData } from "../common/view/CommonTipsDialog";
import { HeroDynamicModel } from "../hero/HeroDynamicModel";
import { MineClearanceModule, MineClearanceModuleEventType } from "./MineClearanceModule";
const { ccclass, property } = cc._decorator;





@ccclass
export class MineItemComp extends cc.Component {
    @property(cc.Label)
    numLb: cc.Label = undefined
    @property(GameSprite)
    itemIcon: GameSprite = undefined
    @property(HeroDynamicModel)//boss
    bossSpine: HeroDynamicModel = undefined
    @property(GameSpine)//播放地雷、开门
    sp_use: GameSpine = undefined
    @property(GameSpine)//播放翻牌特效
    spBaseBroken: GameSpine = undefined

    private _data: GridInfo_AbyssMaze_S2C = undefined
    private _timer: NodeJS.Timeout = undefined
    private _action: cc.Tween<cc.Node> = undefined


    /**地雷移动的动作 */
    private tweenMaze: cc.Tween = undefined

    get data() {
        return this._data
    }

    set data(value: GridInfo_AbyssMaze_S2C) {
        this._data = value
        if (value.isTurn) {
            let opacity = 0
            let ossOpacity = 0
            let type = this.getMyType()
            if (type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
                this.bossSpine.model = this.getCurBossSource()
                this.bossSpine.qualityLevel = MODEL_QUALITY.LOW

                ossOpacity = 255
            }
            else if (type == AbyssMazeGridType_AbyssMaze_Enum.NextLevel) {
                let status = MineClearanceModule.Ins.getModuleData().status
                if (status != AbyssMazeGameStatus_AbyssMaze_Enum.End) {
                    opacity = 255
                    this.itemIcon.source = `MineClearance/ui/auto/sy_img_beijing1`
                }
            }
            // else if (type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {

            // }
            else if (type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest && !value.isPass) {
                this.itemIcon.source = 'MineClearance/ui/auto/common_icon_bx'
                opacity = 255
            }
            this.itemIcon.node.opacity = opacity
            this.bossSpine.node.opacity = ossOpacity
            this.bossSpine.node.scale = 0.26
            this.bossSpine.node.y = -30
        }
        else {
            //没敲过，显示地板
            //3-9背景是背景，自己随机一个地块
            let typeNum = Math.floor(Math.random() * 6) + 3
            this.itemIcon.source = `MineClearance/ui/auto/sy_img_beijing${typeNum}`
            this.itemIcon.node.opacity = 255

            this.bossSpine.node.opacity = 0
            this.sp_use.node.opacity = 0
            this.spBaseBroken.node.opacity = 0
        }
        this.showNum()
    }



    /**
     * 
     * @param num 点击扩散的位置(从1开始计数)
     * @param newData 新数据，翻开牌之后，更新数据
     * 
     * 翻牌效果
     */
    brokenFunc(num: number, newData: GridInfo_AbyssMaze_S2C, endPos?: cc.Vec2) {
        this.stopTimer()
        let col = 5
        let clickRow = Math.floor((num - 1) / col) + 1
        let clickCol = ((num - 1) % col) + 1

        let i = this._data.pos
        let myRow = Math.floor((i - 1) / col) + 1
        let myCol = ((i - 1) % col) + 1

        let deRow = Math.abs(clickRow - myRow)
        let deCol = Math.abs(clickCol - myCol)

        let max = deRow > deCol ? deRow : deCol

        let oneTime = 200


        this._timer = setTimeout(() => {
            this.spBaseBroken.node.opacity = 255
            this.itemIcon.node.opacity = 0
            this.spBaseBroken.setCompleteListener(() => {
                this.spBaseBroken.node.opacity = 0
                this.spBaseBroken.setCompleteListener(null)
            })
            this.spBaseBroken.play('ui_shenyuanmigong_dk', false, true)
            this.data = newData
            let type = this.getMyType(newData.eventId)
            if (type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
                this.bossSpine.node.y = 1680
                this.bossAction()
            }
            else if (type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
                this.mazeSpine(endPos)
            }
            this.stopTimer()
        }, max * oneTime);
    }


    /**boss掉落 */
    bossAction() {
        this.stopAction();
        this._action = cc.tween(this.bossSpine.node)
            .to(0.6, { y: -25 })
            .call(() => {
                MineClearanceModule.Ins.dispatchEvent(MineClearanceModuleEventType.bossFind)
                this.stopAction()
                this.bossStartSp()
            })
            .start()
    }
    /**地雷爆炸 */
    mazeSpine(endPos?: cc.Vec2) {
        this.sp_use.node.opacity = 255
        this.sp_use.node.y = -35
        this.sp_use.node.x = 0
        this.sp_use.source = 'MineClearance/spine/ui_shenyuanmigong_dl/ui_shenyuanmigong_dl'
        this.sp_use.play('ui_shenyuanmigong_dl', false, true)
        if (endPos) {
            this.mazeMove(endPos)
        }
        this.sp_use.setCompleteListener(() => {
            this.sp_use.node.opacity = 0
            this.sp_use.setCompleteListener(null)
            MineClearanceModule.Ins.dispatchEvent(MineClearanceModuleEventType.updateMapNum)
        })
    }

    /**boss死亡 */
    bossDieFunc() {



    }

    /**boss特效 */
    bossStartSp() {
        this.sp_use.node.opacity = 255
        this.sp_use.node.y = -18
        this.sp_use.node.x = 0
        this.sp_use.source = 'MineClearance/spine/ui_shenyuanmigong_cwdl/ui_shenyuanmigong_cwdl_01'
        this.sp_use.play('ui_shenyuanmigong_cwdl_01', false, true)
        this.sp_use.setCompleteListener(() => {
            this.sp_use.node.opacity = 0
            this.sp_use.setCompleteListener(null)
        })
    }

    /**开门特效 */
    openDoor() {
        // this.sp_use.node.x = -5.5
        // this.sp_use.node.y = -67
        // this.sp_use.node.opacity = 255
        // this.sp_use.source = 'MineClearance/spine/ui_shenyuanmigong_km/ui_shenyuanmigong_km'
        // this.sp_use.play('ui_shenyuanmigong_km', false, true)
        // this.sp_use.setCompleteListener(() => {
        //     this.sp_use.node.opacity = 0
        //     this.itemIcon.node.opacity = 255
        //     this.itemIcon.source = `MineClearance/ui/auto/sy_img_beijing1`
        //     this.sp_use.setCompleteListener(null)
        // })
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this.clickFunc, this)
        this.spBaseBroken.node.opacity = 0
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this.clickFunc, this)
        this.stopTimer()
        this.stopAction()
        this.stopTween()

        this.spBaseBroken.node.opacity = 0
        this.spBaseBroken.setCompleteListener(null)
        this.sp_use.node.opacity = 0
        this.sp_use.setCompleteListener(null)

        this.bossSpine.node.opacity = 0
    }

    clickFunc() {

        let battle = MineClearanceModule.Ins.getBattleHeroList()
        let find = false
        for (let j = 0; j < 5; j++) {
            let heroInfo = battle.getValue(j + 1)
            if (heroInfo && heroInfo.isAlive) {
                find = true
                break
            }
        }
        let type = this.getMyType()
        //翻开的宝箱可以开
        if (!find) {
            if (type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest && !this._data.isPass && this._data.isTurn) {
                AbyssMazeProxy.Ins.TriggerEventRequest({ pos: this._data.pos }, [type, this._data.pos])
                return
            }
            PopMgr.Ins.show(i18n('您所出场队士全部阵亡，无法继续探索'))
            return
        }
        MineClearanceModule.Ins.isMazeGrid = false
        if (!this._data.isTurn) {
            let mapInfo = MineClearanceModule.Ins.getMapInfo();
            let reaData = mapInfo.getValue(this._data.pos)
            if (reaData.isTurn) {
                if (!this._timer) {
                    this.data = reaData
                }
                return
            }
            if (type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
                MineClearanceModule.Ins.isMazeGrid = true
            }
            AbyssMazeProxy.Ins.KnockFloorRequest({ pos: this._data.pos }, [this._data.pos])
        }
        else {
            if (type == AbyssMazeGridType_AbyssMaze_Enum.Boss && !this._data.isPass) {
                let info = AbyssMazeEventLO.get(this._data.eventId);
                let battleInfo = JSON.parse(info.detail);
                let dic = new Dictionary<number, string>()
                battleInfo[0].forEach((value, index) => {
                    let pos = index + 1;
                    dic.setValue(pos, Json.stringify(value))
                })
                let cost = []
                battleInfo[2].forEach((value) => {
                    let data: IEntityData = {
                        type: value[0],
                        code: value[1],
                        num: value[2],
                    }
                    cost.push(data)
                })

                let data: ICommonStageInfoViewData = {
                    creeps: dic,
                    isNoShowFightCap: true,
                    rewardList: cost,
                    rewardTitle: i18n('本关奖励'),
                    isShowFormationBtn: false,
                    challengeCB: () => {
                        AbyssMazeProxy.Ins.TriggerEventRequest({ pos: this._data.pos }, [type, this._data.pos])
                        return true;
                    },
                };
                UIMgr.Ins.open(CommonStageInfoView, UILayerType.View, data);
            }
            else if (type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest && !this._data.isPass) {
                AbyssMazeProxy.Ins.TriggerEventRequest({ pos: this._data.pos }, [type, this._data.pos])
            }
            else if (type == AbyssMazeGridType_AbyssMaze_Enum.NextLevel) {

                let prop = MineClearanceModule.Ins.getMapProp();
                let box = prop.getValue(AbyssMazeGridType_AbyssMaze_Enum.TreasureChest)
                if (box[1] > box[0]) {
                    let needTp: ICommonTipsDialogData = {
                        commonTips: i18n('尚有未拾取的宝箱，确定前往下一关'),
                        btnStyle: { cancel: { text: i18n('取消'), color: BTN_COLOR.PURPLE }, confirm: { text: i18n('领取并进入'), color: BTN_COLOR.YELLOW } },
                        clickCB: (ret: { type: number }) => {
                            if (ret.type == 1) {
                                AbyssMazeProxy.Ins.TriggerEventRequest({ pos: this._data.pos }, [type, this._data.pos])
                            }
                        }

                    }
                    UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, needTp)
                }
                else {
                    AbyssMazeProxy.Ins.TriggerEventRequest({ pos: this._data.pos }, [type, this._data.pos])
                }
            }
        }
    }




    /**
     * 
     * @param i 当前点
     * @param list 
     */
    getNeedPosList(i: number, list: List<number>): List<number> {
        //上下左右
        let num = [[0, 1], [0, -1], [1, 0], [-1, 0]]
        let col = 5
        let myRow = Math.floor((i - 1) / col) + 1
        let myCol = ((i - 1) % col) + 1
        let mapInfo = MineClearanceModule.Ins.getMapInfo();
        num.forEach((value) => {
            let findRow = value[0] + myRow
            let finCol = value[1] + myCol
            if (findRow <= 0
                || findRow > 6
                || finCol <= 0
                || finCol > 5
            ) {
                return
            }
            let findI = col * (findRow - 1) + finCol
            let info = mapInfo.getValue(findI)
            //地板、宝箱、未翻开的进入里面
            if (info) {
                let id = info.eventId;
                let type1 = this.getMyType(id)
                if (!info.isTurn && (type1 == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest || type1 == AbyssMazeGridType_AbyssMaze_Enum.Zero) && !list.contains(findI)) {
                    list.push(findI)
                    //宝箱不进入
                    if (type1 == AbyssMazeGridType_AbyssMaze_Enum.Zero) {
                        list = this.getNeedPosList(findI, list)
                    }
                }
            }
        })
        return list
    }


    /**计算num */
    showNum() {
        let type = this.getMyType()
        if (this._data.isTurn && (type == AbyssMazeGridType_AbyssMaze_Enum.Zero || type == AbyssMazeGridType_AbyssMaze_Enum.Mine || (type == AbyssMazeGridType_AbyssMaze_Enum.TreasureChest && this._data.isPass))) {
            //遍历找
            let num = [[0, -1], [0, 1], [1, 0], [-1, 0], [1, 1], [1, -1], [-1, 1], [-1, -1]]
            let col = 5
            let i = this._data.pos
            let myRow = Math.floor((i - 1) / col) + 1
            let myCol = ((i - 1) % col) + 1
            let mapInfo = MineClearanceModule.Ins.getMapInfo();
            let showNum = 0
            num.forEach((value) => {
                let findRow = value[0] + myRow
                let finCol = value[1] + myCol
                if (findRow <= 0
                    || findRow > 6
                    || finCol <= 0
                    || finCol > 5) {
                    return
                }
                let findI = 5 * (findRow - 1) + finCol
                let info = mapInfo.getValue(findI)
                if (info) {
                    let id = info.eventId;
                    let type1 = this.getMyType(id)
                    if (!info.isTurn && type1 == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
                        showNum++
                    }
                }
            })
            if (showNum > 0) {
                this.numLb.node.opacity = 255
                this.numLb.string = String(showNum)
            }
            else {
                this.numLb.node.opacity = 0
            }
        }
        else {
            this.numLb.node.opacity = 0
        }
    }

    stopAction() {
        if (this._action) {
            this._action.stop()
            this._action = undefined
        }
    }

    stopTimer() {
        if (this._timer) {
            clearTimeout(this._timer)
            this._timer = undefined
        }
    }

    getMyType(id?: number) {
        let useID = id ?? this._data.eventId
        return AbyssMazeEventLO.get(useID).type
    }

    getCurBossSource() {
        let info = AbyssMazeEventLO.get(this._data.eventId);
        let battleInfo = JSON.parse(info.detail)[0];
        let code = undefined
        for (let i = 0; i < battleInfo.length; i++) {
            let data = battleInfo[i];
            if (data[1] == 1) {
                code = data[0]
                break
            }
        }
        if (!code) {
            code = battleInfo[0][0]
        }
        let creepInfo = CreepLO.get(code);
        let config = HeroLO.get(creepInfo.heroId);
        let avaCig = AvatarLO.get(config.avatarCode);
        return `model/${avaCig.model}/${avaCig.model}`
    }

    stopTween() {
        if (this.tweenMaze) {
            this.tweenMaze.stop();
            this.tweenMaze = undefined
        }
    }


    mazeMove(endPos: cc.Vec2) {
        this.stopTween()
        let pos1 = this.sp_use.node.getPosition()
        let xNum = 300
        if (endPos.x < pos1.x) {
            xNum = -300
        }
        let pos2 = cc.v2(xNum, 300)
        this.tweenMaze = cc.tween(this.sp_use.node)
            .bezierTo(0.4, pos1, pos2, endPos)
            .call(() => {
                this.stopTween()
                MineClearanceModule.Ins.dispatchEvent(MineClearanceModuleEventType.updateHeroList)
            })
            .start()
    }

    // if (max >= 2) {
    //     return
    // }
    // Zero = 0,		//无状态
    //     TreasureChest = 1,		//宝箱
    //     Mine = 2,		//地雷
    //     Boss = 3,		//Boss
    //     NextLevel = 4,		//下一关

    // this.spBaseBroken.node.active = true
    // this.itemIcon.node.opacity = 0
    // this.spBaseBroken.setCompleteListener(() => {
    //     this.data = newData
    //     if (newData.type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
    //         this.bossSpine.node.y = 1680
    //         this.bossAction()
    //     }
    //     else if (newData.type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
    //         this.mazeSpine()
    //     }
    //     this.spBaseBroken.node.active = false
    //     this.spBaseBroken.setCompleteListener(null)
    // })
    // this.spBaseBroken.play('ui_shenyuanmigong_dk', false, true)
    // this.stopTimer()
    // return
    // let col = 5
    // let a = {}
    // for (let i = 1; i < 31; i++) {
    //     let myRow = Math.floor((i - 1) / col) + 1
    //     let myCol = ((i - 1) % col) + 1
    //     a[i] = { myRow, myCol }
    // }
    // console.log(a)
    // this.data = newData
    // if (newData.type == AbyssMazeGridType_AbyssMaze_Enum.Boss) {
    //     this.bossSpine.node.y = 1680
    //     this.bossAction()
    // }
    // else if (newData.type == AbyssMazeGridType_AbyssMaze_Enum.Mine) {
    //     this.mazeSpine()
    // }
}
