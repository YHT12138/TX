/*
 * @Author: yg
 * @Date: 2023/09/18
 * @Description: 风物志洗练页面特效item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSpine } from "../../../extension/game/GameSpine";
import { EColorType_Common_Enum } from "../../../proxy/proto/CommonProto";

const { ccclass, property } = cc._decorator;

export interface IToyBaptizeViewEffectItemData {
    attrId: number;
}

const EffectConfig: { [color: number]: { effectSource: string, effectAnim: string } }  = {
    [EColorType_Common_Enum.EColorTypeWhite]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_wanjuxilian',
    },
    [EColorType_Common_Enum.EColorTypeGreen]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_qing',
    },
    [EColorType_Common_Enum.EColorTypeBlue]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_lan',
    },
    [EColorType_Common_Enum.EColorTypePurple]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_zi',
    },
    [EColorType_Common_Enum.EColorTypeOrange]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_huang',
    },
    [EColorType_Common_Enum.EColorTypeRed]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_hong',
    },
    [EColorType_Common_Enum.EColorTypeLegend]: {
        effectSource: 'toyMain/new_spine/ui_xilianchenggong/ui_wanjuxilian',
        effectAnim: 'ui_xilianchenggong_huang',
    },
}

@ccclass
export class ToyBaptizeViewEffectItem extends BaseComponent implements IListItem {
    @property(GameSpine)
    public effect: GameSpine = undefined;


    public index: number;
    private _data: IToyBaptizeViewEffectItemData;

    public get data(): IToyBaptizeViewEffectItemData {
        return this._data;
    }

    public set data(data: IToyBaptizeViewEffectItemData) {
        this.setData(data);
    }

    public setData(data: IToyBaptizeViewEffectItemData): void {
        if (!data) return;
        this._data = data;

        let cfg = HeroArtifactBaptizeLO.get(data.attrId);
        if (cfg) {
            let config = EffectConfig[cfg.attrQuality] ?? EffectConfig[EColorType_Common_Enum.EColorTypeWhite];
            this.effect.source = config.effectSource;
            this.effect.play(config.effectAnim, false,  true);
        } else {
            this.effect.source = '';
        }
    }
}