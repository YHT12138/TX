/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-09-03 11:30:48
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-07 21:56:00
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
export class CostList extends BaseEntityList
{
    /**
     * @description: 解析数据
     * @param {BinaryReader} buffer
     */
     public static parserData(buffer:BinaryReader):CostList {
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
            return EntityDataLoader.Ins.getCostList(list);
        } catch (err) {
            return null;
        }
    }

    public checkEnough(showGetWay: boolean = false) {
        let enough = true;
        for (let i = 0; i < this.entites.length; i++) {
            let entity = this.entites.get(i);
            if (entity.hasNum < entity.num) {
                enough = false;
                if (showGetWay) {
                    entity.showGetWay();
                }
                break;
            }
        }
        return enough;
    }
}