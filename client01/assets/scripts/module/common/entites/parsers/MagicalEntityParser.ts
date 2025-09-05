/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { MagicalModule } from "../../../magical/MagicalModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";


@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeMagical)
export class MagicalEntityParser extends BaseEntityParser<Magical_GameDef_S2C, Magical_GameDef_S2C>{

    public initByReward(params: Magical_GameDef_S2C) {
        this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeMagical, params?.code ?? 0, params.num ?? 1);
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: Magical_GameDef_S2C) {
        let magical = MagicalModule.Ins.getMagical(params.uuid);
        this._originalCost = params;
        if (magical) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeMagical, magical.code || 0, this._originalCost.num || 1);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            MagicalModule.Ins.handleClientRewardAndCost(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            this._originalCost.num *= -1;
            MagicalModule.Ins.handleClientRewardAndCost(this._originalCost);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<Magical_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(MagicalEntityParser);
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
    public static getCostList(list: List<Magical_GameDef_S2C>, result: ServerCostList): ServerCostList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(MagicalEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }

        return result;
    }
}