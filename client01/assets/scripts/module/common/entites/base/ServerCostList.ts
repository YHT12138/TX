/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-03 11:30:48
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-07 21:56:21
 */
/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { PoolMgr } from "../../../../extension/pool/PoolMgr";
import { EntityDataLoader } from "../EntityDataLoader";
import { BaseServerEntityList } from "./BaseServerEntityList";
import { CostList } from "./CostList";
import { IEntityData } from "./IEntityData";

@RefClass
export class ServerCostList extends BaseServerEntityList
{
    /**
     * @description: 处理消耗
     * @return: 
     */
    public handleClientCost()
    {
        for (let i = 0; i < this._parsers.length; i++)
        {
            let parser = this._parsers.get(i);
            parser.handleClientCost();
            PoolMgr.Ins.recover(parser);
        }
        this._parsers.clear();
        PoolMgr.Ins.recover(this);
    }

    get costList() : CostList {
        let list = new List<IEntityData>();
        for (let i = 0; i < this._parsers.length; i++) {
            list.add(this._parsers.get(i).entity);
        }
        return EntityDataLoader.Ins.getCostList(list);
    }
}