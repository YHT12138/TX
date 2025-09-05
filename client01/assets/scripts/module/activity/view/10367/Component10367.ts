import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { IEntityData } from "../../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;
export interface ActView10367CompData {
    base: IEntityData,
    quality: string,
    num: number,
    sortnum:number
}
@ccclass
export class Component10367 extends BaseComponent implements IListItem {
    index: number;
    renderOrders?: string[];
    isSelect?: boolean;

    private _data: ActView10367CompData;

    @property(cc.Node)
    item: cc.Node = undefined;

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(GameLabel)
    bottomtips: GameLabel = undefined;

    public get data(): ActView10367CompData {
        return this._data;
    }

    public set data(data: ActView10367CompData) {
        this.setData(data);
    }
    public setData(data: ActView10367CompData): void {
        if (!data) return;
        this.item.getComponent(BaseItem).data = data.base

        if (data.quality == "稀有") {
            this.icon.node.active = true;
            this.icon.source = 'activity/ui/10367/auto/xghy_img_xiyou'
        } else if (data.quality == "限定") {

            this.icon.node.active = true;
            this.icon.source = 'activity/ui/10367/auto/xghy_img_xianding'
        } else {
            this.icon.node.active = false;
        }
        if (data.num == null) {
            this.bottomtips.node.active = false
        } else {

            this.bottomtips.node.active = true;
            this.bottomtips.string = `剩余：${data.num}`
        }
        this.item.scale = 0.95;
        // HeroArtifactModule.Ins._repeatExchange = this.repeatlistdata;
    }
}
