/*
 * @Descripttion: 
 * @version: 
 * @Author: Zeros
 * @Date: 2021-09-03 11:30:48
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-07 21:56:13
 */
/**
 * @description: 
 * @author: Zeros
 */

import { Json } from "../../../../extension/basecore/Json";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BinaryReader } from "../../../../extension/stream/buffer/BinaryReader";
import { EntityDataLoader } from "../EntityDataLoader";
import { EntityLO } from "../vos/EntityLO";
import { BaseEntityList } from "./BaseEntityList";
import { IEntityData } from "./IEntityData";

@RefClass
export class RewardList extends BaseEntityList {

    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
     public static parserData(buffer:BinaryReader):RewardList {
        let dataStr = buffer.readString();
        if (dataStr == null || dataStr.length <= 0) {
            return null;
        }

        try {
            let data = Json.parse(dataStr) as Array<Array<number>>;
            if (data == null || data.length <= 0) {
                return null;
            }
    
            let list = new List<IEntityData>();
            while (data.length > 0) {
                let lo = EntityLO.parseData(data.shift());
                if (lo != null) {
                    list.add(lo);
                }
            }
            return EntityDataLoader.Ins.getRewardList(list);

        } catch (err) {
            return null;
        }
    }

    public clone():RewardList {
        let rewards = new RewardList();
        for (let i = 0; i < this.entites.length; i++) {
            rewards.addEntity(this.entites[i]);
        }
        return rewards;
    }
}