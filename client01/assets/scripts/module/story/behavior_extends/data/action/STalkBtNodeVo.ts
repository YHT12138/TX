import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 说话
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class STalkBtNodeVo extends BaseActionBtNodeVo {
	//角色ID
	public PID: string = "";
	//内容ID
	public ContentID: number;
}
