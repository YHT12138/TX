/*
 * @Author: yg
 * @Date: 2022/04/25
 * @Description: 鱼灵选择界面item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { HeroLO } from "../../../config/HeroLO";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroModule } from "../../hero/HeroModule";
import { HeroUtils } from "../../hero/utils/HeroUtils";

const { ccclass, property } = cc._decorator;

export interface IHeroArtifactSelectItemData {
    artifactInfo: HeroArtifact_GameDef_S2C;
    onClick: (artifactInfo: HeroArtifact_GameDef_S2C) => any;
}

@ccclass
export class HeroArtifactSelectItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    public heroName: cc.Label = undefined;

    private _baseItem: BaseItem;

    public index: number;
    private _data: IHeroArtifactSelectItemData;

    public get data(): IHeroArtifactSelectItemData {
        return this._data;
    }

    public set data(data: IHeroArtifactSelectItemData) {
        this.setData(data);
    }

    public setData(data: IHeroArtifactSelectItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
        }
        let artifact = data.artifactInfo;
        this._baseItem.data = { type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: artifact.code, uuid: artifact.uuid };
        if (artifact.heroUuid) {
            let hero = HeroModule.Ins.getHero(artifact.heroUuid);
            let heroCfg = HeroLO.get(hero.code);
            this.heroName.string = HeroModule.Ins.getHeroNameFromLo(heroCfg) + HeroUtils.getHeroNameSuffix(hero);
        } else {
            this.heroName.string = i18n('未穿戴');
        }
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data.artifactInfo);
    }
}