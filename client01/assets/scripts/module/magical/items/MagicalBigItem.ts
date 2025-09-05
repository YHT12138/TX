/*
 * @Author: yg
 * @Date: 2022/08/23
 * @Description: 武器item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { BaseItemType } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { GameSprite } from "../../../extension/game/GameSprite";
import { MathLabel } from "../../../extension/game/MathLabel";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { MagicalDataLoader } from "../../common/entites/loader/MagicalDataLoader";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../views/MagicalDetailPanel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { MagicalAwakeLevelItem } from "./MagicalAwakeLevelItem";

const { ccclass, property } = cc._decorator;

export interface IMagicalBigItemData {
    magicalInfo: Magical_GameDef_S2C;
    /**是否禁止点击 */
    forbidClick?: boolean
}

@ccclass
export class MagicalBigItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(cc.Node)
    public starNode: cc.Node = undefined;
    @property(MathLabel)
    public itemLevel: MathLabel = undefined;

    @property(cc.Node)
    public awakeIcon: cc.Node = undefined;

    @property(GameSpine)
    public awakeSpine: GameSpine = undefined;

    public index: number;
    private _data: IMagicalBigItemData;

    private _star: HeroStarComponent;
    private get star() {
        if (!this._star) {
            this._star = this.starNode.getComponent(HeroStarComponent);
        }
        return this._star;
    }

    public get data(): IMagicalBigItemData {
        return this._data;
    }

    public set data(data: IMagicalBigItemData) {
        this.setData(data);
    }

    public setData(data: IMagicalBigItemData): void {
        if (!data) return;
        this._data = data;

        let magical = data.magicalInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid }) as MagicalDataLoader;
        let renderData = loader.getItemRenderData(BaseItemType.Plus);
        this.star.data = renderData.starInfo;
        this.star.setGap(renderData.starInfo.gap);
        //this.itemBg.node.color = (new cc.Color()).fromHEX(this._getBgColor(loader.color));
        this.itemIcon.source = renderData.icon2;
        this.itemLevel.value = magical.level;
        if (this.awakeIcon) {
            if (magical.extremeLevel) {
                let comp = this.awakeIcon.getComponent(MagicalAwakeLevelItem);
                comp.setData(magical.extremeLevel);
                this.awakeIcon.active = true;
            }
            else {
                this.awakeIcon.active = false;
            }
        }

        if (this.awakeSpine) {
            if (magical.extremeLevel) {
                this.awakeSpine.node.active = true;
            }
            else {
                this.awakeSpine.node.active = false;
            }
        }
    }

    private _getBgColor(Color: number) {
        switch (Color) {
            case 2:
                return '#9a9e5d' //绿色
            case 3:
                return '#6a74bc' //蓝色
            case 4:
                return '#86548f'//紫色
            case 5:
                return '#ea6345'//橙色
            case 6:
                return '#e6535a'//红色
            case 7:
                return '#FFC24D'//金色
            default:
                return '#828282';
        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        if (this._data?.forbidClick) {
            return;
        }
        let param: IMagicalDetailPanelData = {
            myMagicalUuid: this.data.magicalInfo.uuid,
            notShowOperateBtn: true
        }
        UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
    }
}