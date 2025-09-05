/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 15:18:47
 */
/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SReward_GameDef_S2C, SCost_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { BagModule } from "../../../bag/BagModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeItem)
export class ItemEntityParser extends BaseEntityParser<SReward_GameDef_S2C, SCost_GameDef_S2C> {

    public initByReward(params: SReward_GameDef_S2C){
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalReward = params;
        return this.entity;
    }

    public initByCost( params: SCost_GameDef_S2C){
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalCost = params;
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward(){
        if(this._originalReward){
             BagModule.Ins.addItem(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost(){
        if(this._originalCost){
            BagModule.Ins.removeItem(this._originalCost);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<SReward_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(ItemEntityParser);
                parser.initByReward(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }

    /**
     * @description: 基于服务端扣费对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getCostList(list: List<SCost_GameDef_S2C>, result: ServerCostList): ServerCostList {
        if (list) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(ItemEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }
}