//1
const { ccclass, property } = cc._decorator;

@ccclass
export class PhysicRootComponent extends cc.Component {

    static instanceList: PhysicRootComponent[] = [];

    @property(cc.Boolean)
    enablePhysic: boolean = true;

    @property(cc.Boolean)
    debug: boolean = false;

    @property
    gravity: cc.Vec2 = cc.v2();

    onLoad() {
        PhysicRootComponent.instanceList.push(this);
        if (!cc.director.getPhysicsManager().enabled) {
            cc.director.getPhysicsManager().enabled = this.enablePhysic; // 物理引擎开启
        }
        if (this.debug) {
            cc.director.getPhysicsManager().debugDrawFlags = cc.PhysicsManager.DrawBits.e_shapeBit;
        }
        cc.director.getPhysicsManager().gravity = this.gravity;
    }

    onDestroy() {
        PhysicRootComponent.instanceList.splice(PhysicRootComponent.instanceList.indexOf(this), 1);
        if (PhysicRootComponent.instanceList.length == 0) {
            cc.director.getPhysicsManager().enabled = false;
        }
    }

}