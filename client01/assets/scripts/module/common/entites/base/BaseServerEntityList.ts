/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { IEntityParser } from "../parsers/IEntityParser";

export abstract class BaseServerEntityList implements IPoolInstance {

    protected _parsers: List<IEntityParser> = new List<IEntityParser>();

    /**
     * 添加奖励
     * @param {IEntityParser} parser
     * @memberof BaseServerEntityList
     */
    public addParser(parser: IEntityParser) {
        this._parsers.add(parser);
    }

    /**
     * @description: 获取指定类型的所有解析器
     * @param type 奖励类型
     * @return: 
     */
    public getParsers(type: EEntityType_Common_Enum): List<IEntityParser> {
        let parsers: List<IEntityParser> = new List<IEntityParser>();

        for (let i = 0; i < this._parsers.length; i++) {
            let parser = this._parsers.get(i);
            if (parser.entity.type == type) {
                if (parsers == null)
                    parsers = new List<IEntityParser>();

                parsers.add(parser);
            }
        }
        return parsers
    }

    get parsers(): List<IEntityParser> {
        return this._parsers;
    }

    get length() {
        return this._parsers.length
    }

    impl(): void {

    }
    
    recover(): void {
        this._parsers.clear();
    }
}