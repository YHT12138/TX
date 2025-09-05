import { BaseActionBtNodeVo } from "../../../../../core/behavior_tree/data/base/BaseActionBtNodeVo";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";

/**
 * 技能缺失表现
 * chenxia
 * @export
 * @class SkillMissingBtNodeVo
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SDialogueBtNodeVo extends BaseActionBtNodeVo {
	//内容ID
	public ContentId: number;
	//首句对话
	public IsFirst: boolean;
	//末句对话
	public IsLast: boolean;
}
