import { BaseItem } from "../../component/ui/item/BaseItem";
import { IListItem } from "../../component/ui/list/ListView";
import { UIUtils } from "../../core/utils/UIUtils";
import { BaseComponent } from "../../extension/components/BaseComponent";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroUtils } from "../hero/utils/HeroUtils";
import { HeroTransformModule } from "./HeroTransformModule";


const { ccclass, property } = cc._decorator;

export interface IHeroTransformChoosePanelItemData {
    heroInfo?: Hero_GameDef_S2C;
    heroList?: Hero_GameDef_S2C[];
    isSelect?: boolean;
    onClick: (data: IHeroTransformChoosePanelItemData) => any;
}

@ccclass
export class HeroTransformChoosePanelItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    heroName: cc.Label = undefined;
    @property(GameSprite)
    selectImg: GameSprite = undefined;
    @property(GameLabel)
    levelLb: GameLabel = undefined;

    private _baseItem: BaseItem;

    public index: number;
    
    private _data: IHeroTransformChoosePanelItemData;
    public get data(): IHeroTransformChoosePanelItemData { return this._data; }
    public set data(data: IHeroTransformChoosePanelItemData) { this.setData(data); }
    public setData(data: IHeroTransformChoosePanelItemData): void {
        if (!data) return;
        this._data = data;

        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
            this._baseItem.isShowNameLabel = false;
        }
        let heroInfo = data.heroInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: heroInfo.code, uuid: heroInfo.uuid, originData: heroInfo });
        this._baseItem.loader = loader;
        this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(heroInfo);
        this.heroName.node.color = HeroUtils.getHeroNameColor(heroInfo);

        this.selectImg.node.active = data.isSelect;
        UIUtils.setBlack(this._baseItem.icon.node, data.isSelect);

        let heroTransformInfo = HeroTransformModule.Ins.getHeroTransformInfo(heroInfo.uuid);
        let level = heroTransformInfo?.transformLevel ?? 0;
        if (level == 0) {
            this.levelLb.node.parent.active = false;
        }
        else {
            this.levelLb.node.parent.active = true;
            let sectionLevel = Math.floor(level / 6) + 1;
            let transLevel = level % 6;
            this.levelLb.string = `${sectionLevel}-${transLevel}`;
        }
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data);
    }
}