/*
 * @Author: yg
 * @Date: 2022/09/01
 * @Description: 英雄皮肤
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { HeroDerma_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroDermaModule } from "../../../hero_derma/HeroDermaModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";


@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeDerma)
export class HeroDermaEntityParser extends BaseEntityParser<HeroDerma_GameDef_S2C, HeroDerma_GameDef_S2C>{

    public initByReward(params: HeroDerma_GameDef_S2C) {
        this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeDerma, params?.code ?? 0, 1);
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: HeroDerma_GameDef_S2C) {
        let derma = HeroDermaModule.Ins.getDermaInfoByUuid(params.uuid);
        this._originalCost = params;
        if (derma) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeDerma, derma.code || 0, 1);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            HeroDermaModule.Ins.addOrUpdateDerma(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            HeroDermaModule.Ins.removeDerma(this._originalCost.uuid);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<HeroDerma_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroDermaEntityParser);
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
    public static getCostList(list: List<HeroDerma_GameDef_S2C>, result: ServerCostList): ServerCostList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroDermaEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }

        return result;
    }
}