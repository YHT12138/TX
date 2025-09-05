/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SCost_GameDef_S2C, SReward_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { WalletModule } from "../../../wallet/WalletModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeMoney)
export class CurrencyEntityParser extends BaseEntityParser<SReward_GameDef_S2C, SCost_GameDef_S2C>
{

    public initByReward(params: SReward_GameDef_S2C) {
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: SCost_GameDef_S2C) {
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalCost = params;
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            let value = WalletModule.Ins.getCurrency(this._entity.code) + this._entity.num;
            WalletModule.Ins.setCurrency(this._entity.code, value);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            let value = WalletModule.Ins.getCurrency(this._entity.code) - this._entity.num;
            WalletModule.Ins.setCurrency(this._entity.code, value);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<SReward_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(CurrencyEntityParser);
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
        if (list != undefined && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(CurrencyEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }

        return result;
    }
}