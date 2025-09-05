import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 创建人物角色
 * chenxia
 * @export
 * @class SCreateRoleBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCreateRoleBtNodeVo extends BaseActionBtNodeVo {
	//pID
	public PID: string = "";
	//名称
	public Name: string = "";
	//模型文件
	public Prefab: string = "";
	//初始可见状态
	public Visible: boolean = true;
	//坐标
	public Position: cc.Vec2;
	//转向
	public Direction: number;
	//是否产生阻挡
	public Block: boolean = true;
}
