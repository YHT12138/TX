
import { NihilityLO } from "../../../../config/NihilityLO";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { List } from "../../../../extension/basecore/List";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { MinGameModule } from "../../MinGameModule";
import MinGameFlyMoonBullet from "./MinGameFlyMoonBullet";
import { MinGameFlyMoonView } from "./MinGameFlyMoonView";


export class MinGameFlyMoonTools {
    private static _instance: MinGameFlyMoonTools;
    public static get Ins(): MinGameFlyMoonTools {
        if (!this._instance) {
            this._instance = new MinGameFlyMoonTools();
        }
        return this._instance;
    }


    /**对象池 */
    private _nodePool = new List<cc.Node>()
    /**对象池池子最大值 */
    public maxNum: number = 8
    /**当前被点击的 */
    public curClickIndex: number = undefined
    /**难度 */
    public baseNum: number = 13

    /**连击lb */
    private _comboLb: cc.Label = undefined
    /**总共需要创建多少子弹 */
    public needCreatorNum: number = 0
    /**已经创建过的 */
    public hasCreatorNum: number = 0


    private _timeScale: number = 1.3

    private _comboNumber: number = 0
    set comboNumber(value: number) {
        this._comboNumber = value
        if (this._comboNumber >= 2) {
            this._comboLb.string = JSON.stringify(this._comboNumber)
        }
        else {
            this._comboLb.string = '0'
        }
    }
    get comboNumber() {
        return this._comboNumber
    }

    private _id: number = 0
    set id(value: number) {
        this._id = value
        let config = NihilityLO.get(this.id)
        let danceConfig = JSON.parse(config.dance)
        this._bulletCount = danceConfig[0]
        this._roundCount = danceConfig[1]
        this._speed = danceConfig[2]
        this._levelConfig = []

        let tem = []
        for (let i = 0; i < this._bulletCount; i++) {
            this._levelConfig.push(1)
        }
        for (let i = 0; i < this._roundCount; i++) {
            tem.push({
                index: i,
                count: 1
            })
        }

        for (let i = this._roundCount; i < this._bulletCount; i++) {
            let addIndex = Math.floor(Math.random() * tem.length)
            tem[addIndex].count++
            if (tem[addIndex].count == 3) {
                this._levelConfig[tem[addIndex].index] = tem[addIndex].count
                tem.splice(addIndex, 1)
            }
        }
        for (let i = 0; i < tem.length; i++) {
            this._levelConfig[tem[i].index] = tem[i].count
        }
    }
    get id() {
        return this._id
    }
    private _bulletCount: number = 0
    get bulletCount() {
        return this._bulletCount
    }
    private _roundCount: number = 0
    private _speed: number = 1
    private _levelConfig: number[] = []
    get speed() {
        return this._speed
    }

    /**设置连击lb */
    setComboLb(lb: cc.Label) {
        this._comboLb = lb
    }



    /**分数 */
    private numClick: number = 0
    /**得分 */
    addClickNum(score: number) {
        this.numClick += score
        this._showLb.string = (this.numClick) + i18n('分')
        if (this.numClick >= this._bulletCount / 2) {
            UIMgr.Ins.close(MinGameFlyMoonView)
            this.resetData()
            MinGameModule.Ins.minGameCallBack(MinGameModule.Ins, [{
                isSuccess: true,
                level: this.id
            }])
        }
    }
    /**重置分数 */
    resetNumClick() {
        this.numClick = 0
        this._showLb.string = (this.numClick) + i18n('分')
    }


    private _creator_node: cc.Node = undefined
    /**设置创建的基础节点（一般不会用到） */
    setBaseNode(node: cc.Node) {
        this._creator_node = node
    }


    /**这场游戏的分数显示label */
    private _showLb: cc.Label = undefined
    setShowLb(lb: cc.Label) {
        this._showLb = lb
    }

    /**对象池内部添加节点(会执行移除父节点逻辑和设置原始状态)*/
    addNode(node: cc.Node) {
        node.removeFromParent();
        let length = this._nodePool.length;
        if (length > this.maxNum) {
            node.destroy()
            return
        }

        let comp = node.getComponent(MinGameFlyMoonBullet)
        if (!comp) {
            node.destroy()
            console.warn('错误添加节点,节点不包含flyMoonBullet')
            return
        }
        comp.setNodeOriginal()
        this._nodePool.push(node)
    }

    /**拿节点使用 */
    getNode(): cc.Node {
        let node = this._nodePool.pop();
        if (node) {
            return node
        }
        else {
            node = cc.instantiate(this._creator_node);
            let comp = node.getComponent(MinGameFlyMoonBullet);
            node.removeFromParent();
            comp.setNodeOriginal()
        }
        return node
    }

    private _handle: NodeJS.Timeout = undefined

    stopHand() {
        if (this._handle) {
            clearTimeout(this._handle)
            this._handle = undefined
        }
    }

    /**回收节点（后续循环使用） */
    recoverNode(node: cc.Node) {
        this.hasCreatorNum++
        this.addNode(node)
        if (this.hasCreatorNum >= this.needCreatorNum) {
            this.stopHand()
            this._handle = setTimeout(() => {
                //全部回收完毕
                if (this.numClick >= this._bulletCount / 2) {
                    MinGameModule.Ins.minGameCallBack(MinGameModule.Ins, [{
                        isSuccess: true,
                        level: this.id
                    }])
                } else {
                    MinGameModule.Ins.minGameCallBack(MinGameModule.Ins, [{
                        isSuccess: false,
                        level: this.id
                    }])
                }
                this.stopHand()
                UIMgr.Ins.close(MinGameFlyMoonView)
            }, 2000)
        }
    }

    /**清空节点创建的内存 */
    clearAllNode() {
        this._nodePool.forEach((value) => {
            value.removeFromParent()
            value.destroy()
        })
        this._nodePool.clear()
        this._prefectSpine.setCompleteListener(null)
        this._missSpine.setCompleteListener(null)
        this._goodSpine.setCompleteListener(null)
        this._missSpine = undefined
        this._goodSpine = undefined
        this._prefectSpine = undefined
        this._comboLb = undefined
        this._creator_node = undefined
    }


    /**c重置数据 */
    resetData() {
        this.curClickIndex = undefined
        this.needCreatorNum = 0;
        this.hasCreatorNum = 0
        this.comboNumber = 0
        this.resetNumClick()
        this.stopHand()
        if (this._missSpine) {
            this._missSpine.node.active = false
        }
        if (this._prefectSpine) {
            this._prefectSpine.node.active = false
        }
        if (this._goodSpine) {
            this._goodSpine.node.active = false
        }
    }

    private _missScore: number = 0  //miss得分
    private _prefectScore: number = 1 //击中得分
    private _goodScore: number = 2 //完美击中得分

    /**拿到关卡配置 */
    getLevelConfig() {
        return this._levelConfig
    }


    /**good分数 */
    getGoodNum() {
        return this._goodScore
    }

    /**miss分数 */
    getMissNum() {
        return this._missScore
    }

    /**prefct分数 */
    getPrefctNum() {
        return this._prefectScore
    }

    /**拿到池子数量 */
    getPoolNum() {
        return this._nodePool.length
    }


    //特效区域

    private _goodSpine: GameSpine = undefined
    private _missSpine: GameSpine = undefined
    private _prefectSpine: GameSpine = undefined

    /**设置good特效 */
    setGoodSpine(sp: GameSpine) {
        this._goodSpine = sp
    }
    /**设置miss特效 */
    setMissSpine(sp: GameSpine) {
        this._missSpine = sp
    }
    /**设置完美特效 */
    setPrefectSpine(sp: GameSpine) {
        this._prefectSpine = sp
    }



    /**播放good特效 */
    playGoodSpine() {
        this._missSpine.node.active = false
        this._prefectSpine.node.active = false

        let playGood = () => {
            this._goodSpine.timeScale = this._timeScale
            this._goodSpine.setAnimation(0, 'ui_good', false)

            this._goodSpine.setCompleteListener(() => {
                this._goodSpine.node.active = false
                this._goodSpine.setCompleteListener(null)
            })
        }
        this._goodSpine.node.active = true

        if (this._goodSpine.isLoaded) {
            playGood();
        } else {
            this._goodSpine.setLoadCompletedHandle(() => {
                this._goodSpine.setLoadCompletedHandle(null);
                playGood();
            });
        }
    }

    /**播放失败特效 */
    playMissSpine() {
        this._prefectSpine.node.active = false
        this._goodSpine.node.active = false

        let playMiss = () => {
            this._missSpine.timeScale = this._timeScale
            this._missSpine.setAnimation(0, 'ui_miss', false)

            this._missSpine.setCompleteListener(() => {
                this._missSpine.node.active = false
                this._missSpine.setCompleteListener(null)
            })
        }

        this._missSpine.node.active = true
        if (this._missSpine.isLoaded) {
            playMiss();
        } else {
            this._missSpine.setLoadCompletedHandle(() => {
                this._missSpine.setLoadCompletedHandle(null);
                playMiss();
            });
        }
    }
    /**播放完美特效 */
    playPrefectSpine() {
        this._missSpine.node.active = false
        this._goodSpine.node.active = false

        let playPrefect = () => {
            this._prefectSpine.timeScale = this._timeScale
            this._prefectSpine.setAnimation(0, 'ui_perfect', false)

            this._prefectSpine.setCompleteListener(() => {
                this._prefectSpine.node.active = false
                this._prefectSpine.setCompleteListener(null)
            })
        }

        this._prefectSpine.node.active = true
        if (this._prefectSpine.isLoaded) {
            playPrefect();
        } else {
            this._prefectSpine.setLoadCompletedHandle(() => {
                this._prefectSpine.setLoadCompletedHandle(null);
                playPrefect();
            });
        }
    }

}