/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-29 17:34:55
 * @LastEditors: yf
 * @LastEditTime: 2021-11-16 15:19:31
 */
/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroEquipModule } from "../../../heroEquip/HeroEquipModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeEquip)
export class HeroEquipEntityParser extends BaseEntityParser<Equip_GameDef_S2C, UuidCostInfo_GameDef_S2C>{

    public initByReward(params: Equip_GameDef_S2C) {
        this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeEquip, params.code || 0, 1);
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: UuidCostInfo_GameDef_S2C) {
        let equip = HeroEquipModule.Ins.getEquipByUuid(params.uuid || '');
        this._originalCost = params;
        if (equip) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeEquip, equip.code || 0, params.num || 0);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            HeroEquipModule.Ins.addEquip(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            HeroEquipModule.Ins.removeEquip(this._originalCost.uuid);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<Equip_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroEquipEntityParser);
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
                let parser = PoolMgr.Ins.impl(HeroEquipEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }

}