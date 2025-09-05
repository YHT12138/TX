/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2021-12-16 14:20:25
 */
/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Fish_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { FishingModule } from "../../../fishing/FishingModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";


@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeFish)
export class FishEntityParser extends BaseEntityParser<Fish_GameDef_S2C, string>{

    public initByReward(params: Fish_GameDef_S2C) {
        this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeFish, params.code || 0, 1);
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: string) {
        let hero = FishingModule.Ins.getFish(params);
        this._originalCost = params;
        if (hero) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeFish, hero.code || 0, 1);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            FishingModule.Ins.addFish(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            FishingModule.Ins.removeFish(this._originalCost);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<Fish_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(FishEntityParser);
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
    public static getCostList(list: List<string>, result: ServerCostList): ServerCostList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(FishEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }

        return result;
    }
}