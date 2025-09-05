/**
 * @description: 
 * @author: chenxia
 */

import { IBtNodeParser } from "../../../core/behavior_tree/parsers/base/IBtNodeParser";
import { BattleResVo } from "../vos/res/BattleResVo";

export interface IBattleShellView
{
    onStartLoadResources(): void;
    onFinishLoadResources():void;
    onBattleFrameShow():void;
    onBattleFrameHide():void;
}