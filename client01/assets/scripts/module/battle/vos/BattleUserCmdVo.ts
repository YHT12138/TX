import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BattleUserCmdType } from "../define/BattleClientDef";

@RefClass
export class BattleUserCmdVo
{
    public type: BattleUserCmdType;
    public args: any;
    constructor(type, args: any){
        this.type = type;
        this.args = args;
    }

}