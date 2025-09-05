/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-21 15:05:01
 */

import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { BaseItemType } from "../../../../core/constant/ClientEnum";
import { IEntityData } from "../base/IEntityData";
import { EntityActionType } from "../types/EntityActionType";
import { EntityGetWayType } from "../types/EntityGetWayType";

export interface IEntityDataLoader extends IEntityData {
    
    /**
     * @description: 初始化
     */
    init(data?: IEntityData):void;

    readonly type: number;
    readonly code: number;
    readonly num: number;

    /**
     * @description: 描述
     */
    readonly desc: string;

    /**
     * @description: 是否可堆叠
     */
    readonly isOverlay: boolean;

    /**
     * 拥有数量
     */
    readonly hasNum: number;

    /**
     * @description: 名字
     */
    readonly name: string;

    /**
     * @description: 品质
     */
    readonly color: number;

    /**
     * @description: 图标路径
     */
    readonly icon: string;

    showGetWay(type?: EntityGetWayType): void;

    showDetails(action: EntityActionType, itemPosInfo?: cc.Vec4): void; //详情

    canUsedTips(): string;

    readonly entity: IEntityData;

    addNum(num: number): void;

    getItemRenderData(type: BaseItemType): BaseItemRenderData;

    showBuyView(): void;
}