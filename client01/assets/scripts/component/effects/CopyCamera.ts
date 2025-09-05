/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2022-01-21 15:25:03
 * @LastEditors: yf
 * @LastEditTime: 2022-01-22 16:34:44
 */
// Learn TypeScript:
//  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// Learn Attribute:
//  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// Learn life-cycle callbacks:
//  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { resource } from "../../extension/resources/ResourceManager";
import { GameSprite } from "../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

/**
 * @description: 将renderNode节点内容截图 并将得到的texture赋值给targetNode
 * @warning 注意要检查父节点及其上溯递归父节点的zScale（预制中的trs的[9]） 其值为0则截图不到
 * @usage 参见抽卡界面
 */
@ccclass
export default class CopyCamera extends cc.Component {

    @property({ type: cc.Node, tooltip: "挂载摄像机的节点 决定摄像机的位置和视野大小" })
    cameraNode: cc.Node = undefined;

    @property({ type: cc.Node, tooltip: "需要截图的内容的根节点" })
    renderNode: cc.Node = undefined;

    @property({ type: GameSprite, tooltip: "绘制截图内容的sprite" })
    targetNode: GameSprite = undefined;


    private texture: cc.RenderTexture;
    private camera: cc.Camera
    start() {
    }

    onEnable(): void {
        if (!this.texture) {
            this.texture = new cc.RenderTexture();
            resource.ResourceManager.sInstance.cacheAsset(this.texture);
            let size = this.cameraNode.getContentSize()
            let targetWidth = Math.floor(size.width);      // texture's width/height must be integer
            let targetHeight = Math.floor(size.height);
            //@ts-ignore
            let gl = cc.game._renderContext;
            this.texture.initWithSize(targetWidth, targetHeight, gl.STENCIL_INDEX8);
            this.texture.packable = false;
        }
        if (!this.targetNode.spriteFrame) {
            this.targetNode.spriteFrame = new cc.SpriteFrame()
            this.targetNode.sizeMode = cc.Sprite.SizeMode.CUSTOM
            this.targetNode.spriteFrame.setFlipY(true)
            this.targetNode.spriteFrame.setTexture(this.texture)
        }
        if (!this.camera) {
            this.camera = this.cameraNode.getComponent(cc.Camera)
            if (!this.camera) {
                this.camera = this.cameraNode.addComponent(cc.Camera)
            }
            this.initCamera(this.cameraNode.getContentSize());
        }
    }

    onDisable(): void {
        if (this.targetNode.spriteFrame) {
            this.targetNode.spriteFrame.setTexture(undefined)
            this.targetNode.spriteFrame.destroy()
            this.targetNode.spriteFrame = undefined
        }
    }

    protected onDestroy(): void {
        if (this.texture) {
            resource.ResourceManager.sInstance.uncacheAsset(this.texture);
        }
        if (this.targetNode.spriteFrame) {
            this.targetNode.spriteFrame.setTexture(undefined)
            this.targetNode.spriteFrame.destroy()
            this.targetNode.spriteFrame = undefined
        }
    }

    update(dt: number): void {
        this.renderToSprite(this.renderNode);
    }

    public renderToSprite(root: cc.Node) {
        this.camera.enabled = true
        this.camera.targetTexture = this.texture;
        this.camera.render(root);
        this.camera.enabled = false
    }


    private initCamera(size: cc.Size) {
        let camera = this.camera
        camera.backgroundColor = new cc.Color(255, 255, 255, 0);        // 透明区域仍然保持透明，半透明区域和白色混合
        camera.clearFlags = cc.Camera.ClearFlags.DEPTH | cc.Camera.ClearFlags.STENCIL | cc.Camera.ClearFlags.COLOR;
        // 设置你想要的截图内容的 cullingMask
        camera.cullingMask = 0xffffffff;
        try {
            let targetWidth = Math.floor(size.width);      // texture's width/height must be integer
            let targetHeight = Math.floor(size.height);

            camera.alignWithScreen = false;
            let max = Math.max(targetWidth, targetHeight)
            camera.orthoSize = max / 2;
            camera.targetTexture = this.texture;

        } finally {
        }
    }

}
