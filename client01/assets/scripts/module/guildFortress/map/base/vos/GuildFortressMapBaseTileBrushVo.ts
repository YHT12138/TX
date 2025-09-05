/*
 * @Author: yg
 * @Date: 2023/05/17
 * @Description: 地图基础瓦片画刷数据
 */

import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { IPoolInstance } from "../../../../../extension/pool/IPoolInstance";
import { EMapGridType_GuildFortress_Enum } from "../../../../../proxy/proto/GuildFortressProto";
import { GVGAStarPathCost } from "../../pathFind/AStarPathFindEnum";

@RefClass
export class GuildFortressMapBaseTileBrushVo implements IPoolInstance {
    /**画刷名 */
    public brushName: string = '';
    /**画刷对应prefab资源路径 */
    public prefabPath: string = '';
    /**图片资源 */
    public spriteFrame: cc.SpriteFrame = null;
    /**图片旋转 */
    public spritRotate: number = 0;
    /**图片偏移 */
    public spritPosOffset: cc.Vec2 = new cc.Vec2(0, 0);
    /**图片颜色 */
    public spriteColor: cc.Color = new cc.Color(255, 255, 255);
    /**图片透明度 */
    public spriteOpacity: number = 255;
    /**响应点击区域 */
    public touchRect: cc.Rect = new cc.Rect(0, 0, 0, 0);
    /**额外信息节点 */
    public extNode: cc.Node = null;
    /**top点 */
    public top: number = 0;
    /**bottom点 */
    public bottom: number = 0;

    /**寻路权重 */
    public pathWeight: GVGAStarPathCost = GVGAStarPathCost.Normal;
    /**建筑类型，只在建筑瓦片上生效 */
    public buildType: EMapGridType_GuildFortress_Enum = EMapGridType_GuildFortress_Enum.Empty;

    public impl(): void {

    }

    public recover(): void {
        this.brushName = '';
        this.prefabPath = '';
        this.spriteFrame = null;
        this.spritRotate = 0;
        this.spritPosOffset.x = this.spritPosOffset.y = 0;
        this.spriteColor.r = this.spriteColor.g = this.spriteColor.b = 255;
        this.spriteOpacity = 255;
        this.touchRect.x = this.touchRect.y = this.touchRect.width = this.touchRect.height = 0;
        this.pathWeight = GVGAStarPathCost.Normal;
        this.buildType = EMapGridType_GuildFortress_Enum.Empty;

        if (this.extNode) {
            this.extNode.destroy();
            this.extNode = null;
        }
    }
}