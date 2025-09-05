const { ccclass, property } = cc._decorator;

@ccclass
export class LineEditor extends cc.Component {

    @property(cc.Node)
    touchNode: cc.Node = null;

    @property(cc.Node)
    gizmoNode: cc.Node = null;

    onEditMode: boolean = false;

    onEnable() {
        this.touchNode.on(cc.Node.EventType.MOUSE_MOVE, this.onMouseMove, this);
    }

    onDisable() {
        this.touchNode.off(cc.Node.EventType.MOUSE_MOVE, this.onMouseMove, this);
    }

    onMouseMove(event: cc.Event.EventMouse) {
        if (this.onEditMode) {
            let location = this.touchNode.convertToNodeSpaceAR(event.getLocation());
            this.gizmoNode.active = true;
            this.gizmoNode.setPosition(location);
        }
    }
}