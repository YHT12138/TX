/*
 * @Author: yg
 * @Date: 2023/05/16
 * @Description: gvg地图工具类
 */

import { RefClass } from "../../../../extension/basecore/RefDecorator";

@RefClass
export class GuildFortressMapUtil {
    // 原文：https://www.redblobgames.com/grids/hexagons/

    /**立方体坐标转偏移坐标，算法针对 flatTop(边朝上)的六边形 */
    public static cube2OffsetCoordinateFlat(q: number, r: number, s: number): [col: number, row: number] {
        let col = q;
        let row = r + (q - (q & 1)) / 2;
        return [col, row];
    }

    /**偏移坐标转立方体坐标，算法针对 flatTop(边朝上)的六边形 */
    public static offset2CubeCoordinateFlat(col: number, row: number): [q: number, r: number, s: number] {
        let q = col;
        let r = row - (col - (col & 1)) / 2;
        let s = 0 - (q + r);
        return [q, r, s];
    }

    /**偏移坐标转index */
    public static offset2Index(col: number, row: number, totalCol: number, totalRow: number): number {
        if (col >= 0 && col < totalCol && row >= 0 && row < totalRow) {
            return row * totalCol + col;
        }
        return -1;
    }

    /**index转偏移坐标 */
    public static index2Offset(index: number, totalCol: number, totalRow: number): [col: number, row: number] {
        if (totalCol <= 0 || totalRow <= 0 || index < 0) return [-1, -1];
        
        let col = index % totalCol;
        let row = Math.min(Math.floor(index / totalCol), totalRow);
        return [col, row];
    }

    /**获取游戏屏幕在世界坐标下的显示范围 */
    public static getScreenShowRange(): cc.Rect {
        // 本项目宽度固定720，canvas宽度在网页下会操过720，本项目真正显示内容的宽度会居中显示，需要修正下偏移
        let canvasNode = cc.Canvas.instance.node;
        let showWidth = 720;
        let fixX = (canvasNode.width - showWidth) / 2;
        let minX = fixX;
        let minY = 0;
        return new cc.Rect(minX, minY, showWidth, canvasNode.height);
    }
}