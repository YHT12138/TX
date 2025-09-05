/*
 * @Author: lmx 
 * @Date: 2023-10-23 14:14:56 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-26 11:54:34
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";

export interface IHeroPotentialityAttrData {
    /**基础属性类型 */
    type: EAttrType_Battle_Enum;
    /**当前属性数值 */
    value: number;
    /** 当前等级的最大上限  */
    curBarMaxValue: number;
    /** 与上一次的差值  */
    count: number;
}

const { ccclass, property } = cc._decorator;


@ccclass
export class HeroUpPotentialityAttrItem extends BaseComponent implements IListItem {

    @property(cc.ProgressBar)
    public bar_att: cc.ProgressBar = undefined;
    @property(GameSprite)
    public bar: GameSprite = undefined;
    @property(GameSprite)
    public img_attrIcon: GameSprite = undefined;
    @property(GameLabel)
    public lab_attrName: GameLabel = undefined;
    @property(GameLabel)
    public lab_add: GameLabel = undefined;
    @property(GameLabel)
    public lab_cur: GameLabel = undefined;
    @property(GameLabel)
    public lab_max: GameLabel = undefined;
    @property(GameSpine)
    public spine_bar: GameSpine = undefined;
    @property(GameSpine)
    public spine_att: GameSpine = undefined;



    public index: number;
    private _data: IHeroPotentialityAttrData;

    public get data(): IHeroPotentialityAttrData {
        return this._data;
    }

    public set data(data: IHeroPotentialityAttrData) {
        this.setData(data);
    }

    public setData(data: IHeroPotentialityAttrData): void {
        if (!data) return;
        this.bar_att.progress = data.value / data.curBarMaxValue;

        let isMax: boolean = data.value >= data.curBarMaxValue;
        let img = ["qianneng_icon_gongji", "qianneng_icon_shengming", "qianneng_icon_fangyu", "qianneng_icon_sudu"];
        this.img_attrIcon.source = `hero/ui/subView/${img[data.type - 1]}.png`;

        this.lab_attrName.string = `${GeneralConfig.getAttrName(data.type)}`;
        this.lab_add.string = isMax ? `MAX` : (data.count ? `+${data.count}` : ``);
        this.lab_cur.string = `${data.value}/`;
        this.lab_max.string = `${data.curBarMaxValue}`;
        this.bar.source = `hero/ui/subView/${isMax ? "qianneng_img_jinduhuang" : "qianneng_img_jindulan"}.png`;
        // this.lab_cur.node.color = cc.color().fromHEX(isMax ? '#92F245' : '#2A2A36');

        this.spine_bar.node.active = this.spine_att.node.active = !!data.count;
        if (this.spine_bar.node.active) {
            this.spine_att.play("ui_cwqn", false, true);
            this.spine_bar.play("ui_cwqn_sg", false, true);
        }
    }
}