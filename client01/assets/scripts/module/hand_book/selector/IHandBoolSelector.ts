
import { HandBookMainTypeBtnCompData } from "../HandBookMainTypeBtnComp";

import { HandBookItemData } from "../items/HandBookItemComp";

export interface HandBookOriginalData {
    code: number,
    color: number,
    subType?: number,
    /**基础类型 */
    type: number,


    race?: number,
    initStar?: number,
    tier?: number,
    profession?: number
}

export interface IHandBoolSelector {
    /**标题 */
    desc: string;

    handBookType: HandBook_Type;

    /**按钮信息 */
    btnData: HandBookMainTypeBtnCompData;

    /**图鉴原始数据 */
    getAllInfo: () => HandBookOriginalData[];

    /**筛选器配置 */
    filterConfig?: {
        data: IFilterConfData[],
        filterFunc: (filterData: IFilterConfData, data: HandBookOriginalData) => boolean
    };
    /**排序方式 */
    sortConfig: {
        defaultSortFunc: (item01: HandBookItemData, item02: HandBookItemData) => number,
    };
}

export interface IFilterConfData {
    profession?: number;
    name?: string;
    icon: string;
    /**类型（英雄皮肤、主角皮肤） */
    type?: number
}



export enum HandBook_Type {
    Hero = 0, // 英雄
    Toy = 1, // 风物志
    Magic = 2, //武器
    Skin = 3,//皮肤
};

