
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { GameLabel } from "../../extension/game/GameLabel";

import { GameSpine, MODEL_QUALITY } from "../../extension/game/GameSpine";
import { ROLE_ACTION } from "../../extension/game/RoleSpine";
import { EaseType } from "../../extension/view/types/EaseType";
import { EaseUtils } from "../../extension/view/utils/EaseUtils";
import { MasterTrapTool, MasterTrapToolEvent } from "./MasterTrapTool";


const { ccclass, property } = cc._decorator;


export type monsterPosData = {
    x: number,
    y: number,
    layer: number
    isHide?: boolean,
}


/**
 * 陷阱大师怪物
 */
@ccclass
export class MonsterItemComp extends cc.Component {


    @property(GameSpine)
    spine: GameSpine = null;



    @property(cc.Node)
    box: cc.Node = null;

    // @property(GameLabel)
    // damageUseLb: GameLabel = null;


    @property(cc.ProgressBar)
    ProgressBar: cc.ProgressBar = undefined;


    /**正数向右，负数向左，模型 */
    private _spineScale: number = 0.15;
    private _actTween: cc.Tween<cc.Node> = undefined;


    //透明延迟时间
    private _delayTime: number = 0.2;

    //跳跃曲线时间
    private _curveTime: number = 0.33;
    //跳跃直线时间
    private _straightTime: number = 0.5;
    //下楼跳跃高度
    private _jumpHeight: number = 80;

    //血量
    private _curHp: number = 100;
    //满血
    private _maxHp: number = 100;

    public boxNum: number = 0;

    /**停止走路 */
    private _stopTween() {
        if (this._actTween) {
            this._actTween.stop();
            this._actTween = undefined;
        }
    }



    // private _tweenLbDamage: cc.Tween = undefined

    // private _stopLbTween() {
    //     if (this._tweenLbDamage) {
    //         this._tweenLbDamage.stop();
    //         this._tweenLbDamage = undefined;
    //     }
    // }


    public resetMonster() {
        this.node.active = false;
        this._stopTween();
        // this._stopLbTween();
        // this.damageUseLb.node.active = false;
        this.spine.setCompleteListener(null);
        this.boxNum = 0;
        this.box.active = false;
    }

    public initMonster() {
        // this.damageUseLb.node.active = false;
        this._stopTween();
        // this._stopLbTween();
        this._updateBaseInfo();
        this.setOriTween();
        this.boxNum = 0;
        this.box.active = false;
    }

    private _updateBaseInfo() {
        this.ProgressBar.node.setPosition(0, 20);
        this.ProgressBar.progress = 1;
        this.node.setPosition(this._runPosArr[0].x, this._runPosArr[0].y);
        this.spine.qualityLevel = MODEL_QUALITY.LOW;
        let model = 'XB_01';
        this.spine.source = ResPathUtils.getModelPath(`${model}/${model}`);
        this.spine.node.scale = this._spineScale;
        this.spine.play(ROLE_ACTION.PB, true, true);
        this.spine.timeScale = 1;
        this._curHp = this._maxHp
    }

    /**捡起宝石 */
    public getBoxFun() {
        this.boxNum = 1;
        this.box.active = true;
        this.box.y = 55
        this.backTweenSet();
    }


    ////////////////////////////////////////////////////////运动开始////////////////////////////////////////////////////////////////////////////////////

    // private _runPosArr: monsterPosData[] = [
    //     {
    //         x: -406,
    //         y: 466,
    //         layer: 1,
    //     },

    //     {
    //         x: 284,
    //         y: 466,
    //         layer: 1,
    //         isHide: true,
    //     },

    //     {
    //         x: 284,
    //         y: 213,
    //         layer: 2,
    //         isHide: true,
    //     },

    //     {
    //         x: -239,
    //         y: 213,
    //         layer: 2,
    //     },

    //     {
    //         x: -319,
    //         y: -40,
    //         layer: 3,
    //     },

    //     {
    //         x: 239,
    //         y: -40,
    //         layer: 3,
    //     },

    //     {
    //         x: 319,
    //         y: -239,
    //         layer: 4,
    //     },

    //     {
    //         x: -319,
    //         y: -239,
    //         layer: 4,
    //     },
    // ]

    get _runPosArr() {
        return MasterTrapTool.Ins.runPosArr
    }

    private _mSpeed: number = 192;

    /**序号，从0开始 */
    private _nextIndex: number = 0;
    private _curStayPosData: monsterPosData = undefined;

    /**正数下楼，序号加，  负数上楼，序号减 */
    private _dir: number = -1;



    /**设置下一段的运动 */
    private _setNextTween() {
        this._stopTween();
        //1.同层级直线运动
        //2.不同层级   2.1直接跳跃    2.2隐身上楼
        let nextPos = this._runPosArr[this._nextIndex];
        let curPos = this._curStayPosData;

        if (curPos.y == nextPos.y) {
            // let time = this._getNextRunTime()
            // this._actTween = cc.tween(this.node)
            //     .call(() => {
            //         if (nextPos.x >= curPos.x) {
            //             this.spine.node.scaleX = this._spineScale;
            //         }
            //         else {
            //             this.spine.node.scaleX = -this._spineScale;
            //         }
            //     })
            //     .to(time, { x: nextPos.x })
            //     .call(() => {
            //         this._changeNextAndCurInfo();
            //     })
            //     .start()
            this._lineTween();
        }
        else {
            if (curPos.isHide && nextPos.isHide) {
                //隐身
                this._actTween = cc.tween(this.node)
                    .delay(this._delayTime)
                    .set({ opacity: 10 })
                    .delay(this._delayTime)
                    .call(() => {
                        this.node.opacity = 255;
                        this.node.setPosition(nextPos.x, nextPos.y);
                        this.spine.node.scaleX = -this._spineScale;
                        this._changeNextAndCurInfo();
                    })
                    .start();
            }
            else {
                this.spine.play(ROLE_ACTION.DJ, true, true);
                //跳跃，上楼和下楼不一样
                if (this._dir > 0) {
                    //下楼
                    this._actTween = cc.tween(this.node)
                        .to(this._curveTime, { x: nextPos.x, y: curPos.y + this._jumpHeight }, EaseUtils.GetEaseData(EaseType.OutQuad))
                        .to(this._straightTime, { y: nextPos.y })
                        .call(() => {
                            this.spine.play(ROLE_ACTION.PB, true, true);
                            if (nextPos.layer % 2) {
                                this.spine.node.scaleX = this._spineScale;
                            }
                            else {
                                this.spine.node.scaleX = -this._spineScale;
                            }
                            this._changeNextAndCurInfo();
                        })
                        .start()
                }
                else {
                    //上楼
                    this._actTween = cc.tween(this.node)
                        .call(() => {
                            if (nextPos.layer % 2) {
                                this.spine.node.scaleX = -this._spineScale;
                            }
                            else {
                                this.spine.node.scaleX = this._spineScale;
                            }
                        })
                        //跳跃
                        .to(this._straightTime, { y: nextPos.y + this._jumpHeight })
                        .to(this._curveTime, { x: nextPos.x, y: nextPos.y }, EaseUtils.GetEaseData(EaseType.OutQuad))
                        .call(() => {
                            this.spine.play(ROLE_ACTION.PB, true, true);

                            this._changeNextAndCurInfo();
                        })
                        .start()
                }
            }
        }
    }

    private _lineTween() {
        this._stopTween();
        let nextPos = this._runPosArr[this._nextIndex];
        let curPos = this.node.position;
        let time = this._getNextRunTime()
        this._actTween = cc.tween(this.node)
            .call(() => {
                if (nextPos.x >= curPos.x) {
                    this.spine.node.scaleX = this._spineScale;
                }
                else {
                    this.spine.node.scaleX = -this._spineScale;
                }
            })
            .to(time, { x: nextPos.x })
            .call(() => {
                this._changeNextAndCurInfo();
            })
            .start()
    }


    /**获取下一段的运动时间--直线的 */
    private _getNextRunTime() {
        let curPos = this.node.position;
        let nextPos = this._runPosArr[this._nextIndex];
        if (curPos.y == nextPos.y) {
            //直线运动
            return (Math.abs(nextPos.x - curPos.x)) / this._mSpeed
        }
    }



    /**修改当前点和下一个点  ，下一个点存在就执行下一个运动 */
    private _changeNextAndCurInfo() {
        this._curStayPosData = this._runPosArr[this._nextIndex];
        if (this._dir > 0) {
            this._nextIndex++;
        }
        else {
            this._nextIndex--;
        }
        let max = this._runPosArr.length - 1;
        if (this._nextIndex <= max && this._nextIndex >= 0) {
            this._setNextTween()
        }
        else {
            if (this._dir > 0) {
                this._dir = -1;
                //到终点了，回去上楼
                this.boxNum = 1;
                this.box.active = true;
                this.box.y = 55
                this._nextIndex = this._runPosArr.length - 1;
                this._changeNextAndCurInfo();
            }
            else {
                //拿到宝石并且回到远点，失败了；
                // this._stopLbTween();
                this._stopTween();
                MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.GameFail)
            }
        }
    }

    /**设置回去的动作 */
    public backTweenSet() {
        this._dir = -1;
        this._curStayPosData = { x: this.node.x, y: this.node.y, layer: undefined };


        //找到与他最近的位置
        for (let i = 0; i < this._runPosArr.length; i++) {
            let one = this._runPosArr[i];
            if (one.y == this._curStayPosData.y) {
                if (one.layer % 2 == 0) {
                    //层数为偶数x越大代表回去;
                    if (one.x >= this._curStayPosData.x) {
                        this._curStayPosData.layer = one.layer;
                        this._nextIndex = i;
                    }
                }
                else {
                    //层数为奇数x越小代表回去;
                    if (one.x <= this._curStayPosData.x) {
                        this._curStayPosData.layer = one.layer;
                        this._nextIndex = i;
                    }
                }
            }
        }


        this._setNextTween()
    }

    /**初始化，下楼 */
    private setOriTween() {
        this._dir = 1;
        //因为初始直接设置在0了;
        this._nextIndex = 1;
        this._curStayPosData = this._runPosArr[0];
        this._setNextTween();
    }




    ////////////////////////////////////////////////////////运动结束////////////////////////////////////////////////////////////////////////////////////



    public dieFun() {
        if (this.boxNum == 1) {
            MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.addBoxOnMonsterDie, this.node.position)
        }
        this.resetMonster()
    }



    public damage(num: number) {
        this._curHp -= num;
        this.ProgressBar.progress = this._curHp / this._maxHp;
        this.spine.play(ROLE_ACTION.SK, false, true);
        this.spine.timeScale = 1.5;
        this._setLbTween(num);
        if (this._curHp <= 0) {
            this._stopTween();
        }

        this.spine.setCompleteListener(() => {
            this.spine.setCompleteListener(null);
            this.spine.timeScale = 1;
            if (this._curHp <= 0) {
                MasterTrapTool.Ins.updateKillNum();
                this.dieFun();
                MasterTrapTool.Ins.recoverMonsterNode(this.node);
            }
            else {
                this.spine.play(ROLE_ACTION.PB, true, true);
            }
        })
    }


    private _setLbTween(num: number) {
        if (this.node && this.node.isValid && this.node.parent) {
            //世界坐标
            MasterTrapTool.Ins.setDamege(num, this.node.parent.convertToWorldSpaceAR(this.node.position))
        }
    }




    // private _setLbTween(num: number) {
    //     this.damageUseLb.string = `${num}`;
    //     this.damageUseLb.node.active = true;
    //     this.damageUseLb.node.setPosition(14, 23)
    //     this._tweenLbDamage = cc.tween(this.damageUseLb.node)
    //         .by(0.2, { y: 30 })
    //         .call(() => {
    //             this.damageUseLb.node.active = false
    //             this._stopLbTween();
    //         })
    //         .start()
    // }



    protected onEnable(): void {

    }

    protected onDisable(): void {
        this.resetMonster();
    }


    public onGameStop() {
        this._actTween?.stop();
        // this._tweenLbDamage?.stop();
    }

    public onGameCotinue() {

        let nextPos = this._runPosArr[this._nextIndex];
        if (nextPos.y == this.node.y) {
            this._lineTween();
        }
        else {
            this._actTween?.start();
        }

        // this._tweenLbDamage?.start();
    }


}

    // //下楼动作
    // private _setDownTween() {
    //     this._actTween = cc.tween(this.node)
    //         .to(this._walkTime, { x: this._posUse[1][0] })
    //         .delay(this._delayTime)
    //         .set({ opacity: 10 })
    //         .delay(this._delayTime)
    //         .call(() => {
    //             this.node.setPosition(this._posUse[2][0], this._posUse[2][1]);
    //             this.spine.node.scaleX = -this._spineScale;
    //             this.node.opacity = 255;
    //         })
    //         // .set({ x: this._posUse[2][0], y: this._posUse[2][1], scaleX: -this._spineScale, opacity: 255 })
    //         .to(this._walkTime, { x: this._posUse[3][0] })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.DJ, true, true);
    //         })
    //         //跳
    //         .to(this._curveTime, { x: this._posUse[4][0], y: this._posUse[3][1] + this._jumpHeightDown }, EaseUtils.GetEaseData(EaseType.OutQuad))
    //         .to(this._straightTime, { y: this._posUse[4][1] })
    //         // .set({ scaleX: this._spineScale })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.PB, true, true);
    //             this.spine.node.scaleX = this._spineScale;
    //         })
    //         .to(this._walkTime, { x: this._posUse[5][0] })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.DJ, true, true);
    //         })
    //         //跳跃
    //         .to(this._curveTime, { x: this._posUse[6][0], y: this._posUse[5][1] + this._jumpHeightDown }, EaseUtils.GetEaseData(EaseType.OutQuad))
    //         .to(this._straightTime, { y: this._posUse[6][1] })
    //         // .set({ scaleX: -this._spineScale })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.PB, true, true);
    //             this.spine.node.scaleX = -this._spineScale;

    //         })
    //         .to(this._walkTime, { x: this._posUse[7][0] })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.DJ, true, true);

    //             //如果有宝藏就带走，
    //             //上楼动作
    //             this._setUpTween();
    //         })
    //         .start()
    // }



    // //上楼动作
    // private _setUpTween() {
    //     this._stopTween();
    //     this._actTween = cc.tween(this.node)
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.PB, true, true);
    //             this.spine.node.scaleX = this._spineScale;
    //         })
    //         .to(this._walkTime, { x: this._posUse[6][0] })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.DJ, true, true);
    //             this.spine.node.scaleX = -this._spineScale;
    //         })
    //         //跳跃
    //         .to(this._straightTime, { y: this._posUse[5][1] + this._jumpHeightUp })
    //         .to(this._curveTime, { x: this._posUse[5][0], y: this._posUse[5][1] }, EaseUtils.GetEaseData(EaseType.OutQuad))
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.PB, true, true);
    //         })
    //         .to(this._walkTime, { x: this._posUse[4][0] })
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.DJ, true, true);
    //             this.spine.node.scaleX = this._spineScale;
    //         })
    //         //跳跃
    //         .to(this._straightTime, { y: (this._posUse[3][1] + this._jumpHeightUp) })
    //         .to(this._curveTime, { x: this._posUse[3][0], y: this._posUse[3][1] }, EaseUtils.GetEaseData(EaseType.OutQuad))
    //         .call(() => {
    //             this.spine.play(ROLE_ACTION.PB, true, true);
    //         })
    //         .to(this._walkTime, { x: this._posUse[2][0] })
    //         .delay(this._delayTime)
    //         .set({ opacity: 10 })
    //         .delay(this._delayTime)
    //         .call(() => {
    //             this.node.opacity = 255;
    //             this.node.setPosition(this._posUse[1][0], this._posUse[1][1]);
    //             this.spine.node.scaleX = -this._spineScale;
    //         })
    //         // .set({ opacity: 255, x: this._posUse[1][0], y: this._posUse[1][1], scaleX: -this._spineScale })
    //         .to(this._walkTime, { x: this._posUse[0][0] })
    //         .call(() => {
    //             MasterTrapTool.Ins.dispatchEvent(MasterTrapToolEvent.GameFail)
    //         })
    //         .start()
    // }



    // private _posUse: number[][] = [
    //     [-406, 466, 1],
    //     //行走
    //     [284, 466, 1],
    //     //穿越
    //     [284, 213, 2],
    //     //行走
    //     [-239, 213, 2],
    //     //跳跃
    //     [-319, -40, 3],
    //     //行走
    //     [239, -40, 3],
    //     //跳跃
    //     [319, -293, 4],
    //     //行走
    //     [-319, -293, 4],
    // ];
