/*
 * @Author: yg
 * @Date: 2022/04/21
 * @Description: 英雄背包界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSprite } from "../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ItemDataLoader } from "../../common/entites/loader/ItemDataLoader";
import { HeroModule } from "../HeroModule";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroLO } from "../../../config/HeroLO";
import { HeroTransformModule } from "../../heroTransform/HeroTransformModule";
import { HeroTransformEventType } from "../../heroTransform/types/HeroTransformEventType";
import { HeroBagItemTwo,HeroBagBigItemData } from "./HeroBagItemTwo";


const { ccclass, property } = cc._decorator;

export interface IHeroBagViewItemData {
    heroInfo?: Hero_GameDef_S2C;
    heroList?: Hero_GameDef_S2C[];
    itemDataLoader?: ItemDataLoader;
    onClick: (data: IHeroBagViewItemData) => any;

    /**是否显示红点 */
    showRed?: boolean;
}

@ccclass
export class HeroBagViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Node)
    public baseItemNodeBig: cc.Node = undefined;
    @property(GameSprite)
    public onPosImg: GameSprite = undefined;
    @property(cc.Label)
    heroName: cc.Label = undefined;
    @property(GameSprite)
    public compoundImg: GameSprite = undefined;
    @property(cc.Label)
    compoundTxt: cc.Label = undefined;
    @property(cc.Node)
    public redNode: cc.Node = undefined;

    private _baseItem: BaseItem;
    private _baseItemBig: HeroBagItemTwo;

    public index: number;
    private _data: IHeroBagViewItemData;

    public get data(): IHeroBagViewItemData {
        return this._data;
    }

    public set data(data: IHeroBagViewItemData) {
        this.setData(data);
    }

    public setData(data: IHeroBagViewItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            // this._baseItem.isShowNumLabel = false;
            // this._baseItem.isShowNameLabel = false;
        }
        if (!this._baseItemBig) {
            this._baseItemBig = this.baseItemNodeBig.getComponent(HeroBagItemTwo);
            console.log('HeroBagViewItem this._baseItemBig---:',this._baseItemBig);
        }
        let heroInfo = data.heroInfo;
        if (heroInfo) {
            this.compoundImg.node.active = false;
            this.compoundTxt.node.active = false;
            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid, originData: heroInfo });
            // this._baseItem.loader = loader;
            let config = HeroLO.get(heroInfo.code);
            let data: HeroBagBigItemData = {
                loader : loader,
                star: heroInfo.starLevel,
                code: loader.code,
                subType: config.subType,
                // get: get,
                type: EEntityType_Common_Enum.EEntityTypeHero,
                // handBookConfig: info,
                // color: info.color,
                // handBookState: status,
                // heroExt: {
                //     transformSection: transformSection
                // }
            }
            console.log('HeroBagViewItem this._baseItemBig:',this._baseItemBig);
            console.log('HeroBagViewItem setData data:',this._baseItemBig.data, data);
            this._baseItemBig.data = data;
            let onPos = !!heroInfo.pos;
            this.onPosImg.node.active = onPos;
            // UIUtils.setBlack(this._baseItem.icon.node, onPos ? true : false);
            // UIUtils.setBlack(this.baseItemNodeBig, onPos ? true : false);
            this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(heroInfo);
            this.heroName.node.color = HeroUtils.getHeroNameColor(heroInfo);
        } else {
            this.onPosImg.node.active = false;
            this.compoundTxt.node.active = true;
            let loader = data.itemDataLoader;
            // this._baseItem.data = { type: EEntityType_Common_Enum.EEntityTypeItem, code: loader.code };
            this.heroName.string = loader.name;
            this.heroName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
            this.compoundTxt.string = `${loader.hasNum}/${loader.effectData.compoundNum}`;
            let canCompound = loader.hasNum >= loader.effectData.compoundNum;
            this.compoundImg.node.active = canCompound;
            this.compoundTxt.node.color = cc.color().fromHEX(canCompound ? '#b8c551' : '#ff6b71');
            // UIUtils.setBlack(this._baseItem.icon.node, false);
            // UIUtils.setBlack(this.baseItemNodeBig, false);
        }
        this._updateRed();
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._updateRed, this);
        HeroTransformModule.Ins.addListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRed, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);

        BagModule.Ins.removeListener(BagModuleEventType.Update, this._updateRed, this);
        HeroTransformModule.Ins.removeListener(HeroTransformEventType.UpdateTransformHeroInfo, this._updateRed, this);
    }

    private _onClick(): void {
        console.log("_onClick---");
        this.data.onClick(this.data);
    }

    private _updateRed(): void {
        if (!this.data.heroInfo || !this.data.showRed) {
            this.redNode.active = false;
        } else {
            let heroInfo = this.data.heroInfo;
            let config = HeroLO.get(heroInfo.code);
            let starRed = !config.isVoidHero && HeroModule.Ins.isHeroCanUpStar(heroInfo);
            let transformTalentRed = HeroTransformModule.Ins.isHeroCanChooseTalent(heroInfo.uuid);
            let bindHeroRed = config.isVoidHero && !this.data.heroInfo.boundHeroUuid;
            this.redNode.active = starRed || transformTalentRed || bindHeroRed;
        }
    }
}