/**
 * 复活的itemcomp
 */
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameSprite } from "../../../extension/game/GameSprite";
import { AbyssMazeHeroInfo_AbyssMazeHero_S2C } from "../../../proxy/proto/AbyssMazeHeroProto";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { MineClearanceModule, MineClearanceModuleEventType } from "../MineClearanceModule";



const { ccclass, property } = cc._decorator;

export interface RiseItemCompData {
    
    hero: Hero_GameDef_S2C;
    resurrectionnum:number
    clickFunc?: (uuid: string, onPos: GameSprite) => any;
}

@ccclass
export class RiseItemComp extends BaseComponent implements IListItem {
    public index: number;

    @property(GameSprite)
    onPos: GameSprite = undefined;

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    private baseItem: BaseItem;

    private _data: RiseItemCompData;

    public onLoad(): void {
        this.baseItem = this.baseItemNode.getComponent(BaseItem);
        this.baseItem.isShowNumLabel = false;
        this.baseItem.isShowNameLabel = true;
        this.baseItem.itemName.node.parent.getComponent(GameSprite).source = ResPathUtils.getCommonTexturePath("common_frame/common_img_mck");
    }

    set data(data: RiseItemCompData) {
        this._data = data;
        let info: IEntityData = {
            type: EEntityType_Common_Enum.EEntityTypeHero,
            code: data.hero.code,
            uuid: data.hero.uuid
        }
        this.baseItem.data = info
        //可能被置换，主动修改等级
        this.baseItem.level.string = String(data.hero.level)
        this.onPos.source = 'MineClearance/ui/auto/sy_img_yizhenwang'
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_END, this.onClick, this);
    }

    private onClick() {
        this._data.clickFunc(this._data.hero.uuid, this.onPos)

    }
}