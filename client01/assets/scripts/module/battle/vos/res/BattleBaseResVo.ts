/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-05-13 19:42:29
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:30:37
 */
import { List } from "../../../../extension/basecore/List";
import { AccountBuff_BattleDef_S2C, Buff_BattleDef_S2C, SBattleRes_BattleDef_S2C } from "../../../../proxy/proto/BattleDefProto";
/**
 * 效果数据
 * chenxia
 * @export
 * @class BattleBaseRes
 */

export class BattleBaseResVo { 

	// 目标id
	public entityId !:number;

	//技能伤害
	public value !:number;

	//新增buff
	public buffAdd ?: List<Buff_BattleDef_S2C>;

	//去除buff [xId,xId]
	public buffRemove ?:List<number>;

	//buff结算
	public buffAccount:List<AccountBuff_BattleDef_S2C>;

	//作用后血量
	public life !:number;

	//作用后怒气
	public anger !:number;

	// 作用后的护盾值
	public shield !:number;

    //effect状态，暴击，闪避
	public status !:number;

    constructor( res?: SBattleRes_BattleDef_S2C){
        if(res){
            this.entityId = res.entityId || 0;
            this.value = res.value || 0;
            if(res.buffAdd && res.buffAdd.length > 0){
                this.buffAdd = res.buffAdd.clone();
            }else{
                this.buffAdd = undefined;
            }
            if(res.buffRemove && res.buffRemove.length > 0){
                this.buffRemove = res.buffRemove.clone();
            }else{
                this.buffRemove = undefined;
            }

            if(res.buffAccount && res.buffAccount.length > 0){
                this.buffAccount = res.buffAccount.clone();
            }else{
                this.buffAccount = undefined;
            }

            this.life = res.life || 0;
            this.anger = res.anger || 0;
            this.shield = res.shield || 0;
            
            this.status = res.status || 0;
        }else{
            this.entityId = 0;
            this.value =  0;
            this.buffAdd = undefined;
            this.buffRemove = undefined;
            this.life = 0;
            this.anger = 0;
            this.shield = 0;
            this.status = 0;
        }
    }

    public clone() : BattleBaseResVo{
        let newVo = new BattleBaseResVo();
        newVo.entityId = this.entityId;
        newVo.value = this.value;
        newVo.buffAdd = this.buffAdd? this.buffAdd.clone() : undefined;
        newVo.buffRemove = this.buffRemove ? this.buffRemove.clone() : undefined;
        newVo.buffAccount = this.buffAccount? this.buffAccount.clone() : undefined;
        newVo.life = this.life;
        newVo.anger = this.anger;
        newVo.shield = this.shield;
        newVo.status = this.status;
        return newVo;
    }

    public toString():string{

        let addBuff = ""
        if(this.buffAdd){
            for(let i = 0; i<this.buffAdd.length;i++){
                let vo = this.buffAdd.get(i);
                addBuff += `[${vo.xId},${vo.type},${vo.value}]`;
            }
        }

        let rmBuff = "";
        if(this.buffRemove){
            for(let i = 0; i<this.buffRemove.length;i++){
                let id = this.buffRemove.get(i);
                rmBuff += `[${id}]`;
            }
        }
        
        let accountBuff = ""
        if(this.buffAccount){
            for(let i = 0; i<this.buffAccount.length;i++){
                let vo = this.buffAccount.get(i);
                accountBuff += i18n`[ID${vo.type},值${vo.value}]`;
            }
        }

        let curStatus = i18n`[血量：${this.life}怒气：${this.anger}护盾：${this.shield}]`;
        return `血量变化[值${this.value}:状态${this.status}], ${addBuff == "" ? "" : i18n("buff增加：")+addBuff+", "}${rmBuff == "" ? "" : i18n("buff移除： ")+ rmBuff + ", "} ${accountBuff == "" ? "" : i18n("buff结算： ")+ accountBuff + ", "} ${curStatus}`;
    }
}