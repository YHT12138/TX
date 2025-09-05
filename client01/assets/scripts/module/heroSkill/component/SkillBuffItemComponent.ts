/*
 * @Author: yg
 * @Date: 2022/03/18
 * @Description: 技能详情界面buffitem
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ColorUtils } from "../../../extension/utils/ColorUtils";

const { ccclass, property } = cc._decorator;

export enum buffColor {
    /**蓝色 */
    Blue = 1,
    /**绿色 */
    Green = 2,
    /**红色 */
    Red = 3,
    /**白色 */
    White = 4,
    /**橙色 */
    Orange = 5,
    /**紫色 */
    Purple = 6,
}

export interface ISkillBuffItemComponentData {
    name: string;
    color: buffColor;
}

@ccclass
export class SkillBuffItemComponent extends BaseComponent implements IListItem {
    @property(GameSprite)
    public buffBg: GameSprite = undefined;
    @property(cc.Label)
    public buffName: cc.Label = undefined;
    @property(cc.LabelOutline)
    public buffNameOutLine: cc.LabelOutline = undefined;


    public index: number;
    private _data: ISkillBuffItemComponentData;

    public get data(): ISkillBuffItemComponentData {
        return this._data;
    }

    public set data(data: ISkillBuffItemComponentData) {
        this.setData(data);
    }

    public setData(data: ISkillBuffItemComponentData): void {
        if (!data) return;
        this._data = data;

        this.buffName.string = data.name;
        let bgSource: string;
        let outLineColor: cc.Color;
        switch (data.color) {
            case buffColor.Blue:
                bgSource = "yingxiong_img_bqlan";
                outLineColor = ColorUtils.hexToCCColor(0x216baa);
                break;
            case buffColor.Green:
                bgSource = "yingxiong_img_bqlv";
                outLineColor = ColorUtils.hexToCCColor(0x2d9b78);
                break;
            case buffColor.Red:
                bgSource = "yingxiong_img_bqhong";
                outLineColor = ColorUtils.hexToCCColor(0xb64142);
                break;
            case buffColor.White:
                bgSource = "yingxiong_img_bqhui";
                outLineColor = ColorUtils.hexToCCColor(0x656565);
                break;
            case buffColor.Orange:
                bgSource = "yingxiong_img_bqcheng";
                outLineColor = ColorUtils.hexToCCColor(0xb95311);
                break;
            case buffColor.Purple:
                bgSource = "yingxiong_img_bqzi";
                outLineColor = ColorUtils.hexToCCColor(0x712089);
                break;
        }
        if (bgSource) {
            this.buffBg.source = ResPathUtils.getTexturePath(`hero_new/${bgSource}`);
        }
        if (outLineColor) {
            this.buffNameOutLine.color = outLineColor;
        }
    }
}