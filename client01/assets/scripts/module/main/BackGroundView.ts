/*
 * @Author: your name
 * @Date: 2021-07-20 10:19:47
 * @LastEditTime: 2022-07-18 15:47:16
 * @LastEditors: yf
 * @Description: In User Settings Edit
 * @FilePath: /client_v2_4/assets/scripts/module/main/BackGroundView.ts
 */

import { RefClass } from "../../extension/basecore/RefDecorator";
import { BaseView } from "../../core/view/compoment/BaseView";

@RefClass
export class BackGroundView extends BaseView {

    private img_left: cc.Node
    private img_right: cc.Node

    public constructor() {
        super()
        this.skinName = `login/prefabs/view/BackGroundView`
        this.ignoreWidgetTopAdjust = true
        this.ignoreWidgetBottomAdjust = true
    }

    public init(root: cc.Node) {
        super.init(root);

        this.isBlockInputEvents = false;

        this.img_left = this.ResBase.getNode("img_left");
        this.img_right = this.ResBase.getNode("img_right")

        let canvasSize = cc.view.getCanvasSize()
        let width = 1280 / canvasSize.height * canvasSize.width
        if (width > 720) {
            this.img_left.width = width / 2
            this.img_right.width = width / 2
        } else {
            this.img_left.width = 0
            this.img_right.width = 0
        }
    }
}