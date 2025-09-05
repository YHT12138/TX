import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { Mathf } from "../../../../extension/basecore/Mathf";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { RandomUtils } from "../../../../extension/utils/RandomUtils";
import { EaseType } from "../../../../extension/view/types/EaseType";
import { EaseUtils } from "../../../../extension/view/utils/EaseUtils";
import { JumpBlock } from "./JumpBlock";
import { JumpPlayer } from "./JumpPlayer";

const MOVE_DISTANCE = 500;
const MAX_POWER_LEN = 315;
const MAX_TIME = 1.5;

const { ccclass, property } = cc._decorator;

export enum JumpViewGameState {
    Ready = 0,
    /**游戏阶段 */
    play = 1,
    /**结束阶段 */
    over = 2,
}

enum BoxType {
    normal = 1,
    mul = 2,
    move = 3,
}

@ccclass
export class JumpViewComp extends BaseComponent {

    @property(cc.Node)
    blockParent: cc.Node = null;

    @property(JumpPlayer)
    hero: JumpPlayer = null;

    @property(cc.Label)
    curScoreLb: cc.Label = null;


    @property([cc.Prefab])
    blockList: Array<cc.Prefab> = [];

    @property(cc.Node)
    powerLine: cc.Node = undefined;


    private _MIN_DIST = 100; //格子最小距离
    private _MAX_DIST = 400; //格子最大
    private _MARK = [1, 2]; //得分
    private _MULRATE = 2; //翻倍格子倍率
    private _ICE_MOVE = 50;//

    private _BOX_INFO = [];
    private _mulTypes: number[] = [];
    private _moveTypes: number[] = [];

    public gameType: JumpViewGameState = JumpViewGameState.Ready
    public curBlock: JumpBlock = undefined
    public nextBlock: JumpBlock = undefined

    private _isTouchBegin: boolean = false
    private _timeTouch: number = 0
    private _viewMove: boolean = false
    private _curScore: number = 0

    private _cb = undefined;


    private _midPos: cc.Vec2 = undefined
    private _height: number = undefined
    private _endPos: cc.Vec2 = undefined
    private _oriPos: cc.Vec3 = undefined
    private _tween: cc.Tween = undefined
    private _pos_dir: cc.Vec2 = undefined



    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_START, this.touch_start, this)
        this.node.on(cc.Node.EventType.TOUCH_END, this.touch_end, this)
        this._isTouchBegin = false
        this._viewMove = false
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_START, this.touch_start, this)
        this.node.off(cc.Node.EventType.TOUCH_END, this.touch_end, this)
        this._isTouchBegin = false

        this._viewMove = false
        this.stopTween()
    }

    game_start(config: any, callback: (result: number) => boolean) {
        this._mulTypes.length = 0;
        this._moveTypes.length = 0;

        for (let i = 0; i < config[0].length; i++) {
            let c = config[0][i];
            this._BOX_INFO[i] = c;

            let code = c[0];
            let type = c[1];
            if (type == BoxType.mul) {
                this._mulTypes.push(code);
            } else if (type == BoxType.move) {
                this._moveTypes.push(code);
            }
        }

        this._MIN_DIST = config[1][0];
        this._MAX_DIST = config[1][1];

        this._MARK = [config[3], config[2]]
        this._MULRATE = config[4];
        this._ICE_MOVE = config[5];

        this._cb = callback;
        this.cleanAllblock()
        this.curBlock = undefined
        this.nextBlock = undefined
        this._isTouchBegin = false
        this._viewMove = false
        this.gameType = JumpViewGameState.play
        this.hero.node.parent.x = 0
        this.hero.node.parent.y = 0
        this.hero.node.scaleX = Math.abs(this.hero.node.scaleX)
        this._curScore = 0
        this.curScoreLb.string = String(this._curScore)


        this.powerLine.parent.opacity = 255;
        this.powerLine.width = 0;
        this.setHeroAct(cc.v2(-140, -140))
        let initType = config[8] || 1;
        this.createBlock(cc.v2(-140, -140), initType, 1)
        this.createBlock(cc.v2(110, 0), initType, 2)


    }
    //玩家掉落
    setHeroAct(pos: cc.Vec2) {
        this.hero.stopAllAction()
        this.hero.rotateNode.rotation = 0
        this.hero.node.rotation=0
        this.hero.node.anchorY = 0
        this.hero.node.setPosition(cc.v2(pos.x, pos.y + 200))
        let act_0 = cc.callFunc(function () {
            this.hero.canTouch = false
        }.bind(this))
        let act_1 = cc.moveTo(0.2, cc.v2(pos.x, pos.y - 10))
        let act_2 = cc.moveTo(0.08, cc.v2(pos.x, pos.y + 50))
        let act_3 = cc.moveTo(0.07, cc.v2(pos.x, pos.y - 5))
        let act_4 = cc.moveTo(0.06, cc.v2(pos.x, pos.y + 10))
        let act_5 = cc.moveTo(0.03, cc.v2(pos.x, pos.y))
        let act_6 = cc.callFunc(function () {
            this.hero.canTouch = true
        }.bind(this))
        let end = cc.sequence(act_0, act_1, act_2, act_3, act_4, act_5, act_6)
        this.hero.node.runAction(end)
    }

    cleanAllblock() {
        let children = this.blockParent.children
        for (let i = children.length - 1; i >= 0; i--) {
            let node = children[i]
            this.recoveryBlock(node)
        }
    }

    private _startTime: number = 0;
    public get startTime() {
        return this._startTime;
    }
    public set startTime(value: number) {
        let pos_mid = this._midPos
        let height = this._height
        let pos_end = this._endPos
        let pos = Mathf.bezier2(this._oriPos, cc.v3(pos_mid.x, pos_mid.y + height, 0), cc.v3(pos_end.x, pos_end.y, 0), value * 0.5)
        this.hero.node.setPosition(pos)
        if (this._pos_dir.x > 0) {
            this.hero.node.rotation = 360 * value
        }
        else {
            this.hero.node.rotation = -360 * value
        }
        this._startTime = value;
    }

    private _endTime: number = 0;
    public get endTime() {
        return this._endTime;
    }
    public set endTime(value: number) {
        let pos_mid = this._midPos
        let height = this._height
        let pos_end = this._endPos
        let pos = Mathf.bezier2(this._oriPos, cc.v3(pos_mid.x, pos_mid.y + height, 0), cc.v3(pos_end.x, pos_end.y, 0), value * 0.5 + 0.5)
        this.hero.node.setPosition(pos)
        this._endTime = value;
    }

    createBlock(pos_dian: cc.Vec2, blockType: number, isFirst: number, func?: Function) {
        let block_use: cc.Node = this.getBlockNodeByType(blockType)
        block_use.active = true
        let comp = block_use.getComponent(JumpBlock)
        block_use.parent = this.blockParent
        comp.hero = this.hero
        comp.init(pos_dian, blockType, isFirst, func)
        if (isFirst == 1) {
            this.curBlock = comp
        }
        else if (isFirst == 2) {
            this.nextBlock = comp
        }
        else {
            this.curBlock = this.nextBlock
            this.nextBlock = comp
        }
    }



    touch_start(event) {
        if (this.gameType != JumpViewGameState.play) return
        if (this.hero.canTouch == false) return
        if (this._viewMove) return
        this._isTouchBegin = true
        this._timeTouch = 0
    }



    touch_end(event) {
        if (this._isTouchBegin) {
            this._isTouchBegin = false
            this.curBlock.touchEnd();
            let pos_hero = this.hero.node.getPosition()
            let pos_blockEnd = this.nextBlock.pos_dianOri
            //拿到自己的方向
            let pos_1 = pos_blockEnd.sub(pos_hero).normalize()
            let timeDir = this._timeTouch * MOVE_DISTANCE
            let pos_end = cc.v2(pos_hero.x + pos_1.x * timeDir, pos_hero.y + pos_1.y * timeDir)
            let numIn = 0
            let slide = 0
            let slideEndPos: cc.Vec2 = undefined
            let world_2 = undefined
            //将终点坐标转世界坐标
            let world_1 = this.hero.node.parent.convertToWorldSpaceAR(pos_end)
            if (this.curBlock.checkPosInBlock(world_1)) {
                //原地不动
                numIn = 1
            }
            else if (this.nextBlock.checkPosInBlock(world_1)) {
                //到了下一个中
                numIn = 2
                if (this._moveTypes.includes(this.nextBlock.blockType)) {
                    //滑动方块
                    let addTime = (this._timeTouch + (3 / 60))
                    let timeDir_2 = addTime * MOVE_DISTANCE
                    slideEndPos = cc.v2(pos_hero.x + pos_1.x * timeDir_2, pos_hero.y + pos_1.y * timeDir_2)
                    world_2 = this.hero.node.parent.convertToWorldSpaceAR(slideEndPos)
                    if (this.nextBlock.checkPosInBlock(world_2)) {
                        slide = 2
                    }
                }
            }
            let timeDir_mid = (this._timeTouch * 0.65) * MOVE_DISTANCE
            this._midPos = cc.v2(pos_hero.x + pos_1.x * timeDir_mid, pos_hero.y + pos_1.y * timeDir_mid)
            this._endPos = pos_end
            this.setHeight(pos_end)
            this._oriPos = this.hero.node.position
            this.stopTween()
            this._pos_dir = pos_1

            this.hero.canTouch = false
            this._tween = cc.tween(this);
            this._tween.to(0.3, { startTime: 1 }, EaseUtils.GetEaseData(EaseType.OutQuad));
            this._tween.to(0.2, { endTime: 1 }, EaseUtils.GetEaseData(EaseType.Linear));
            this._tween.call(() => {
                this.scheduleOnce(function () {
                    //落地之后
                    if (numIn == 2) {
                        //加分
                        if (this._moveTypes.includes(this.nextBlock.blockType)) {
                            //滑动
                            this._viewMove = true
                            let act_a = cc.moveTo(0.2, slideEndPos)
                            let act_b = cc.callFunc(() => {
                                this._viewMove = false
                                if (slide == 0) {
                                    this.gameType = JumpViewGameState.over
                                    // PopMgr.Ins.show('死了')
                                    this.playDie();
                                }
                                else if (slide == 2) {
                                    let score = this.nextBlock.getScore(world_2)
                                    this.addScore(score)
                                    this.pdCreateBlock()
                                }
                            })
                            let act_c = cc.sequence(act_a, act_b);
                            this.hero.node.runAction(act_c)
                        }
                        else {
                            let score = this.nextBlock.getScore(world_1)
                            this.addScore(score)
                            this.pdCreateBlock()
                        }
                    }
                    else if (numIn == 0) {
                        this.gameType = JumpViewGameState.over
                        this.playDie();
                    }
                    this.hero.canTouch = true
                    this.powerLine.width = 0;
                }, 0.1)
            })
            this._tween.start();

        }
    }

    setHeight(endPos: cc.Vec2) {
        let pos1 = this.hero.node.getPosition()
        let x = pos1.x - endPos.x
        let y = pos1.y - endPos.y
        let a = Math.sqrt((x * x) + (y * y));
        this._height = Math.max(300, Math.min(600, a * 2));
    }


    stopTween() {
        if (this._tween) {
            this._tween.stop()
            this._tween = undefined
        }
        this._startTime = 0
        this._endTime = 0
    }



    playDie() {
        this.hero.node.runAction(cc.moveBy(0.5, cc.v2(0, -150)));
        let cb = this._cb;
        this._cb = undefined;

        if (cb) {
            cb(this._curScore)
        }
    }

    /**加分 */
    addScore(num: number) {
        let addScore = num
        if (num == 2) {
            // this._doubleScore = this._doubleScore * 2
            // addScore = this._doubleScore
            addScore = this._MARK[1];
            this.hero.playSpine()
        } else if (num == 1) {
            // this._doubleScore = 1
            addScore = this._MARK[0];
        }
        if (this._mulTypes.includes(this.nextBlock.blockType)) {
            addScore *= this._MULRATE;
        }
        this._curScore += addScore
        this.curScoreLb.string = String(this._curScore)
        this.hero.showDamage(addScore,num)
    }


    outGame() {
        this.powerLine.parent.opacity = 0;
    }

    pdCreateBlock() {
        this.cleanBlock()
        this.pdDir()
    }
    cleanBlock() {
        let children = this.blockParent.children
        if (children.length > 5) {
            this.recoveryBlock(children[0])
        }
    }

    //界面移动
    public moveDir() {
        let nextPos = this.nextBlock.node.getPosition()
        let curPos = this.curBlock.node.getPosition()
        let midX = ((nextPos.x - curPos.x) * 0.5) + curPos.x;
        let midY = ((nextPos.y - curPos.y) * 0.5) + curPos.y
        let midPos = cc.v2(midX, midY);
        let act_1 = cc.moveTo(0.5, cc.v2(-midPos.x, -midPos.y - 230))
        let act_2 = cc.callFunc(() => {
            this._viewMove = false
        })
        let act_end = cc.sequence(act_1, act_2)
        this.hero.node.parent.runAction(act_end)
    }


    /**计算下一个方块的坐标根据单位向量  根据单位向量添加块*/
    pdDir() {
        let arr_pos: cc.Vec2[] = []
        let children = this.blockParent.children
        for (let i = children.length - 1; i >= 0; i--) {
            let comp = children[i].getComponent(JumpBlock)
            if (comp) {
                arr_pos.push(comp.pos_dianOri)
            }
        }
        let pos_1 = arr_pos[0].sub(arr_pos[1]).normalize()
        let f_random = 290 + Math.random() * 160
        pos_1.x = pos_1.x * -1
        if (pos_1.x > 0) {
            this.hero.node.scaleX = Math.abs(this.hero.node.scaleX)
            this.hero.damageNode.scaleX = 1
        }
        else {
            this.hero.node.scaleX = -Math.abs(this.hero.node.scaleX)
            this.hero.damageNode.scaleX = -1

        }
        let pos_end = cc.v2(arr_pos[0].x + pos_1.x * f_random, arr_pos[0].y + pos_1.y * f_random)
        this._viewMove = true


        //创建随机类型

        let type = this.randomType();

        this.createBlock(pos_end, type, 3, this.moveDir.bind(this))
    }


    private randomType() {
        // 纯随机
        return this._BOX_INFO[RandomUtils.getRandomInt(0, this._BOX_INFO.length - 1)][0];
        let r = RandomUtils.getRandomInt(0, 10000);
        let i = 0;
        let acount = this._BOX_INFO.length;
        while (i < acount && r > this._BOX_INFO[i][3]) {
            r -= this._BOX_INFO[i][3];
            i++;
        }
        return this._BOX_INFO[i][0];
    }


    protected update(dt: number): void {
        if (this._isTouchBegin) {
            this._timeTouch += dt;
            if (this._timeTouch >= MAX_TIME) {
                this._timeTouch = MAX_TIME
            }
            this.curBlock.touchBegin(dt);

            //跟新力量调
            let p = MAX_POWER_LEN * EaseUtils.GetEaseFun(EaseType.OutSine)(this._timeTouch / MAX_TIME)
            this.powerLine.width = p;
        }
    }


    ////对象池
    private _nodeTypeDic: Dictionary<number, List<cc.Node>> = new Dictionary<number, List<cc.Node>>();

    /**拿方块 */
    getBlockNodeByType(type: number) {
        // 下标从0开始，type从1开始
        type -= 1;
        let typeNodeList = this._nodeTypeDic.getValue(type);
        //列表都不存在
        if (!typeNodeList) {
            typeNodeList = new List<cc.Node>();
            let prefab = this.blockList[type] || this.blockList[0]
            let block_use: cc.Node = cc.instantiate(prefab)
            typeNodeList.push(block_use);
            this._nodeTypeDic.setValue(type, typeNodeList)
            return typeNodeList.pop()
        }
        else {
            if (typeNodeList.length == 0) {
                let prefab = this.blockList[type] || this.blockList[0]
                let block_use: cc.Node = cc.instantiate(prefab)
                return block_use
            }
            else {
                return typeNodeList.pop()
            }
        }
    }

    /**回收方块 */
    recoveryBlock(blockNode: cc.Node) {
        let comp = blockNode.getComponent(JumpBlock)
        let type = comp.blockType - 1
        comp.hero = undefined

        blockNode.removeFromParent()
        blockNode.active = false
        let typeNodeList = this._nodeTypeDic.getValue(type);
        if (!typeNodeList) {
            typeNodeList = new List<cc.Node>();
            typeNodeList.push(blockNode)
            this._nodeTypeDic.setValue(type, typeNodeList)
        }
        else {
            typeNodeList.push(blockNode)
        }
    }












}

   // let act_1 = cc.jumpTo(0.4, pos_end, 200, 1)
            // let act_2 = cc.rotateBy(0.4, 360)
            // let act_3 = cc.rotateBy(0.4, -360)
            // let act_4 = cc.callFunc(function () {
            //     this.scheduleOnce(function () {
            //         //落地之后
            //         if (numIn == 2) {
            //             //加分
            //             if(MOVE_TYPES.includes(this.nextBlock.blockType)){
            //                 //滑动
            //                 this._viewMove=true
            //                 let act_a=cc.moveTo(0.2,slideEndPos)
            //                 let act_b=cc.callFunc(()=>{
            //                     this._viewMove=false
            //                     if(slide==0){
            //                         this.gameType = JumpViewGameState.over
            //                         // PopMgr.Ins.show('死了')
            //                         this.playDie();
            //                     }
            //                     else if(slide==2){
            //                         let score = this.nextBlock.getScore(world_2)
            //                         this.addScore(score)
            //                         this.pdCreateBlock()
            //                     }
            //                 })
            //                 let act_c=cc.sequence(act_a,act_b);
            //                 this.hero.node.runAction(act_c)
            //             }
            //             else{
            //                 let score = this.nextBlock.getScore(world_1)
            //                 this.addScore(score)
            //                 this.pdCreateBlock()
            //             }

            //         }
            //         else if (numIn == 1) {
            //             PopMgr.Ins.show('原地跳跃')
            //         }
            //         else if (numIn == 0) {
            //             this.gameType = JumpViewGameState.over
            //             // PopMgr.Ins.show('死了')
            //             this.playDie();
            //         }
            //         this.hero.canTouch = true
            //         this.powerLine.width = 0;
            //     }, 0.1)
            // }.bind(this))

            // if (pos_1.x > 0) {
            //     let act_5 = cc.spawn(act_1, act_2)
            //     let end = cc.sequence(act_0, act_5, act_4)
            //     this.hero.node.runAction(end)
            // } else {
            //     let act_6 = cc.spawn(act_1, act_3)
            //     let end = cc.sequence(act_0, act_6, act_4)
            //     this.hero.node.runAction(end)
            // }