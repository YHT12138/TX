/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-07 21:51:22
 */
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { IEntityData } from "../base/IEntityData";

export interface IEntityParser extends IPoolInstance {
    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    handleClientReward(): void;

    /**
     * 处理消耗
     * @memberof IEntityParser
     */
    handleClientCost(): void;

    /**
     * 实体数据 
     * @type {EntityLO}
     * @memberof IEntityParser
     */
    entity: IEntityData;

    /**
     * 服务端原始奖励
     * @memberof IEntityParser
     */
    readonly originalReward: any;
}