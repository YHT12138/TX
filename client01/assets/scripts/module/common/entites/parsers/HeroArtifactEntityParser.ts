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
import { HeroArtifact_GameDef_S2C, UuidCostInfo_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroArtifactModule } from "../../../hero_artifact/HeroArtifactModule";
import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeHeroArtifact)
export class HeroArtifactEntityParser extends BaseEntityParser<HeroArtifact_GameDef_S2C, UuidCostInfo_GameDef_S2C>{

    public initByReward(params: HeroArtifact_GameDef_S2C) {
        if (params.code && params.num) {
            //let haveNum = HeroArtifactModule.Ins.getArtifact(params.uuid || "")?.num ?? 0;
            let addNum = params.num// - haveNum;
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeHeroArtifact, params.code, addNum);
            this._originalReward = params;
        }
        return this.entity;
    }

    public initByCost(params: UuidCostInfo_GameDef_S2C) {
        this._originalCost = params;
        let artifact = HeroArtifactModule.Ins.getArtifact(params.uuid || "");
        if (artifact) {
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeHeroArtifact, artifact.code || 0, params.num || 0);
        }
        return this.entity;
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            HeroArtifactModule.Ins.updateRewrdAndCostItem(this._originalReward);
        }
    };

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        // if (this._originalCost) {
        //     let costNum = this._originalCost.num || 0;
        //     let artifact = HeroArtifactModule.Ins.getArtifact(this._originalCost.uuid || "");
        //    artifact.num -= costNum
        //     HeroArtifactModule.Ins.addItem(artifact)
        // }

        if (this._originalCost) {
            this._originalCost.num *= -1
            HeroArtifactModule.Ins.updateRewrdAndCostItem(this._originalCost);
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<HeroArtifact_GameDef_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(HeroArtifactEntityParser);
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
                let parser = PoolMgr.Ins.impl(HeroArtifactEntityParser);
                parser.initByCost(list.get(i));
                result.addParser(parser)
            }
        }
        return result;
    }

}