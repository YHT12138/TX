/**
 * @description: 
 * @author: Zeros
 */
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ResPathUtils } from "../../../utils/ResPathUtils";
import { CoordType } from "../../types/CoordType";
import { BaseActionBtNodeVo } from "../base/BaseActionBtNodeVo";

@RefClass
export class PlayYellSkillBtNodeVo extends BaseActionBtNodeVo
{
        //聚焦对象
    public FocusType: CoordType;
    //动画持续时间
    public PlayTime: number;

    public collectRes(outlist : List<string>){
        outlist.push("battleSkillRes/prefabs/yellSkillEffect");
    };
}