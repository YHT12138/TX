/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:03
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:32:13
 */

const { ccclass, property } = cc._decorator;

@ccclass
export class BackgroundParallax extends cc.Component {
    @property([cc.Node])
    backgrounds: cc.Node[] = [];

    @property([cc.Float])
    parallaxScales: number[] = [];

    anchorPoint: cc.Vec3 = new cc.Vec3(0, 0, 0);
    focusPoint: cc.Vec3 = new cc.Vec3(0, 0, 0);

    private _originalPositions: cc.Vec3[] = [];

    start() {
        for (let i = 0; i < this.backgrounds.length; i++) {
            this._originalPositions.push(new cc.Vec3(this.backgrounds[i].position.x, this.backgrounds[i].position.y, this.backgrounds[i].position.z));
        }
    }

    update(deltaTime: number) {
        for (let i = 0; i < this.backgrounds.length; i++) {
            let parallax = (this.focusPoint.x - this.anchorPoint.x) * this.parallaxScales[i];
            let backgroundTargetPosX = this._originalPositions[i].x + parallax;
            let backgroundTargetPos = new cc.Vec3(backgroundTargetPosX, this.backgrounds[i].position.y, this.backgrounds[i].position.z);
            this.backgrounds[i].position = backgroundTargetPos;
        }
    }

    onScroll(scrollview: cc.ScrollView, eventType: number, customEventData: any) {
        if (scrollview.content) {
            this.focusPoint.x = scrollview.content.position.x;
        }
    }
}