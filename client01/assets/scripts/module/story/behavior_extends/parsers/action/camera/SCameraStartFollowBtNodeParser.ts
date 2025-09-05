
import { ActionBtNodeParser } from "../../../../../../core/behavior_tree/parsers/base/ActionBtNodeParser";
import { RefClass } from "../../../../../../extension/basecore/RefDecorator";
import { StoryUtils } from "../../../../StoryUtils";
import { SCameraStartFollowBtNodeVo } from "../../../data/action/camera/SCameraStartFollowBtNodeVo";

/**
 * 镜头震动
 * chenxia
 * @export
 * @class SCameraStartFollowBtNodeParser
 * @extends {BaseActionBtNodeVo}
 */
@RefClass
export class SCameraStartFollowBtNodeParser extends ActionBtNodeParser<SCameraStartFollowBtNodeVo>
{
    public doActionOnce()
    {
        console.log("SCameraStartFollowBtNodeParser", this._data);
    }
}