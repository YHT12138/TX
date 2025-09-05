import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListItemRenderComponent } from "../../../../component/ui/list/ListItemRenderComponent";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { HeroModule } from "../../../hero/HeroModule";
import { HeroUtils } from "../../../hero/utils/HeroUtils";


const { ccclass, property } = cc._decorator;


export type ActView419HeroListItemData = {
    uuid: string,
    code: number,
}


@ccclass
export class ActView419HeroListItem extends ListItemRenderComponent<ActView419HeroListItemData>{

    @property(cc.Node)
    public base_item_plus: cc.Node = undefined;
    @property(GameLabel)
    heroName: GameLabel = undefined;


    onLoad() {
        super.onLoad && super.onLoad()
    }

    public index: number;
    protected _data: ActView419HeroListItemData;
    public get data(): ActView419HeroListItemData {
        return this._data;
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    public dataChanged(): void {
        let vo = HeroModule.Ins.getHero(this.data.uuid)
        this.base_item_plus.getComponent(BaseItem).data = {
            uuid: this.data.uuid,
            code: vo.code,
            type: EEntityType_Common_Enum.EEntityTypeHero
        }
        
        if (this.heroName) {
            let heroAvator = HeroModule.Ins.getAvatorFromCode(vo.code)
            this.heroName.string = heroAvator.name;
            this.heroName.node.color = HeroUtils.getHeroNameColor(vo);
        }
    }



}