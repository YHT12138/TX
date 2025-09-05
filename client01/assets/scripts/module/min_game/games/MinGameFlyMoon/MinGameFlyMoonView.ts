/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-12-20 17:00:37
 * @LastEditors: yf
 * @LastEditTime: 2022-12-20 18:14:59
 */

import { UIMgr } from "../../../../core/manager/UIMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { AudioEventType } from "../../../../extension/audio/AudioEventType";
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { AudioPlayer } from "../../../../extension/audio/AudioPlayer";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import MinGameFlyMoonBullet from "./MinGameFlyMoonBullet";
import { MinGameFlyMoonTools } from "./MinGameFlyMoonTools";
import { DeviceUtils } from "../../../../extension/utils/DeviceUtils";



@RefClass
export class MinGameFlyMoonView extends BaseView {
    private _bulletLayer: cc.Node;
    private _flyBulletNode: cc.Node;

    private _comboLb: cc.Label;
    private _btn_1: cc.Node;
    private _btn_2: cc.Node;
    private _posClick: cc.Node;
    private _popShine_good: GameSpine;
    private _popShine_miss: GameSpine;
    private _popShine_prefect: GameSpine;
    private _MainSpine: GameSpine;
    private _bgm: AudioPlayer = undefined
    private _reStar: CommonButtonComponent;
    private _exit: CommonButtonComponent;
    private _tittleNode: cc.Widget;


    private _lb_title: GameLabel;
    private _lb_needGrade: GameLabel;
    private _lb_curGrade: GameLabel;

    /**总波数 */
    private allRound: number = 0;
    /**当前波数 */
    private curRound: number = 0
    /**当前配置 */
    private curConfig = undefined
    /**波数定时器 */
    private roundHandle: NodeJS.Timeout = undefined
    /**当前创建的序号 */
    private _curIndex: number = 0

    /**这一波的定时器 */
    private _oneRoundHandle: NodeJS.Timer = undefined


    protected init(root: cc.Node): void {
        super.init(root)
        this._bulletLayer = this.ResBase.getNode("bulletLayer");
        this._flyBulletNode = this.ResBase.getNode("flyBulletNode");
        //设置远一点，防止露馅
        this._flyBulletNode.x = -3000
        MinGameFlyMoonTools.Ins.setBaseNode(this._flyBulletNode)
        this._comboLb = this.ResBase.getComponent("comboLb", cc.Label);
        MinGameFlyMoonTools.Ins.setComboLb(this._comboLb)

        this._btn_2 = this.ResBase.getNode("btn_2");
        this._btn_1 = this.ResBase.getNode("btn_1");
        this._posClick = this.ResBase.getNode("posClick");

        this._MainSpine = this.ResBase.getComponent("MainSpine", GameSpine);

        this._lb_title = this.ResBase.getComponent("lb_title", GameLabel);
        this._lb_needGrade = this.ResBase.getComponent("lb_needGrade", GameLabel);
        this._lb_curGrade = this.ResBase.getComponent("lb_curGrade", GameLabel);
        MinGameFlyMoonTools.Ins.setShowLb(this._lb_curGrade)

        this._tittleNode = this.ResBase.getComponent("tittleNode", cc.Widget);

        this._popShine_miss = this.ResBase.getComponent("popShine_miss", GameSpine);
        MinGameFlyMoonTools.Ins.setMissSpine(this._popShine_miss)
        this._popShine_prefect = this.ResBase.getComponent("popShine_prefect", GameSpine);
        MinGameFlyMoonTools.Ins.setPrefectSpine(this._popShine_prefect)
        this._popShine_good = this.ResBase.getComponent("popShine_good", GameSpine);
        MinGameFlyMoonTools.Ins.setGoodSpine(this._popShine_good)
        this._reStar = this.ResBase.getComponent("reStar", CommonButtonComponent);
        this._exit = this.ResBase.getComponent("exit", CommonButtonComponent);

        this.creatorAllBullet()

    }

    public constructor() {
        super();
        this.skinName = 'min_game/prefabs/games/MinGameFlyMoonView'
        this.isOpaque = true
    }

    initRunData(params) {
        MinGameFlyMoonTools.Ins.id = params.id
        this._lb_title.string = i18n`第${params.id}关`
        this._lb_needGrade.string = i18n`${MinGameFlyMoonTools.Ins.bulletCount / 2}分`
        this._tittleNode.enabled = true
        this._tittleNode.updateAlignment()
        let cur = this._tittleNode.node.y
        let needDown = DeviceUtils.Ins.statusBarHeight
        this._tittleNode.node.y = cur - needDown
        this._tittleNode.enabled = false
    }

    public updateView(args: any): void {
        this.gameStart_fly()
    }

    /**开始游戏 */
    gameStart_fly() {
        this._MainSpine.play('tiaowu', true)
        this.resetData()
        MinGameFlyMoonTools.Ins.resetData()
        this.game_star_flyMoon()

        this.curConfig = MinGameFlyMoonTools.Ins.getLevelConfig();

        //总波束
        this.allRound = this.curConfig.length;
        this.curConfig.forEach((value) => {
            MinGameFlyMoonTools.Ins.needCreatorNum += value
        })

        this.productionWave();
    }

    /**产生一波 */
    productionWave() {
        this.stopTimer()
        this.stopOneRoundTimer()
        //每一只(相距大概150像素（150/speed）)
        let time = 750
        //每一波
        let time_round = 450 / MinGameFlyMoonTools.Ins.speed
        let max = this.curConfig[this.curRound];
        let a = 0
        this._oneRoundHandle = setInterval(() => {
            // if (a < max) {
            this.creatorBullet()
            a++
            if (a >= max) {
                this.stopOneRoundTimer()
                this.curRound++;
                if (this.curRound < this.allRound) {
                    //再来一波
                    this.roundHandle = setTimeout(() => {
                        this.productionWave()
                    }, time_round)
                }
                else {
                    //全部产生完了，重置数据
                    this.resetData();
                }
            }
        }, time)
    }

    /**清除每一波的定时器 */
    stopTimer() {
        if (this.roundHandle) {
            clearTimeout(this.roundHandle);
            this.roundHandle = undefined
        }
    }

    /**清除这一波的定时器 */
    stopOneRoundTimer() {
        if (this._oneRoundHandle) {
            clearInterval(this._oneRoundHandle);
            this._oneRoundHandle = undefined
        }

    }



    /**重置小游戏数据 */
    resetData() {
        this.allRound = 0;
        this.curRound = 0
        this.curConfig = undefined;
        this._curIndex = 0
        this.stopTimer()
        this.stopOneRoundTimer()
    }


    /**产生一个子弹并且初始化（只生成子弹） */
    creatorBullet() {
        let index = ++this._curIndex
        let node = MinGameFlyMoonTools.Ins.getNode();
        node.parent = this._bulletLayer
        let comp = node.getComponent(MinGameFlyMoonBullet)
        let colorType = Math.round(Math.random()) + 1
        comp.setIconType(colorType, index)
    }



    //数量不多，所以我们直接创建拿来用
    creatorAllBullet() {
        let needNum = MinGameFlyMoonTools.Ins.maxNum
        let haveNum = MinGameFlyMoonTools.Ins.getPoolNum()
        if (haveNum >= needNum) {
            return
        }
        for (let i = 0; i < needNum; i++) {
            let node = cc.instantiate(this._flyBulletNode);
            MinGameFlyMoonTools.Ins.addNode(node)
        }
    }

    destroy() {
        if (this._bulletLayer) {
            this._bulletLayer.children.forEach((value) => {
                MinGameFlyMoonTools.Ins.addNode(value)
            })
        }

        this.recoverBgm()
        MinGameFlyMoonTools.Ins.clearAllNode()
    }

    addEvents() {
        super.addEvents()

        this._btn_1.on(cc.Node.EventType.TOUCH_START, this.btn1CallBack, this)
        this._btn_2.on(cc.Node.EventType.TOUCH_START, this.btn2CallBack, this)
        this._reStar.addListener(BtnEventType.OnTouchEnd, this.reStartFun, this)
        this._exit.addListener(BtnEventType.OnTouchEnd, this.exitFun, this)

    }

    removeEvents() {
        super.removeEvents()

        this._btn_1.off(cc.Node.EventType.TOUCH_START, this.btn1CallBack, this)
        this._btn_2.off(cc.Node.EventType.TOUCH_START, this.btn2CallBack, this)
        this._exit.removeListener(BtnEventType.OnTouchEnd, this.exitFun, this)
        this._reStar.removeListener(BtnEventType.OnTouchEnd, this.reStartFun, this)

        this.resetData()
        this.clearNode()
        this.recoverBgm()
    }

    /**重新开始 */
    reStartFun() {
        let needTp: ICommonTipsDialogData = {
            commonTips: '确定重新开始游戏？',
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    this.resetData()
                    this.clearNode()
                    this.recoverBgm()
                    MinGameFlyMoonTools.Ins.resetData()
                    setTimeout(() => {
                        this.gameStart_fly()
                    }, 500);
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.Tooltip, needTp)




    }

    /**退出游戏 */
    exitFun() {

        let needTp: ICommonTipsDialogData = {
            commonTips: '确定退出游戏？',
            clickCB: (ret: { type: number }) => {
                if (ret.type == 1) {
                    MinGameFlyMoonTools.Ins.resetData()
                    this.close()
                }
            }
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.Tooltip, needTp)
    }

    btn1CallBack() {
        let tween = undefined
        tween = cc.tween(this._btn_1)
            .to(0.05, { scale: 0.95 })
            .to(0.05, { scale: 1 })
            .call(() => {
                tween = undefined
            })
            .start()

        this.tweenAperture()
        this.playSound()
    }


    btn2CallBack() {
        let tween = undefined
        tween = cc.tween(this._btn_2)
            .to(0.05, { scale: 0.95 })
            .to(0.05, { scale: 1 })
            .call(() => {
                tween = undefined
            })
            .start()
        this.tweenAperture()
        this.playSound()
    }


    //按钮点击带动光圈点击
    tweenAperture() {
        let tween = undefined
        tween = cc.tween(this._posClick)
            .to(0.05, { scale: 1.1 })
            .to(0.05, { scale: 1.2 })
            .call(() => {
                tween = undefined
            })
            .start()
    }


    playSound() {
        AudioMgr.Ins.playSound('activity_gu_1');
    }

    clearNode() {
        this._bulletLayer.children.forEach((value) => {
            MinGameFlyMoonTools.Ins.addNode(value)
        })

        this._bulletLayer.children.forEach((value) => {
            value.removeFromParent()
            value.destroy()
        })

    }


    /**游戏开始 */
    game_star_flyMoon() {
        if (!this._bgm) {
            this._bgm = PoolMgr.Ins.impl(AudioPlayer);
        }
        //侦听加载完成事件
        this._bgm.addListener(AudioEventType.LoadComplete, this.bgmLoadComplete, this);
        // //预加载背景音乐
        this._bgm.preload(AudioMgr.Ins.getBgmPath("mid-autumn_3"));
        this._bgm.play(AudioMgr.Ins.bgmVolume, false);
    }

    bgmLoadComplete() {
        AudioMgr.Ins.pauseBgm();

    }

    /**游戏结束 */
    recoverAudio() {
        this.recoverBgm()
        AudioMgr.Ins.resumeBgm();
    }


    recoverBgm() {
        if (this._bgm != null) {
            this._bgm.stop()
            this._bgm.removeListener(AudioEventType.LoadComplete, this.bgmLoadComplete, this)
            PoolMgr.Ins.recover(this._bgm);
            this._bgm = null;
        }
    }

}