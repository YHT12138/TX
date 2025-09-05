/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EExpType_Exp_Enum } from "../../../../proxy/proto/ExpProto";
import { SCost_GameDef_S2C, SReward_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { PlayerInfoProxy } from "../../../../proxy/proxy/PlayerInfoProxy";
import { PlayerModule } from "../../../player/PlayerModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeExp)
export class ExpEntityParser extends BaseEntityParser<SReward_GameDef_S2C, SCost_GameDef_S2C>{

    public initByReward(params: SReward_GameDef_S2C) {
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalReward = params;
        return this.entity;
    }

    public initByCost(params: SCost_GameDef_S2C) {
        this.entity = new EntityLO(params.type || 0, params.code || 0, params.num || 0);;
        this._originalReward = params;
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            switch (this._originalReward.code) {
                case EExpType_Exp_Enum.EExpTypePlayer:
                    if (this._originalReward.num && this._originalReward.num > 0) {
                        PlayerModule.Ins.allowShowLevelUpPanel = true
                        PlayerModule.Ins.onGetExp(this._originalReward.num)
                    }
                    break;
                case EExpType_Exp_Enum.EExpTypeVip:
                    // 这里直接加经验值会和PlayerInfo下推的经验等级数据冲突，改为调接口请求数据，经验和等级数据都以返回为准，其余数据照常
                    // PlayerModule.Ins.playerInfo.exp += this._originalReward.num || 0;
                    // if (PlayerModule.Ins.playerVip.exp != undefined)
                    // PlayerModule.Ins.playerVip.exp += this._originalReward.num || 0;
                    break;
            }
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            switch (this._originalCost.code) {
                case EExpType_Exp_Enum.EExpTypePlayer:
                    // if (PlayerModule.Ins.playerInfo.exp != undefined)
                    // PlayerModule.Ins.playerInfo.exp -= this._originalCost.num || 0;

                    break;
                case EExpType_Exp_Enum.EExpTypeVip:
                // if (PlayerModule.Ins.playerVip.exp != undefined)
                // PlayerModule.Ins.playerVip.exp -= this._originalCost.num || 0;

            }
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
                let parser = PoolMgr.Ins.impl(ExpEntityParser);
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
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(ExpEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }
}