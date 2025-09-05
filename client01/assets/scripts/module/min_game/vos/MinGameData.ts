/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-04-07 15:52:00
 * @LastEditors: Jopix
 * @LastEditTime: 2021-08-28 17:34:54
 */

import { NihilityLO } from "../../../config/NihilityLO";

export class MinGameChapterData {
    public name:string;
    public cid: number;
    public layers:NihilityLO[] = [];
}

export class MinGameData {
    public id: number;
    public level : number;
    public chapters: MinGameChapterData[];
}
