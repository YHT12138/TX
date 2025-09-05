import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 事件/NPC瞬间移动
 * @export
 * @class
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STeleportBtNodeVo extends BaseActionBtNodeVo {
	//角色id
	public PID: string;
	//坐标
	public Position: cc.Vec2;
}
