/*
 * @Descripttion:序列帧组件 借用RichText实现的序列帧 给首屏用的 (SpriteAtlas这玩意怎么啥接口都没呀。。。)
 * @version:
 * @Author: yf
 * @Date: 2023-02-20 11:52:04
 * @LastEditors: yf
 * @LastEditTime: 2023-10-08 17:09:56
 */

const { ccclass, menu } = cc._decorator

@ccclass
@menu("通用/借用RichText实现的序列帧，无需GameSprite")
export class GameRichTextSequenceFrames extends cc.Component {

    public loop = true

    private _curFrame = -1
    private _stopAtFrame = -1
    private _richText: cc.RichText = undefined
    private _sources: string[] = []

    onLoad() {
        this._richText = this.node.getComponent(cc.RichText)
        if (!this._richText)
            this._richText = this.node.addComponent(cc.RichText)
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
        if (this._sources.length <= 0)
            return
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
            this._richText.string = `<img src='${source}'/>`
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
            this._richText.string = `<img src='${source}'/>`
            this._stopAtFrame = -1
        }
    }

}