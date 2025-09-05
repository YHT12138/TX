/**
 * @description: 
 * @author: Zeros
 */

import { List } from "../../../../extension/basecore/List";
import { IEntityDataLoader } from "../loader/IEntityDataLoader";

export abstract class BaseEntityList{

    protected _entites: List<IEntityDataLoader> = new List<IEntityDataLoader>();

    /**
     * 添加对象
     * @param {IEntityDataLoader} parser
     * @memberof BaseEntityList
     */
    public addEntity(parser: IEntityDataLoader) {
        this._entites.add(parser);
    }

    /**
     * @description: 合并一个奖励列表的内容
     * @param list 奖励解析器对象
     * @return: 
     */
    public addList(list: BaseEntityList) {
        let entites = list.entites;
        if (entites != null && entites.length > 0) {
            for (let i = 0; i < entites.length; i++) {
                let addEntity = entites.get(i);
                if (addEntity.isOverlay) {
                    //处理可叠加的奖励
                    let parser = this.getAnyEntity(addEntity.type, addEntity.code);
                    if (parser != undefined)
                        parser.addNum(addEntity.num);
                    else
                        this.addEntity(addEntity);
                }
                else {
                    this.addEntity(addEntity);
                }
            }
        }
    }

    public getAnyEntity(type: number, code: number){
        for(let i = 0; i < this._entites.length; i++){
            let entity = this._entites.get(i);
            if(entity.type == type &&  entity.code == code){
                return entity;
            }
        }
        return undefined;
    }

    // /**
    //  * @description: 飘字展示奖励内容
    //  * @param factor 倍数
    //  * @return: 
    //  */
    // public popDesc(factor: number = 1) {
    //     if (this._parsers.length <= 0)
    //         return;

    //     for (let i = 0; i < this._parsers.length; i++) {
    //         let parser = this._parsers.get(i);
    //         PopMgr.Ins.show(parser.getDesc(factor));
    //     }
    // }

    // /**
    //  * @description: 获取奖励描述的列表
    //  * @param factor 倍数
    //  * @return: 
    //  */
    // public getDescList(factor: number = 1): List<string> {
    //     if (this._parsers.length <= 0)
    //         return null;

    //     let descList: List<string> = new List<string>();
    //     for (let i = 0; i < this._parsers.length; i++) {
    //         let parser = this._parsers.get(i);
    //         descList.add(parser.getDesc(factor));
    //     }

    //     return descList;
    // }

    /**
    //  * @description: 获取所有奖励的描述
    //  * @param factor 倍数
    //  * @param split 分隔符
    //  * @return: 
    //  */
    // public getDesc(factor: number = 1, split: string = " "): string {
    //     if (this._parsers.length <= 0)
    //         return null;

    //     let desc: string = "";
    //     for (let i = 0; i < this._parsers.length; i++) {
    //         if (i > 0 && i < this._parsers.length - 1)
    //             desc += split;

    //         let parser = this._parsers.get(i);
    //         desc += parser.getDesc(factor);
    //     }

    //     return desc;
    // }

    get entites(): List<IEntityDataLoader> {
        return this._entites;
    }

    get length() {
        return this._entites.length
    }
}