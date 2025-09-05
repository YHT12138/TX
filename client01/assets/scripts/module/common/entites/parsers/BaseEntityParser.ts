import { IEntityData } from "../base/IEntityData";
import { EntityLO } from "../vos/EntityLO";
import { IEntityParser } from "./IEntityParser";

/**
 * @description: 
 * @author: Zeros
 */
export abstract class BaseEntityParser<T, U> implements IEntityParser {

    protected _originalReward?: T;
    protected _originalCost?: U;

    protected _entity !: EntityLO;

    /**
     * 生成实体
     * @abstract
     * @param {T} parms
     * @return {*}  {EntityLO}
     * @memberof BaseEntityParser
     */
    public abstract initByReward(params: T): EntityLO;

    public abstract initByCost(params: U): EntityLO;

    /**
     * 处理奖励
     * @memberof IEntityParser
     */
    public abstract handleClientReward():void;

    /**
     * 处理消耗
     * @memberof IEntityParser
    */
    public abstract handleClientCost():void;
     
    /**
     * 实体数据 
     * @type {IEntityData}
     * @memberof IEntityParser
     */
    public get entity(): EntityLO{
        return this._entity;
    }

    public set entity( e : EntityLO){
        this._entity = e;
    }
    
    public get originalReward() {
        return this._originalReward;
    }

    public impl() {

    }

    public recover() {
        this._originalReward = undefined
        this._originalCost = undefined
    }
}