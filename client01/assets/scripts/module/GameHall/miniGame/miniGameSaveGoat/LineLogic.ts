//1
import { GameConfig } from "./GameConfig";
import { Tools } from "./utils/Tools";
import { VecPool } from "./utils/VecPool";

const v1 = new cc.Vec2();
const v2 = new cc.Vec2();

export class LineLogic {

    static setPolyBox(poly: cc.PhysicsPolygonCollider, start: [number, number], end: [number, number], index: number): cc.PhysicsPolygonCollider {

        Tools.clearPoly(poly);

        const width = GameConfig.lineWidth * 0.5;

        const d = VecPool.ins.Vec2;
        d.x = end[0] - start[0];
        d.y = end[1] - start[1];
        cc.Vec2.normalize(d, d);

        let p1: cc.Vec2, p2: cc.Vec2, p3: cc.Vec2, p4: cc.Vec2;

        switch (index) {
            case 0:
                p1 = VecPool.ins.getVec2(d.y, -d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(start[0], start[1]));
                p2 = VecPool.ins.getVec2(-d.y, d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(start[0], start[1]));
                p3 = VecPool.ins.getVec2(d.y, -d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(end[0], end[1]));
                p4 = VecPool.ins.getVec2(-d.y, d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(end[0], end[1]));
                poly.points = [p1, p2, p4, p3];
                break
            case 1:
                p1 = VecPool.ins.getVec2(start[0], start[1]);
                p2 = VecPool.ins.getVec2(d.y, -d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(end[0], end[1]));
                p3 = VecPool.ins.getVec2(-d.y, d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(end[0], end[1]));
                poly.points = [p1, p2, p3];
                break;
            case 2:
                p1 = VecPool.ins.getVec2(d.y, -d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(start[0], start[1]));
                p2 = VecPool.ins.getVec2(-d.y, d.x).multiplyScalar(width).addSelf(VecPool.ins.getVec2(start[0], start[1]));
                p3 = VecPool.ins.getVec2(end[0], end[1])
                poly.points = [p1, p2, p3];
                break;
        }


        poly.apply();
        return poly

    }

    static normalize(point) {
        const x = point[0];
        const y = point[1];
        let len = x * x + y * y;
        if (len > 0) {
            len = 1 / Math.sqrt(len);
            point[0] = x * len;
            point[1] = y * len;
        }
    }

    public static pushPoints(points: [number, number][], p3: [number, number]) {

        const L = points.length;
        if (L < 3) {
            points.push(p3);
            return;
        }
        const p1 = points[L - 2];
        const p2 = points[L - 1];

        const d1 = [p1[0] - p2[0], p1[1] - p2[1]];
        const d2 = [p2[0] - p3[0], p2[1] - p3[1]];

        this.normalize(d1);
        this.normalize(d2);

        let d1_x = d1[0];
        let d1_y = d1[1];
        let d2_x = d2[0];
        let d2_y = d2[1];
        const d = 0.1;
        if (d1_x >= -d && d1_x < d) {
            d1_x = d;
        } else if (d1_x < 0 && d1_x > -d) {
            d1_x = -d;
        }
        if (d1_y >= 0 && d1_y < d) {
            d1_y = d;
        } else if (d1_y < 0 && d1_y > -d) {
            d1_y = -d;
        }
        if (d2_x >= 0 && d2_x < d) {
            d2_x = d;
        } else if (d2_x < 0 && d2_x > -d) {
            d2_x = -d;
        }
        if (d2_y >= 0 && d2_y < d) {
            d2_y = d;
        } else if (d2_y < 0 && d2_y > -d) {
            d2_y = -d;
        }

        const t1 = d1_x / d2_x;
        const t2 = d1_y / d2_y;

        if (t2 > 0 && t1 < 0) {

            if ((Math.abs(d1_x) == d) && (Math.abs(d2_x) == d)) {

                const pl = points.length;
                points[pl] = p3;
            } else {
                points.push(p3);

            }

        } else if (t1 > 0 && t2 < 0) {

            if ((Math.abs(d1_y) == d) && (Math.abs(d2_y) == d)) {
                const pl = points.length;
                points[pl] = p3;

            } else {
                points.push(p3);
            }
        }

        else if (t1 > 0 && t2 > 0) {

            const r = t1 / t2;

            if (r > 0.96 && r < 1.04) {
                const pl = points.length;
                points[pl] = p3;

            } else {
                points.push(p3);
            }
        } else {
            points.push(p3);
        }

    }

}