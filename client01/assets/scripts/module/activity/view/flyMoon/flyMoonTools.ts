
import { List } from "../../../../extension/basecore/List";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { DoCommonOperation_Activity_C2S } from "../../../../proxy/proto/ActivityProto";
import { ActivityModule } from "../../ActivityModule";
import flyMoonBullet from "./flyMoonBullet";


export class flyMoonTools {


    private static _instance: flyMoonTools;
    public static get Ins(): flyMoonTools {
        if (!this._instance) {
            this._instance = new flyMoonTools();
        }
        return this._instance;
    }


    /**对象池 */
    private _nodePool = new List<cc.Node>()
    /**当前被点击的 */
    public curClickIndex: number = undefined
    /**难度 */
    public baseNum: number = 13
    /**池子最大值 */
    public maxNum: number = 8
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

        let comp = node.getComponent(flyMoonBullet)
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
            let comp = node.getComponent(flyMoonBullet);
            node.removeFromParent();
            comp.setNodeOriginal()
        }
        return node
    }
    /**回收节点（后续循环使用） */
    recoverNode(node: cc.Node) {
        this.hasCreatorNum++
        this.addNode(node)
        if (this.hasCreatorNum >= this.needCreatorNum) {
            let handle = undefined
            handle = setTimeout(() => {
                //全部回收完毕
                let a: DoCommonOperation_Activity_C2S = {
                    code: this._actCode,
                    jsonArgs: JSON.stringify({ grade: this.numClick })
                }
                ActivityModule.Ins.doCommonOperation(a)

                clearTimeout(handle)
                handle = undefined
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
    }


    //配置数据
    private _actCode: number = 0

    private _missScore: number = undefined
    private _prefectScore: number = undefined
    private _goodScore: number = undefined
    private _levelConfig: [] = []


    /**拿到关卡配置 */
    getLevelConfig() {
        if (this._levelConfig && this._levelConfig.length > 0) {
            return this._levelConfig
        }

        return this._levelConfig
    }

    public string_desc_1 = undefined



    /**更新配置数据 */
    initFlyMoonData(code: number) {
        this._actCode = code
        let b = ActivityModule.Ins.getInfo(this._actCode)
        let c = JSON.parse(b.content)
        let config = c[3]

        let scoreConfig = config[1];
        this._missScore = scoreConfig[0]
        this._goodScore = scoreConfig[1]
        this._prefectScore = scoreConfig[2]


        this._levelConfig = config[2]

        this.string_desc_1 = config[3]


    }
    /**good分数 */
    getGoodNum() {
        if (this._goodScore || this._goodScore == 0) {
            return this._goodScore
        } else {
            console.error("未初始化蹦迪数据")
        }

        return this._goodScore

    }

    /**miss分数 */
    getMissNum() {
        if (this._missScore || this._missScore == 0) {
            return this._missScore
        } else {
            console.error("未初始化蹦迪数据")
        }
        return this._missScore

    }

    /**prefct分数 */
    getPrefctNum() {
        if (this._prefectScore || this._goodScore == 0) {
            return this._prefectScore
        } else {
            console.error("未初始化蹦迪数据")
        }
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