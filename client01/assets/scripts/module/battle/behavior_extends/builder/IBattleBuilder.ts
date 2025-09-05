/**
 * @description: 
 * @author: Zeros
 */
import { IBtNodeParser } from "../../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { BattleBuilderContext } from "./BattleBuilderContext";

export interface IBattleBuilder
{
    build(root: IBtNodeParser, command:any, context: BattleBuilderContext):void;
}