/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2022-03-11 13:54:32
 */
/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Rune_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { RuneModule } from "../../../rune/RuneModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeRune)
export class HeroRuneEntityParser extends BaseEntityParser<Rune_GameDef_S2C, UuidCostInfo_GameDef_S2C>{

    public initByReward(params: Rune_GameDef_S2C) {
        if (params.code && params.num) {
            let addNum = params.num
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeRune, params.code, addNum);
            this._originalReward = params;
        }
        return this.entity;
    }

    public initByCost(params: UuidCostInfo_GameDef_S2C) {
        this._originalCost = params;
        let artifact = RuneModule.Ins.getRuneByUuid(params.uuid || "");
        if (artifact) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeRune, artifact.code || 0, params.num || 0);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            RuneModule.Ins.updateRewrdAndCostItem(this._originalReward);
        }
    };
    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            this._originalCost.num *= -1
            RuneModule.Ins.updateRewrdAndCostItem(this._originalCost);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<Rune_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroRuneEntityParser);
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
    public static getCostList(list: List<UuidCostInfo_GameDef_S2C>, result: ServerCostList): ServerCostList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroRuneEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }

}