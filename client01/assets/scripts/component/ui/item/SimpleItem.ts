import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { IEntityData } from '../../../module/common/entites/base/IEntityData';
import { EntityDataLoader } from '../../../module/common/entites/EntityDataLoader';
import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../list/ListView';
const { ccclass, property } = cc._decorator;

@ccclass
export class SimpleItem extends BaseComponent implements IListItem {

    @property(GameSprite)
    icon: GameSprite = undefined;

    @property(cc.Label)
    num?: cc.Label = undefined;

    private _uuid: string = "";
    private _lastEntityType: number = -1;
    private _data?: IEntityData;

    public index: number = 0;

    private _isStart: boolean = false;

    onLoad() {
        this._isStart = false;

    }

    public set data(data: IEntityData) {
        this._data = data;
        this._update();
    }

    private _update() {
        if (this._data && this._isStart) {
            if (this._lastEntityType != this._data.type) {
                this._lastEntityType = this._data.type;
                this.reset();
            }
            let uuid = this._data.uuid ? this._data.uuid : this._data.code.toString();
            if (uuid != this._uuid) {
                this._uuid = uuid;
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._data.type, this._data.code);
                this.icon.source = loader.icon;
            }
            if (this.num) {
                if (this._data.num != undefined) {
                    this.num.enabled = true;
                    this.num.string = `x${NumberFormatUtils.formatNumStyle1(this._data.num)}`
                } else {
                    this.num.enabled = false;
                }
            }
        } else {
            this.reset();
        }
    }

    reset() {
        this.num && (this.num.node.active = true);
    }

    onEnable() {

    }

    onDisable() {
    }

    start() {
        // [3]
        this._isStart = true;
        this._update();
    }
}