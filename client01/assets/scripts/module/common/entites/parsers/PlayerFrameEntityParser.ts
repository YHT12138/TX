

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { FrameInfo_Frame_S2C } from "../../../../proxy/proto/FrameProto";
import { UuidCostInfo_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { PlayerFrameModule } from "../../../player/PlayerFrameModule";


import { ServerCostList } from "../base/ServerCostList";
import { ServerRewardList } from "../base/ServerRewardList";
import { RegisterEntityParser } from "../RegisterEntityParser";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityParser } from "./BaseEntityParser";

@RefClass
@RegisterEntityParser(EEntityType_Common_Enum.EEntityTypeFrame)
export class PlayerFrameEntityParser extends BaseEntityParser<FrameInfo_Frame_S2C, UuidCostInfo_GameDef_S2C>{

    public initByReward(params: FrameInfo_Frame_S2C) {
        if (params.frameId) {
            let addNum = 1
            this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeSummonerTitle, params.frameId, addNum);
            this._originalReward = params;
        }
        return this.entity;
    }

    public initByCost(params: UuidCostInfo_GameDef_S2C) {
        // this._originalCost = params;
        // let skin = PlayerFrameModule.Ins.getFrame(params.uuid)
        // if (skin) {
        //     this.entity = new EntityLO(EEntityType_Common_Enum.EEntityTypeSummonerTitle, skin.code || 0, params.num || 0);
        // }
        // return this.entity;
        return undefined
    };

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public handleClientReward() {
        if (this._originalReward) {
            PlayerFrameModule.Ins.updateFrameReward(this._originalReward)
        }
    };
    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public handleClientCost() {
        if (this._originalCost) {
            this._originalCost.num *= -1
            //  PlayerFrameModule.Ins.updateTittleCost(this._originalReward)
        }
    };

    /**
     * @description: 基于服务端奖励对象获取奖励列表
     * @param list 
     * @param result
     */
    public static getRewardList(list: List<FrameInfo_Frame_S2C>, result: ServerRewardList): ServerRewardList {
        if (list != null && list.length > 0) {
            for (let i = 0; i < list.length; i++) {
                let parser = PoolMgr.Ins.impl(PlayerFrameEntityParser);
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
        // if (list != null && list.length > 0) {
        //     for (let i = 0; i < list.length; i++) {
        //         let parser = PoolMgr.Ins.impl(SummonerTittleEntityParser);
        //         parser.initByCost(list.get(i));
        //         result.addParser(parser)
        //     }
        // }
        return result;
    }

}