
//

import { MiniGamePipeLevelLO } from "../../../../config/MiniGamePipeLevelLO";
import { MinigameLO } from "../../../../config/MinigameLO";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EMiniGameType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { GameHallModule, GameHallModuleEventType } from "../../GameHallModule";

import { PipeType } from "./MiniGameWaterPipeEnum";

export interface WaterpipeItemData {
    cfg: MiniGamePipeLevelLO
    direction?: number //进水方向上条边为1依次到6
    index?: number //在地图的index下标
}

const { ccclass, property } = cc._decorator;
@ccclass
export default class WaterpipeItem extends cc.Component {
    @property(GameSprite)
    public img_icon: GameSprite = undefined;
    @property(cc.Node)
    public node_2: cc.Node = undefined;
    @property(cc.Node)
    public node_1: cc.Node = undefined;
    @property(cc.Node)
    public node_3: cc.Node = undefined;
    @property(cc.Node)
    public node_4: cc.Node = undefined;
    @property(cc.Node)
    public node_5: cc.Node = undefined;
    @property(cc.Node)
    public node_6: cc.Node = undefined;
    @property(cc.Node)
    public node_7: cc.Node = undefined;
    @property(cc.Node)
    public node_8: cc.Node = undefined;
    @property(cc.Node)
    public node_9: cc.Node = undefined;
    @property(cc.Node)
    public img_lock: cc.Node = undefined;
    @property(GameSprite)
    public img_pipe: GameSprite = undefined;
    @property(cc.Node)
    public n_points: cc.Node = undefined;

    private _tween1: cc.Tween<cc.Node>
    private _tween2: cc.Tween<cc.Node>
    private _tween3: cc.Tween<cc.Node>
    private _speed: number = 500

    public hasWater = false;
    public isPlayingTween = false;

    private _data: WaterpipeItemData
    private pipePos = {
        1: { x: 0, y: 0, src: 'miniGameWaterPipe/ui/jsg_img_tianchon6' },
        2: { x: 0, y: 13, src: 'miniGameWaterPipe/ui/jsg_img_zhongdian2' },
        3: { x: 0, y: 0, src: 'miniGameWaterPipe/ui/jsg_img_tianchon6' },
        4: { x: 0, y: 19, src: 'miniGameWaterPipe/ui/jsg_img_tianchon1' },
        5: { x: 18.5, y: 17.5, src: 'miniGameWaterPipe/ui/jsg_img_tianchon2' },
        6: { x: 0, y: 5, src: 'miniGameWaterPipe/ui/jsg_img_tianchon5' },
        7: { x: 18.5, y: 0, src: 'miniGameWaterPipe/ui/jsg_img_tianchon3' },
        8: { x: 0, y: 25, src: 'miniGameWaterPipe/ui/jsg_img_tianchon4' },
        9: { x: -19, y: 0, src: 'miniGameWaterPipe/ui/jsg_img_gezi8' },
    }

    public get data(): WaterpipeItemData {
        return this._data;
    }

    public updateData(data: WaterpipeItemData) {
        this.reset()
        this._data = data;
        if (data) {
            let cfg = this._data.cfg
            let iconCfg = this._getIcon(cfg.type)
            this.img_icon.source = `miniGameWaterPipe/ui/${iconCfg}`;
            this.node.rotation = cfg.levelType == 2 ? -cfg.angle - 30 : -cfg.angle
            this.img_lock.active = !!cfg.islock
            if (cfg.type) {
                this.img_pipe.source = this.pipePos[cfg.type].src
                this.img_pipe.node.x = this.pipePos[cfg.type].x
                this.img_pipe.node.y = this.pipePos[cfg.type].y
            }
            else {
                this.img_pipe.source = ''
            }
        }
    }

    public set index(i) {
        this._data.index = i
    }


    private _getIcon(type: number): string {
        let store = MinigameLO.store;

        for (let i = 0; i < store.length; i++) {
            let one = store.getValueByIndex(i);
            if (one.type == EMiniGameType_Common_Enum.MiniGamePipe) {
                return JSON.parse(one.cardRes)[type]
            }
        }
        return ''
    }


    public getPoints() {
        return this.n_points.children[this._data.cfg.type - 1]?.children ?? []
    }

    /**
     * 
     * @param index 第几个点是入水口
     */
    public playAction(index?) {
        if (this.hasWater) {
            console.log('=================>> 路线重复，该水管已联通，水管pos = ' + this.data.index)
            GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeSkipWarter)
            return
        }
        let type = this.data.cfg.type
        let node: cc.Node = this['node_' + type]
        node.active = true
        this.isPlayingTween = true
        switch (type) {
            case PipeType.End: {
                let time = 77 / this._speed
                this._tween1 = cc.tween(node.children[0]).set({ height: 0 }).to(time, { height: 77 }).call(() => {
                    this.hasWater = true;
                    this.isPlayingTween = false
                    GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenSucccess)
                })
                this._tween1.start()
                break
            }
            case PipeType.Vertically: {
                let child1 = node.children[0]
                let child2 = node.children[1]
                child1.active = false;
                child2.active = false;
                if (index == 0) {
                    child1.active = true;
                    this._tween1 = cc.tween(child1).set({ height: 0 }).to(102 / this._speed, { height: 102 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 1 })
                    })
                }
                else {
                    child2.active = true;
                    this._tween1 = cc.tween(child2).set({ height: 0 }).to(102 / this._speed, { height: 102 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 0 })
                    })
                }
                this._tween1.start()
                break
            }
            case PipeType.Arc: {
                let child1 = node.children[0]
                let child2 = node.children[1]
                child1.active = false;
                child2.active = false;
                if (index == 0) {
                    child1.active = true;
                    this._tween1 = cc.tween(child1.children[0]).set({ height: 0 }).to(52 / this._speed, { height: 52 })
                    this._tween2 = cc.tween(child1.children[1]).set({ height: 0 }).delay(45 / this._speed).to(52 / this._speed, { height: 52 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 1 })
                    })
                    this._tween1.start()
                }
                else {
                    child2.active = true;
                    this._tween1 = cc.tween(child2.children[0]).set({ height: 0 }).to(52 / this._speed, { height: 52 })
                    this._tween2 = cc.tween(child2.children[1]).set({ height: 0 }).delay(45 / this._speed).to(52 / this._speed, { height: 52 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 0 })
                    })
                }
                this._tween1.start()
                this._tween2.start()
                break
            }
            case PipeType.Corner: {
                let child1 = node.children[0]
                let child2 = node.children[1]
                child1.active = false;
                child2.active = false;
                if (index == 1) {//右边进来那个
                    child1.active = true;
                    this._tween1 = cc.tween(child1.children[0]).set({ height: 0 }).to(58 / this._speed, { height: 58 })
                    this._tween2 = cc.tween(child1.children[1]).set({ height: 0 }).delay(53 / this._speed).to(68 / this._speed, { height: 68 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 0 })
                    })
                }
                else {
                    child2.active = true;
                    this._tween1 = cc.tween(child2.children[0]).set({ height: 0 }).to(68 / this._speed, { height: 68 })
                    this._tween2 = cc.tween(child2.children[1]).set({ height: 0 }).delay(63 / this._speed).to(58 / this._speed, { height: 58 }).call(() => {
                        this.isPlayingTween = false
                        this.hasWater = true;
                        GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 1 })
                    })
                }
                this._tween1.start()
                this._tween2.start()
                break
            }
            case PipeType.ThreeProngedFork1:
            case PipeType.ThreeProngedFork2:
            case PipeType.ThreeProngedFork3:
            case PipeType.ThreeProngedFork4: {
                let child1 = node.children[0]
                let child2 = node.children[1]
                let child3 = node.children[2]
                child1.active = false;
                child2.active = false;
                child3.active = false;
                let tNode1
                let tNode2
                let tNode3
                let point1
                let point2
                if (index == 0) {
                    child1.active = true;
                    tNode1 = child1.children[0]
                    tNode2 = child1.children[1]
                    tNode3 = child1.children[2]
                    point1 = 1
                    point2 = 2
                }
                else if (index == 1) {
                    child2.active = true;
                    tNode1 = child2.children[0]
                    tNode2 = child2.children[1]
                    tNode3 = child2.children[2]
                    point1 = 0
                    point2 = 2
                }
                else {
                    child3.active = true;
                    tNode1 = child3.children[0]
                    tNode2 = child3.children[1]
                    tNode3 = child3.children[2]
                    point1 = 0
                    point2 = 1
                }
                let height = tNode1.height
                this._tween1 = cc.tween(tNode1).set({ height: 0 }).to(height / this._speed, { height: height })
                this._tween2 = cc.tween(tNode2).set({ height: 0 }).delay((height - 3) / this._speed).to(height / this._speed, { height: height }).call(() => {
                    GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: point1 })
                })
                this._tween3 = cc.tween(tNode3).set({ height: 0 }).delay((height - 3) / this._speed).to(height / this._speed + 0.01, { height: height }).call(() => {
                    this.isPlayingTween = false
                    this.hasWater = true;
                    GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: point2 })
                })
                this._tween1.start()
                this._tween2.start()
                this._tween3.start()
                break
            }
            case PipeType.Start: {
                let time = 58 / this._speed
                this._tween1 = cc.tween(node.children[0]).set({ height: 0 }).to(time, { height: 58 }).call(() => {
                    this.isPlayingTween = false
                    GameHallModule.Ins.dispatchEvent(GameHallModuleEventType.OnPipeTweenDone, { item: this, pointIndex: 0 })
                })
                this._tween1.start()
                break
            }
            default:
                break
        }
    }

    public reset(): void {
        this._data = undefined;
        this.node.rotation = 0
        this.img_icon.source = '';
        for (let i = 1; i <= 9; i++) {
            this['node_' + i].active = false;
        }

        this.resetTweens()
    }

    public resetTweens(): void {
        for (let i = 1; i <= 9; i++) {
            this['node_' + i].active = false;
        }
        this.isPlayingTween = false
        this._tween1 && this._tween1.stop()
        this._tween2 && this._tween2.stop()
        this._tween3 && this._tween3.stop()
        this._tween1 = undefined
        this._tween2 = undefined
        this._tween3 = undefined
        this.hasWater = false;
    }
}
