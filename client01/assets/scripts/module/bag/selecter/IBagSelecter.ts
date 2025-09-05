/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-06-21 17:01:57
 * @LastEditors: yf
 * @LastEditTime: 2022-03-02 11:50:36
 */
import { List } from "../../../extension/basecore/List";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { BagItemData } from "../view/BagItem";

export interface IBagBarStyle {
    up: string;
    down: string;
}

export interface IBagFilterItem {
    key: number;
    icon: string;
    chosenImg: string;
}

export interface IBagFilter {
    data: IBagFilterItem[];
    filterFunc: (filer: IBagFilterItem, data: IEntityData) => boolean;
}

export interface IBagSorter {
    sortFunc: (itemA: BagItemData, itemB: BagItemData) => number;
    data?: any,
}

export interface IBagSelecter {
    desc: string;
    hasHankBook?: boolean;
    moduleId?: number,
    noticeType?: number;
    barSource: IBagBarStyle;
    bookJump?: () => void;
    getAllInfo: () => List<IEntityDataLoader>;
    filterConfig: IBagFilter;
    sorters: IBagSorter[]
    sortScale: number;
    showUseBtn?: (data: BagItemData) => boolean;
    onUseBtnClick?: (data: BagItemData) => any;
}