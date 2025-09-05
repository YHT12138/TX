const poolLength = 240;

export class VecPool {
    private _v2pool: cc.Vec2[] = [];
    private _v3pool: cc.Vec3[] = [];

    static _ins: VecPool;

    static get ins() {
        if (this._ins) {
            return this._ins;
        }

        this._ins = new VecPool();

        return this._ins;
    }

    get Vec2(): cc.Vec2 {
        let v: cc.Vec2
        if (this._v2pool.length > 0) {
            v = this._v2pool.shift();
        } else {
            v = new cc.Vec2();
        }
        return v;
    }

    getVec2(x: number, y: number): cc.Vec2 {
        let v = this.Vec2;
        v.x = x;
        v.y = y;
        return v;
    }

    set Vec2(v: cc.Vec2) {

        if (v) {
            if (this._v2pool.length < poolLength) {
                this._v2pool.push(v);
            } else {
                v.x = v.y = null;
                v = null;
            }
        }
    }

    get Vec3(): cc.Vec3 {
        let v: cc.Vec3
        if (this._v3pool.length > 0) {
            v = this._v3pool.shift();
        } else {
            v = new cc.Vec3();
        }
        return v;
    }

    set Vec3(v: cc.Vec3) {

        if (v) {
            if (this._v3pool.length < poolLength) {
                this._v3pool.push(v);
            } else {
                v.x = v.y = v.z = null;
                v = null;
            }
        }

    }
}