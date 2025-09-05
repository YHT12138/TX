/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-10-08 17:10:43
 * @LastEditors: yf
 * @LastEditTime: 2023-10-08 17:36:12
 */

import { GameRichTextSequenceFrames } from "./GameRichTextSequenceFrames";

const { ccclass, property } = cc._decorator;

@ccclass
export default class WxFirstSence_4399 extends cc.Component {

    @property(GameRichTextSequenceFrames)
    gameRichTextSequenceFrames: GameRichTextSequenceFrames = undefined

    start() {
        // @ts-ignore
        let loadMainSrc = window.loadMainSrc
        if (loadMainSrc) {
            loadMainSrc(() => {
                //cc.AssetManager.BuiltinBundleName.MAIN  声明是数字 但是实际上是字符串
                cc.assetManager.loadBundle(cc.AssetManager.BuiltinBundleName.MAIN + "", this.onLoadMainBundleDone.bind(this));
            })
        } else {
            cc.assetManager.loadBundle(cc.AssetManager.BuiltinBundleName.MAIN + "", this.onLoadMainBundleDone.bind(this));
        }


        for (let i = 1; i <= 11; i++) {
            this.gameRichTextSequenceFrames.addSprite(i < 10 ? "0" + i : i + "")
        }
        this.gameRichTextSequenceFrames.playAt(0)
        this.gameRichTextSequenceFrames.frameTime = 2
    }


    onLoadMainBundleDone() {
        let m = this.node.parent.addComponent("Main")
        m.wxFirstSceneComponent = this
    }

    onLoginViewOpenDone() {
        this.node.removeFromParent()
    }
}
