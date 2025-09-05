/*
 * @Descripttion:序列帧组件
 * @version:
 * @Author: yf
 * @Date: 2023-02-20 11:52:04
 * @LastEditors: yf
 * @LastEditTime: 2023-02-20 14:53:06
 */

import { GameSprite } from "./GameSprite"


const { ccclass, executeInEditMode, requireComponent, menu } = cc._decorator

@ccclass
@menu("通用/GameSequenceFrames(序列帧)")
@requireComponent(GameSprite)
export class GameSequenceFrames extends cc.Component {

    public loop = true

    private _curFrame = -1
    private _stopAtFrame = -1
    private _sprite = undefined
    private _sources: string[] = []
    onLoad() {
        this._sprite = this.node.getComponent(GameSprite)
        if (!this._sprite)
            this._sprite = this.node.addComponent(GameSprite)

        // for (let i = 1; i <= 32; i++) {
        //     this.addSprite(`login/ui/login/4399/sequenceFrame/sf${i}.png`)
        // }
        // this.playAt(0)
    }
    private _isPlaying = false
    get isPlaying() {
        return this._isPlaying
    }

    get curFrame() {
        return this.curFrame
    }
    set curFrame(value: number) {
        this._curFrame = value
    }

    public addSprite(source: string = "") {
        this._sources.push(source)
    }

    public playAt(frame: number) {
        this._curFrame = frame
        this._isPlaying = true
    }

    public stopAt(frame: number) {
        this._stopAtFrame = frame
        this._curFrame = frame
        this._isPlaying = false
    }
    private _frameTime = 1
    /**
     * @description: 多少帧播一张图  只支持正整数
     * @param {number} value
     */
    set frameTime(value: number) {
        if (value < 1) {
            value = 1
        }
        this._frameTime = Math.floor(value)
    }
    private _passFrame = 1
    protected lateUpdate(dt: number): void {
        if (this._frameTime != 1) {
            if (this._passFrame != this._frameTime) {
                this._passFrame++
                return
            } else {
                this._passFrame = 1
            }
        }

        if (this._isPlaying) {
            let source = this._sources[this._curFrame] || ""
            this._sprite.source = source
            this._curFrame++
            if (this._curFrame >= this._sources.length) {
                if (this.loop) {
                    this._curFrame = 0
                } else {
                    this._isPlaying = false
                }
            }
        } else if (this._stopAtFrame >= 0) {
            let source = this._sources[this._stopAtFrame] || ""
            this._sprite.source = source
            this._stopAtFrame = -1
        }
    }

}