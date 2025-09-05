
import { ListView } from "../../../../component/ui/list/ListView";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { AudioEventType } from "../../../../extension/audio/AudioEventType";
import { AudioMgr } from "../../../../extension/audio/AudioMgr";
import { AudioPlayer } from "../../../../extension/audio/AudioPlayer";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { DoCommonOperationR_Activity_S2C, EActivityType_Activity_Enum, GetCommonRewardR_Activity_S2C } from "../../../../proxy/proto/ActivityProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { SettingModule } from "../../../setting/SettingModule";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import flyMoonBullet from "./flyMoonBullet";
import { flyMoonTools } from "./flyMoonTools";
import { FlyTips } from "./FlyTips";


@RefClass
export class FlyMoonView extends BaseView {
    private _bulletLayer: cc.Node;
    private _flyBulletNode: cc.Node;
    private _lbNode: cc.Label;
    private _ColorBtn: CommonButtonComponent;
    private _taskPartNode: cc.Node;
    private _gamePartNode: cc.Node;
    private _numTimes: cc.Label;

    private _tips_list: ListView;



    private _comboLb: cc.Label;
    private _btnClose: GameButton;
    private _btn_1: cc.Node;
    private _btn_2: cc.Node;
    private _posClick: cc.Node;
    private _popShine_good: GameSpine;
    private _popShine_miss: GameSpine;
    private _popShine_prefect: GameSpine;
    private _MainSpine: GameSpine;
    private _bgm: AudioPlayer = undefined


    protected actCode = EActivityType_Activity_Enum.FairyFlying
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


    protected bulletIcon1 = 'activity/ui/flyMoon/auto/zqhd_icon_xyb1'
    protected bulletIcon2 = 'activity/ui/flyMoon/auto/zqhd_icon_xyb2'

    private _tweens: cc.Tween[] = []

    protected init(root: cc.Node): void {
        super.init(root)
        this._bulletLayer = this.ResBase.getNode("bulletLayer");
        this._flyBulletNode = this.ResBase.getNode("flyBulletNode");
        //设置远一点，防止露馅
        this._flyBulletNode.x = -3000
        flyMoonTools.Ins.setBaseNode(this._flyBulletNode)
        this._lbNode = this.ResBase.getComponent("lbNode", cc.Label);
        flyMoonTools.Ins.setShowLb(this._lbNode)
        this._comboLb = this.ResBase.getComponent("comboLb", cc.Label);
        flyMoonTools.Ins.setComboLb(this._comboLb)
        this._taskPartNode = this.ResBase.getNode("taskPartNode");
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);
        this._gamePartNode = this.ResBase.getNode("gamePartNode");
        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._numTimes = this.ResBase.getComponent("numTimes", cc.Label);
        this._btn_2 = this.ResBase.getNode("btn_2");
        this._btn_1 = this.ResBase.getNode("btn_1");
        this._posClick = this.ResBase.getNode("posClick");

        this._MainSpine = this.ResBase.getComponent("MainSpine", GameSpine);

        this._popShine_miss = this.ResBase.getComponent("popShine_miss", GameSpine);
        flyMoonTools.Ins.setMissSpine(this._popShine_miss)
        this._popShine_prefect = this.ResBase.getComponent("popShine_prefect", GameSpine);
        flyMoonTools.Ins.setPrefectSpine(this._popShine_prefect)
        this._popShine_good = this.ResBase.getComponent("popShine_good", GameSpine);
        flyMoonTools.Ins.setGoodSpine(this._popShine_good)

        this.creatorAllBullet()
        flyMoonTools.Ins.initFlyMoonData(this.actCode)

        this._tips_list = this.ResBase.getComponent("tips_list", ListView);


        this._tips_list.setItemComponent(FlyTips)
    }

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/flyMoonView'
        this.isOpaque = true
    }

    public updateView(args: any): void {
        this._gamePartNode.active = false;
        this._taskPartNode.active = true
        //全部隐藏
        this._popShine_good.node.active = false
        this._popShine_prefect.node.active = false
        this._popShine_miss.node.active = false
        this._comboLb.string = '0'
        this.updateTimes()
        this._MainSpine.play('daiji', true)
        this._tips_list.dataProvider = flyMoonTools.Ins.string_desc_1

    }

    /**更新剩余次数 */
    updateTimes() {
        let a = ActivityModule.Ins.getData(this.actCode);
        this._numTimes.string = a.times + i18n("次")

    }

    /**是否有游戏机会 */
    isHaveTime() {
        let a = ActivityModule.Ins.getData(this.actCode);
        return a.times > 0
    }


    /**开始游戏 */
    gameStart_fly() {
        if (!this.isHaveTime()) {
            PopMgr.Ins.show(i18n('次数不足'))
            return
        }
        this._MainSpine.play('tiaowu', true)
        this.resetData()
        flyMoonTools.Ins.resetData()
        this.game_star_flyMoon()

        let levelConfig = flyMoonTools.Ins.getLevelConfig();
        let colorType = Math.floor(Math.random() * levelConfig.length)

        this._gamePartNode.active = true;
        this._taskPartNode.active = false

        this.curConfig = levelConfig[colorType]

        //总波束
        this.allRound = this.curConfig.length;
        this.curConfig.forEach((value) => {
            flyMoonTools.Ins.needCreatorNum += value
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
        let time_round = 450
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
            // }
            // else {
            //     this.stopOneRoundTimer()
            //     this.curRound++;
            //     if (this.curRound < this.allRound) {
            //         //再来一波
            //         this.productionWave()
            //         // this.roundHandle = setTimeout(() => {
            //         //     this.productionWave()
            //         // }, time_round)
            //     }
            //     else {
            //         //全部产生完了，重置数据
            //         this.resetData();
            //     }
            // }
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
        let node = flyMoonTools.Ins.getNode();
        node.parent = this._bulletLayer
        let comp = node.getComponent(flyMoonBullet)
        let colorType = Math.round(Math.random()) + 1
        comp.setIconType(colorType, index, colorType == 1 ? this.bulletIcon1 : this.bulletIcon2)
    }



    //数量不多，所以我们直接创建拿来用
    creatorAllBullet() {
        let needNum = flyMoonTools.Ins.maxNum
        let haveNum = flyMoonTools.Ins.getPoolNum()
        if (haveNum >= needNum) {
            return
        }
        for (let i = 0; i < needNum; i++) {
            let node = cc.instantiate(this._flyBulletNode);
            flyMoonTools.Ins.addNode(node)
        }
    }

    destroy() {
        if (this._bulletLayer) {
            this._bulletLayer.children.forEach((value) => {
                flyMoonTools.Ins.addNode(value)
            })
        }

        this.recoverBgm()
        flyMoonTools.Ins.clearAllNode()
    }

    /**回去主界面 */
    backMainView(arg1, arg2) {
        let code = arg2[0]
        if (code == this.actCode) {
            this._gamePartNode.active = false;
            this._taskPartNode.active = true
            this.updateTimes()
            this._MainSpine.play('daiji', true)
            this.recoverAudio()

            this._tweens.forEach(e => {
                e.stop()
            })
            this._tweens.length = 0
        }
    }

    addEvents() {
        super.addEvents()
        this._ColorBtn.addListener(BtnEventType.OnTouchTap, this.gameStart_fly, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.backMainView, this)
        this._btnClose.addListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        this._btn_1.on(cc.Node.EventType.TOUCH_START, this.btn1CallBack, this)
        this._btn_2.on(cc.Node.EventType.TOUCH_START, this.btn2CallBack, this)

    }

    removeEvents() {
        super.removeEvents()
        this._ColorBtn.removeListener(BtnEventType.OnTouchTap, this.gameStart_fly, this)
        this._btnClose.removeListener(BtnEventType.OnTouchTap, this._onBtnCloseTap, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle_17, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.backMainView, this)
        this._btn_1.off(cc.Node.EventType.TOUCH_START, this.btn1CallBack, this)
        this._btn_2.off(cc.Node.EventType.TOUCH_START, this.btn2CallBack, this)
        this.resetData()
        this.clearNode()
        this.recoverBgm()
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
        this._tweens.push(tween)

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
        this._tweens.push(tween)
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
        this._tweens.push(tween)
    }


    playSound() {

        AudioMgr.Ins.playSound('activity_gu_1');

    }


    public commonOperationHandle_17(source: any, args: any[]) {
        let code = args && args[0][0].code
        if (!code || code != this.actCode) return

        let s2c: DoCommonOperationR_Activity_S2C | GetCommonRewardR_Activity_S2C = args[1]

        // let data = JSON.parse(s2c.info)
        // ActivityModule.Ins.setData(code, data)
        EntityDataParser.Ins.handleClientRewardAndCost(s2c.clientReward, (<any>s2c).clientCost, true);
    }


    clearNode() {
        let temp = this._bulletLayer.children.concat([])
        temp.forEach((value) => {
            flyMoonTools.Ins.addNode(value)
        })
    }


    /**游戏开始 */
    game_star_flyMoon() {
        if (SettingModule.Ins.bgmEnable) {
            if (!this._bgm) {
                this._bgm = PoolMgr.Ins.impl(AudioPlayer);
            }
            //侦听加载完成事件
            this._bgm.addListener(AudioEventType.LoadComplete, this.bgmLoadComplete, this);
            // //预加载背景音乐
            this._bgm.preload(AudioMgr.Ins.getBgmPath("mid-autumn_3"));
            this._bgm.play(AudioMgr.Ins.bgmVolume, false);
        }
    }

    bgmLoadComplete() {
        AudioMgr.Ins.pauseBgm();

    }

    /**游戏结束 */
    recoverAudio() {
        this.recoverBgm()
        if (SettingModule.Ins.bgmEnable) {
            AudioMgr.Ins.resumeBgm();
        }
    }


    recoverBgm() {
        if (this._bgm != null) {
            this._bgm.stop()
            this._bgm.removeListener(AudioEventType.LoadComplete, this.bgmLoadComplete, this)
            PoolMgr.Ins.recover(this._bgm);
            this._bgm = null;
        }
    }

    private _onBtnCloseTap() {
        if (this.roundHandle || this._oneRoundHandle) {
            this.resetData()
            this._gamePartNode.active = false;
            this._taskPartNode.active = true
            this.updateTimes()
            this._MainSpine.play('daiji', true)
            this.recoverAudio()

            this._tweens.forEach(e => {
                e.stop()
            })
            this._tweens.length = 0
            this.clearNode()
        } else {
            this.close()
        }
    }

}