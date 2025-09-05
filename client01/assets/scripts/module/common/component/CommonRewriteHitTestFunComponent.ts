import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, requireComponent } = cc._decorator;
/**
 * 重写 _hitTest函数以适应不规则图片点击响应
 */
@ccclass
@requireComponent(cc.PolygonCollider)
export class CommonRewriteHitTestFunComponent extends BaseComponent {
	onLoad() {
		(<any>this.node)._hitTest = this.polygonHitTest.bind(this);
	}

	private polygonHitTest(point: cc.Vec2, listener: EventListener) {
		let polygonCollider = this.node.getComponent(cc.PolygonCollider);
		if (polygonCollider) {
			point = this.node.convertToNodeSpace(point);
			point.x -= this.node.getContentSize().width / 2;
			point.y -= this.node.getContentSize().height / 2;
			return cc.Intersection.pointInPolygon(point, polygonCollider.points);
		}
		return false;
	}
}
