/*
 * @Author: yg
 * @Date: 2022/03/18
 * @Description: 技能详情界面buff描述item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BuffResLO } from "../../../config/BuffResLO";

const { ccclass, property } = cc._decorator;

export interface ISkillBuffDescItemComponentData {
    cfg: BuffResLO;
}

@ccclass
export class SkillBuffDescItemComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    public buffName: cc.Label = undefined;

    @property(cc.RichText)
    public buffDesc: cc.RichText = undefined;

    public index: number;
    private _data: ISkillBuffDescItemComponentData;

    public get data(): ISkillBuffDescItemComponentData {
        return this._data;
    }

    public set data(data: ISkillBuffDescItemComponentData) {
        this.setData(data);
    }

    public setData(data: ISkillBuffDescItemComponentData): void {
        if (!data) return;
        this._data = data;

        // this.buffName.string = data.cfg.name;
        // this.buffDesc.string = data.cfg.desc;
    }
}