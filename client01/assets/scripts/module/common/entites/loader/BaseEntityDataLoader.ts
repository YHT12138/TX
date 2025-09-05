/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2022-03-11 14:20:49
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { BaseItemType } from "../../../../core/constant/ClientEnum";
import { IPoolInstance } from "../../../../extension/pool/IPoolInstance";
import { IEntityData } from "../base/IEntityData";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";
import { EntityLO } from "../vos/EntityLO";
import { IEntityDataLoader } from "./IEntityDataLoader";

export abstract class BaseEntityDataLoader implements IEntityDataLoader, IPoolInstance {

    private _entity: EntityLO;
    private _uuid?: string = undefined;
    private _playerId?: number = 0;
    /**
     * @description: 初始化
     */
    init(data: IEntityData) {
        this._entity = new EntityLO(data.type, data.code, data.num);
        this._uuid = data.uuid;
        this._playerId = data.playerId;
    }

    get type(): number {
        return this._entity.type;
    }

    get code(): number {
        return this._entity.code;
    }

    get num(): number {
        return this._entity.num;
    }

    get uuid(): string | undefined {
        return this._uuid;
    }
    get playerId(): number | undefined {
        return this._playerId;
    }

    abstract desc: string;

    abstract isOverlay: boolean;

    abstract name: string;

    abstract hasNum: number;

    abstract color: number;

    abstract icon: string;

    abstract showGetWay(type?: EntityGetWayType): void;

    abstract showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void; //详情

    abstract canUsedTips(): string;

    get entity(): IEntityData {
        return {
            type: this.type,
            code: this.code,
            num: this.num,
            uuid: this._uuid,
            playerId: this._playerId,
        }
    }

    public addNum(num: number) {
        this._entity.addNum(num);
    };

    abstract getItemRenderData(type: BaseItemType) : BaseItemRenderData;
        
    impl(): void {
    }

    recover(): void {
    }

    showBuyView(){
        
    }

}