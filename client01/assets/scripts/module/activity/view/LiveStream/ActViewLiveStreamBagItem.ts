import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BaseItemRenderData } from "../../../../component/ui/item/BaseItemRenderData";
import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseItemType, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME_PLUS } from "../../../../core/constant/ClientEnum";
import { NumberFormatUtils } from "../../../../core/utils/NumberFormatUtils";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EColorType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BAG_ITEM_TYPE } from "../../../bag/types/BagItemType";
import { BagItem, BagItemData } from "../../../bag/view/BagItem";
import { ResourseBarItemComponent } from "../../../common/component/ResourceBarItemComponent";
import { IEntityDataLoader } from "../../../common/entites/loader/IEntityDataLoader";

export interface ActViewLiveStreamBagItemData extends BagItemData {
    costInfo?: IEntityDataLoader,
}

const { ccclass, property } = cc._decorator;
@ccclass
export class ActViewLiveStreamBagItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    icon?: GameSprite = undefined;

    @property(GameSprite)
    frame?: GameSprite = undefined;

    @property(cc.Label)
    itemName?: cc.Label = undefined;

    @property(cc.Boolean)
    touchEnable: boolean = false;

    @property(GameSpine)
    chooseSpine: GameSpine = undefined;

    @property(ResourseBarItemComponent)
    resourceBar: ResourseBarItemComponent = undefined;

    @property(cc.Label)
    num: cc.Label = undefined;

    @property(GameSprite)
    bg_item: GameSprite = undefined;

    private _data: IEntityDataLoader;

    protected _loader?: IEntityDataLoader;

    private _costInfo: IEntityDataLoader;

    public index: number = 0;

    protected _nodeEnable: boolean = false;

    private _itemType: number = null

    protected onLoad(): void {

    }

    private decorateIcon(data?: BaseItemRenderData) {
        if (!this.icon) return;
        if (!data) {
            this.icon.source = ""
        } else {
            this.icon.source = data.icon;
        }
    }

    private decorateFrame(data?: BaseItemRenderData) {
        if (!this.frame) return;
        if (!data) {
            this.frame.source = ""
        } else {
            this.frame.source = ITEM_COLOR_2_FRAME_PLUS[this._data.color]
        }
    }

    private decorateName(data?: BaseItemRenderData) {
        if (!this.itemName) return;

        if ((this._itemType === BAG_ITEM_TYPE.ARTIFACT || this._itemType == BAG_ITEM_TYPE.RUNE) && this._loader) {
            this.itemName.node.active = true;
            this.itemName.string = this._loader.name;
            this.itemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[this._loader.color]);
        } else {
            if (!data || !data.name) {
                this.itemName.node.active = false;
            } else {
                this.itemName.node.active = true;
                this.itemName.string = data.name;
                this.itemName.node.color = data.nameColor;
            }
        }
    }

    private decorateResourceBar(data?: IEntityDataLoader) {
        if (!this.resourceBar) return
        this.resourceBar.enabled = false;
        if (!data) {
            this.resourceBar.node.active = false;
        } else {
            this.resourceBar.setData({
                type: data.type,
                code: data.code,
                num: data.num,
            })
        }
    }


    private decorateNum(data?: BaseItemRenderData) {
        if (!this.num) return;

        if (!data || data.num <= 0 || data.num == undefined) {
            this.num.node.active = false;
            this.bg_item.node.active = true;
            this.resourceBar.node.active = true;
        } else {
            this.bg_item.node.active = false;
            this.num.node.active = true;
            if (data.num < 0) {
                this.num.node.active = false;
                this.bg_item.node.active = true;
                this.resourceBar.node.active = true;
            } else {
                this.num.node.active = true;
                this.bg_item.node.active = false;
                this.resourceBar.node.active = false;
                this.num.string = `x${NumberFormatUtils.formatNumStyle1(data.num)}`;
            }
        }
    }

    protected _update() {
        if (this._nodeEnable) {
            let renderData = undefined
            if (this._loader)
                renderData = this._loader.getItemRenderData(BaseItemType.Plus);

            this.decorateIcon(renderData);
            this.decorateFrame(renderData);
            this.decorateName(renderData);
            this.decorateNum(renderData)
            this.decorateResourceBar(this._costInfo);
        }
    }

    updateNode() {
        if (!this._nodeEnable || !this._data) return;
        this._update();
    }

    updateChooseType(d: BagItemData) {
        if (d.isChoose) {
            this.chooseSpine.node.active = true
            this.chooseSpine.setLoadCompletedHandle(() => {
                this.chooseSpine.play('animation', true, true)
                this.chooseSpine.setLoadCompletedHandle(null)
            })
            this.chooseSpine.paused = false
            this.chooseSpine.source = ResPathUtils.getNewUIEffectPath('ui_xuanzhong')
            this.chooseSpine.node.scale = 0.78
        }
        else {
            this.chooseSpine.node.active = false
            this.chooseSpine.paused = true
        }
    }

    public set data(d: ActViewLiveStreamBagItemData) {
        this._data = d.info;
        this._costInfo = d.costInfo;
        this.updateChooseType(d)
        this._itemType = d.itemType
        if (!this._data) {
            // 此操作的意图是把 data置空
            this._loader = undefined;
        } else {
            this._loader = this._data//EntityDataLoader.Ins.getDataLoader(this._data);
        }
        this.updateNode();
    }

    public get data(): IEntityDataLoader {
        return this._data;
    }

    onEnable() {
        this._nodeEnable = true;
        this.updateNode();
    }

    onDisable() {
        this._nodeEnable = false;
    }

    imlp() {
        this._nodeEnable = true;
        this._data = undefined;
        this._update();
    }

    recover() {
        this._nodeEnable = false;
        this.reset();
        this.index = 0;
        this._data = undefined;
    }

    reset() {
        this._data = undefined;
        this._update();
    }

}
