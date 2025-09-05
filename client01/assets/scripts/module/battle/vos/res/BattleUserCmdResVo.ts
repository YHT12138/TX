/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:30:50
 */
/**
 * 用户输入
 * chenxia
 * @export
 * @class BattleUserCmdResVo
 */

export class BattleUserCmdResVo { 

	// 来源id
	public touchPos !: cc.Vec3;

    constructor( pos ?: cc.Vec3){
        this.touchPos = pos || cc.v3(0,0,0);
    }

    public clone() : BattleUserCmdResVo{
        let a = Object.create(this);
        return a;
    }
}