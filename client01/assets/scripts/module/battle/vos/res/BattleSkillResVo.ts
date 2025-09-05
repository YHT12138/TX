/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:30:50
 */
/**
 * 技能效果所需数据
 * chenxia
 * @export
 * @class BattleSkillResVo
 */

import { SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";

export class BattleSkillResVo { 

	// 来源id
	public sourceId !: number;
    public skillId !: number; 
    public effectId !: number;

    constructor( res ?: SBattleRes_BattleDef_S2C){
        this.sourceId = res?.sourceId || 0;
        this.skillId = res?.skillId || 0;
        this.effectId = res?.effectId || 0;
    }

    public clone() : BattleSkillResVo{
        let a = Object.create(this);
        return a;
    }
}