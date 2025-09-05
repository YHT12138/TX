import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { EquipLO } from "../../../config/EquipLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Equip_GameDef_S2C, Hero_GameDef_S2C, Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";
import { HeroEquipUtils } from "../../heroEquip/utils/HeroEquipUtils";


const { ccclass, property } = cc._decorator;

const COLORS = {
	"2": "#e7ec74", //绿色
	"3": "#84cbe9", //蓝色
	"4": "#f788f0", //紫色
	"5": "#f47a5e", //橙色
	"6": "#ff6f77", //红色
	"7": "#fde963",
};

export interface HeroAltarEquipItemData {
    hero?: Hero_GameDef_S2C;
    //magicalInfo?:Magical_GameDef_S2C;
    equipInfo?: Equip_GameDef_S2C;
}

@ccclass
export default class HeroAltarEquipItem extends BaseComponent implements IListItem {

    //baseItem节点
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    //装备标记
    @property(cc.Node)
    public resonance: cc.Node = undefined;
    //名称
    @property(GameLabel)
    public heroName: GameLabel = undefined;;
    //部位文字
    @property(GameLabel)
    public posTxt: GameLabel = undefined;;
    //等级文字
    @property(GameLabel)
    public levTxt: GameLabel = undefined;;
    //属性文字
    @property(GameLabel)
    public propTxt: GameLabel = undefined;;
    //属性数值文字
    @property(GameLabel)
    public propNumTxt: GameLabel = undefined;;
    //英雄头像
    @property(cc.Node)
    public baseItemIcon: cc.Node = undefined;

    private _baseItem: BaseItem;

    private _baseItemIcon: BaseItem;

    public index: number;

    // renderOrders?: string[];
    // isSelect?: boolean;

    private _data: HeroAltarEquipItemData;

    public get data(): HeroAltarEquipItemData {
        return this._data;
    }

    public set data(data: HeroAltarEquipItemData) {
        this.setData(data);
    }

    public setData(data: HeroAltarEquipItemData): void {
        if (!data) return;
        this._data = data;
        
        let gameButton = this.node.getComponent(GameButton);
        if(gameButton){
            gameButton.enabled = false;
        }

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
            this._baseItem.isShowNameLabel = false;
        }

        if (!this._baseItemIcon) {
            this._baseItemIcon = this.baseItemIcon.getComponent(BaseItem);
            this._baseItemIcon.isShowNumLabel = false;
            this._baseItemIcon.isShowNameLabel = false;
            this._baseItemIcon.isShowLevelLabel = false;
        }

        let equipInfo = data.equipInfo;
        if (equipInfo) {
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeEquip, code: equipInfo.code, uuid: equipInfo.uuid }) as IEntityDataLoader;
            this._baseItem.loader = loader;
            let code = equipInfo.code;
            let level = equipInfo.level;

            this.heroName.string = loader.name;
            this.heroName.node.color = cc.color().fromHEX(COLORS[loader.color] ?? "#ffffff");
            this.posTxt.string = i18n`${EquipLO.get(code).name}`;
            this.levTxt.string = i18n`${level}`;

            let upgradeCfg = HeroEquipUtils.getEquipLevelCostCfg(code, level);
            let attrs: number[][] = JSON.parse(upgradeCfg.attr);
            let type = attrs[0][0];
            let value = attrs[0][1];
            this.propTxt.string = GeneralConfig.getAttrName(type);
            this.propNumTxt.string = "+" + GeneralConfig.getAttrValue(type, value, 0).toString();
        }

        let heroInfo = data.hero;
        if (heroInfo) {
            let heroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid });
            this._baseItemIcon.loader = heroLoader;
        }

    }

}
