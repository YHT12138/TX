import { GameConfig } from "../GameConfig";
import { Global } from "../Global";
import { GridConfig } from "../GridConfig";
import { MathUtil } from "../utils/MathUtil";
import { PathFindingManager } from "../utils/PathFindingManager";
import { Tools } from "../utils/Tools";

enum STATE {
    Forward,
    Atk
}

const { ccclass, property } = cc._decorator;

@ccclass
export default class BeeAI extends cc.Component {

    private stateList: STATE[] = [];

    public get currentState(): STATE {
        return this._currentState;
    }

    public get preState(): STATE {
        return this._preState;
    }

    private _currentState: STATE;
    private _preState: STATE;

    public duration: number = 0;
    public dt: number = 0;

    public paused: boolean = false;

    private speed: number = 10;

    static STATE = STATE;

    atk: number
    rndTime = 0.5;
    target = new cc.Node;
    roleAngel = 0;

    cd = 1

    skip = 0;

    private rigid: cc.RigidBody;

    private path: [number, number][] = [];

    private targetPos: [number, number] = [0, 0];

    private lineRigid: cc.RigidBody = null;

    private _forward = new cc.Vec2();

    private _speed = new cc.Vec2();

    private _moveNext = false;

    private pos1 = new cc.Vec2();
    private pos2 = new cc.Vec2();

    private attackCount: number = 0;

    onEnable() {
    }


    onDisable() {
        this.stopAI();
    }

    stopAI() {
        this.paused = true;

        this.RemoveAllState();

        this._speed.x = this._speed.y = 0;

        this.rigid.linearVelocity = cc.Vec2.ZERO;

        this.path.length = 0;

        this.target = null;
    }

    initFSM() {
        this.addStates(STATE);
        this.speed = GameConfig.enemySpeed * GameConfig.timeScale;
        if (!this.rigid) {
            this.rigid = this.node.getComponent(cc.RigidBody);
        }
        this.target = Tools.getCloestNode(this.node, Global.players);
        this.path.length = 0;
        this.paused = false;
        this.changeState(STATE.Forward);
    }

    targetPlayer() {

        if (!this.target) this.target = Tools.getCloestNode(this.node, Global.players);

        this.targetPos = [this.target.position.x, this.target.position.y];
        const dis = Tools.getDistance(this.node.position, this.targetPos)

        if (dis > GridConfig.size * 2) {
            this.path = PathFindingManager.ins.getPath(this.node.position, this.target.position);

            if (this.path.length > 0) {
                this.targetPos = this.path.shift();
            }
        }
        this.rotateRole(this.targetPos);


    }

    checkPath() {
        if (this.path.length > 0) {
            if (this._moveNext) {
                this.targetPos = this.path.shift();
                this._moveNext = false;
            }
            this.rotateRole(this.targetPos);

        } else {
            this.targetPlayer();

        }

    }

    onForwardEnter() {
        if (!Global.start) return
        this.rigid.awake = true;
        if (this.attackCount == 2) {
            this.attackCount = 0;
            this.path.length = 0;
        }

        this.cd = 0.5 + Math.random() * 0.15;

        this.checkPath();

    }


    onForwardUpdate() {
        if (!Global.start) return

        if (!this.targetPos) {
            this.changeState(STATE.Forward);

        }
        const dis = Tools.getDistance(this.node.position, this.targetPos)

        if (dis < 8) {
            this._moveNext = true;
            this.changeState(STATE.Forward);
        }

        this.skip++;
        if (this.skip > 30) {
            this.rotateRole(this.targetPos);
            this.skip = 0;
        }

        let position = this.node.getPosition();
        position = this.node.parent.convertToWorldSpaceAR(position);
        this.pos1.set(position);
        cc.Vec2.multiplyScalar(this._speed, this._forward, this.speed * this.dt * 2500);
        let dir = this._speed.normalize().multiplyScalar(20);
        this.pos2.x = this.pos1.x + dir.x * GameConfig.pullRange;
        this.pos2.y = this.pos1.y + dir.y * GameConfig.pullRange;
        const result = this.checkRay(this.pos1, this.pos2);
        if (result) {
            const pulseX = GameConfig.pullStrenth * 0.2 * (-4 + 8 * Math.random());
            const pulseY = GameConfig.pullStrenth * 0.2 * (1 + Math.random() * 1.1);
            this.lineRigid.applyForceToCenter(cc.v2(pulseX, pulseY), true);
            if (this.duration > this.cd) {
                this.changeState(STATE.Atk);
                return;
            }
            this.rigid.linearVelocity = this._speed;

        } else {
            this.rigid.linearVelocity = this._speed;

        }
        // console.log(`${this._forward.x} ${this._forward.y}`);

    }

    onAtkEnter() {
        if (!Global.start) return
        this.attackCount++;
        this.rigid.awake = true;
        this.rigid.linearVelocity = cc.Vec2.ZERO;
        this._speed.x = -(200 * Math.random() + 100) * this._forward.x * 20;
        this._speed.y = -(200 * Math.random() + 100) * this._forward.y * 20;
        this.rigid.applyForceToCenter(this._speed, true);
        this.cd = 0.16 + 0.16 * Math.random();
    }
    onAtkUpdate() {
        if (!Global.start) return

        if (this.duration >= this.cd) {
            this.target = Tools.getRandomTarget(Global.players);
            this._speed.x = 150 * this._forward.x * 20 * (0.5 + Math.random() * 0.3);
            this._speed.y = 150 * this._forward.y * 20 * (0.5 + Math.random() * 0.3);
            this.rigid.applyForceToCenter(this._speed, true);
            this.changeState(STATE.Forward);
        }
    }


    checkRay(p0: cc.Vec2, p1: cc.Vec2): boolean {
        const result = cc.director.getPhysicsManager().rayCast(p0, p1, cc.RayCastType.Closest) as cc.PhysicsRayCastResult[];
        if (result.length == 0) {
            return false;
        } else if (result[0].collider.node.group == "default") {
            if (!this.lineRigid) {
                this.lineRigid = result[0].collider.node.getComponent(cc.RigidBody);
            }
            return true;
        }
        return false;
    }

    rotateRole(pos: [number, number]) {
        this._forward.x = pos[0] - this.node.position.x;
        this._forward.y = pos[1] - this.node.position.y;

        this._forward.normalizeSelf();
        this.roleAngel = (MathUtil.radian2angle(Math.atan2(this._forward.y, this._forward.x))) - 90;

        if (this._forward.x >= 0) {
            this.node.scaleX = 1 * Math.abs(this.node.scaleX);
        } else {
            this.node.scaleX = -1 * Math.abs(this.node.scaleX);
        }
        // if (this.roleAngel < 0) {
        //     this.roleAngel += 360;
        // }
        // if (this.roleAngel == 360) {
        //     this.roleAngel = 0;
        // }
        // if (this.roleAngel <= 180 && this.roleAngel >= 0) {
        //     this.node.children[0].scaleY = -1 * Math.abs(this.node.children[0].scaleY);
        // } else {
        //     this.node.children[0].scaleX = 1 * Math.abs(this.node.children[0].scaleX);
        //     this.node.children[0].scaleY = 1 * Math.abs(this.node.children[0].scaleY);
        // }
        this.node.angle = this.roleAngel;
    }

    public addState(state: STATE) {
        let _tmpState = this.getState(state);

        if (_tmpState == null) {
            this.stateList.push(state);
            if (this.stateList.length == 1) {
                this._currentState = state;
            }
        }
        else {
            console.warn(`FSM: current state [${state}] has been added`);
        }
    }

    public addStates(states: object) {
        Object.keys(states).forEach((key) => {
            this.addState(states[key]);
        });

    }

    public removeState(state: STATE) {
        let _tmpState: STATE = this.getState(state);
        if (_tmpState != null) {
            this.stateList.splice(this.stateList.indexOf(_tmpState), 1);
        }
        else {
            console.warn(`FSM:nthe state [${state}] does not exist`);
        }
    }

    public getState(state: STATE): STATE {
        if (this.stateList.indexOf(state) !== -1) {
            return state;
        } else {
            return null;
        }
    }

    public resetState() {
        this.changeState();
    }

    public changeState(state: STATE = this._preState) {
        let _tmpState: STATE = this.getState(state);

        if (_tmpState == null) {
            console.log(`FSM: current state [${state}] is not in state`);
            return;
        }

        if (this._currentState != null) {
            // this.stateFuncs[this._currentState].exit();
        }

        this._preState = this._currentState;
        this._currentState = _tmpState;
        this.duration = 0;
        switch (this._currentState) {
            case STATE.Atk:
                this.onAtkEnter();
                break;
            case STATE.Forward:
                this.onForwardEnter();
                break;
        }

    }

    public update(dt) {
        if (this.paused || dt == 0) return

        if (!Global.start) {
            this.rigid.linearVelocity = cc.Vec2.ZERO;
            this.rigid.angularVelocity = 0;
        }

        if (this._currentState != null) {
            this.dt = dt;
            this.duration += dt;
            switch (this._currentState) {
                case STATE.Atk:
                    this.onAtkUpdate();
                    break;
                case STATE.Forward:
                    this.onForwardUpdate();
                    break;
            }
        }
    }

    public RemoveAllState() {
        if (this._currentState != null) {
            // this.stateFuncs[this._currentState].exit();
            this._currentState = null;
        }
        this.stateList.length = 0;
    }


}