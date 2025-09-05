import { VecPool } from "./VecPool";

export class Tools {

    static getOne(): 1 | -1 {
        return (Math.random() > 0.5) ? 1 : -1;
    }

    static clearPoly(poly: cc.PhysicsPolygonCollider) {
        const L = poly.points.length;
        if (L > 0) {
            for (var v = L - 1; v >= 0; v--) {
                VecPool.ins.Vec2 = poly.points.shift();
                if (v == 0) {
                    poly.points.length = 0;
                    poly.apply();
                }
            }
        }

    }

    static getCloestNode(self: cc.Node, targets: cc.Node[]): cc.Node {

        let closestNode: cc.Node;

        const L = targets.length;

        if (L > 0) {

            let dis = 10000;

            for (var i = 0; i < L; i++) {

                const _node = targets[i];

                const _dis = this.getNodesDis(_node, self);

                if (_dis < dis) {

                    dis = _dis;

                    closestNode = _node;
                }

            }

        } else {

            closestNode = null;
        }


        return closestNode;
    }

    static getNodesDis(start: cc.Node, end: cc.Node): number {
        return this.getDistance(start.position, [end.position.x, end.position.y]);
    }

    static getDistance(p1: cc.Vec3, p2: [number, number]): number {
        const d = (Math.abs(p2[0] - p1.x) + Math.abs(p2[1] - p1.y));
        return d;
    }

    static getRandomTarget(targets: cc.Node[]): cc.Node {

        let target: cc.Node;

        const L = targets.length;

        if (L > 0) {

            target = targets[Math.floor(L * Math.random())];

        } else {

            target = null;
        }


        return target;
    }

    static fixedTo(num: number, precision = 2) {

        const perc = 10 ^ precision;

        num = Math.floor(num * perc) / perc;

        return num;

    }

    static getCurrentWidth(index: number) {
        let angleMap = {
            0: 200,
            1: 250,
            2: 300,
            3: 350,
            4: 400,
            5: 450,
            6: 500,
            7: 550,
            8: 600,
            9: 650,
            10: 700,
            11: 750,
            12: 800,
        }
        return angleMap[index];
    }

    static getNextWidth(nowAngleIndex: number) {
        let angleMap = {
            0: 200,
            1: 250,
            2: 300,
            3: 350,
            4: 400,
            5: 450,
            6: 500,
            7: 550,
            8: 600,
            9: 650,
            10: 700,
            11: 750,
            12: 800,
        }
        let newIndex = 0;
        if (nowAngleIndex < 12) {
            nowAngleIndex++;
            newIndex = nowAngleIndex;
        } else {
            newIndex = 0;
        }
        return angleMap[newIndex];
    }

    static getNextWidthIndex(nowAngleIndex: number) {
        let newIndex = 0;
        if (nowAngleIndex < 12) {
            nowAngleIndex++;
            newIndex = nowAngleIndex;
        } else {
            newIndex = 0;
        }
        return newIndex;
    }

    static getPreviousWidthIndex(nowAngleIndex: number) {
        let newIndex = 0;
        if (nowAngleIndex > 0) {
            nowAngleIndex--;
            newIndex = nowAngleIndex;
        } else {
            newIndex = 12;
        }
        return newIndex;
    }

    static getWidthIndex(width: number) {
        width = Math.floor(width);
        let angleMap = {
            0: 200,
            1: 250,
            2: 300,
            3: 350,
            4: 400,
            5: 450,
            6: 500,
            7: 550,
            8: 600,
            9: 650,
            10: 700,
            11: 750,
            12: 800,
        }
        let keys = Object.keys(angleMap);
        for (let key of keys) {
            let targetAngle = angleMap[key];
            if (Math.abs(targetAngle - width) < (25)) {
                return parseInt(key);
            }
        }
        return 0;
    }

    static getCurrentAngle(nowAngleIndex: number) {
        let angleMap = {
            0: 0,
            1: 45,
            2: 90,
            3: 135,
            4: 180,
            5: 225,
            6: 270,
            7: 315
        }
        return angleMap[nowAngleIndex];
    }

    static getNextAngle(nowAngleIndex: number) {
        let angleMap = {
            0: 0,
            1: 45,
            2: 90,
            3: 135,
            4: 180,
            5: 225,
            6: 270,
            7: 315
        }
        let newIndex = 0;
        if (nowAngleIndex < 7) {
            nowAngleIndex++;
            newIndex = nowAngleIndex;
        } else {
            newIndex = 0;
        }
        return angleMap[newIndex];
    }

    static getNextAngleIndex(nowAngleIndex: number) {
        let newIndex = 0;
        if (nowAngleIndex < 7) {
            nowAngleIndex++;
            newIndex = nowAngleIndex;
        } else {
            newIndex = 0;
        }
        return newIndex;
    }

    static getAngleIndex(angle: number) {
        angle = Math.floor(angle);
        let angleMap = {
            0: 0,
            45: 1,
            90: 2,
            135: 3,
            180: 4,
            225: 5,
            270: 6,
            315: 7
        }
        if (angle < 0) {
            angle += 360;
        }
        if (angle == 360) {
            angle = 0;
        }
        let keys = Object.keys(angleMap);
        for (let key of keys) {
            let targetAngle = parseInt(key);
            if (Math.abs(targetAngle - angle) < (45 / 2)) {
                return angleMap[targetAngle];
            }
        }
        return 0;
    }

}

