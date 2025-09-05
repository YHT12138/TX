/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-03 11:30:48
 * @LastEditors: yf
 * @LastEditTime: 2022-01-12 16:15:21
 */
/**
 * @description: 
 * @author: Zeros
 */
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { CommonModule } from "../../CommonModule";
import { OrderCommendType } from "../../types/OrderCommendType";
import { EntityDataLoader } from "../EntityDataLoader";
import { BaseServerEntityList } from "./BaseServerEntityList";
import { IEntityData } from "./IEntityData";
import { RewardList } from "./RewardList";

@RefClass
export class ServerRewardList extends BaseServerEntityList {

    /**
     * 处理奖励
     * @memberof ServerRewardList
     */
    public handleClientReward(args: boolean = true) {
        for (let i = 0; i < this._parsers.length; i++) {
            let parser = this._parsers.get(i);
            parser.handleClientReward();
            PoolMgr.Ins.recover(parser);
        }
        this._parsers.clear();
        PoolMgr.Ins.recover(this);
        if (args) {
            CommonModule.Ins.callOrderCommend(OrderCommendType.OnRewardGet, 0)
        }
    }


    get rewardList(): RewardList {
        let list = new List<IEntityData>();
        for (let i = 0; i < this._parsers.length; i++) {
            list.add(this._parsers.get(i).entity);
        }
        return EntityDataLoader.Ins.getRewardList(list);
    }
}