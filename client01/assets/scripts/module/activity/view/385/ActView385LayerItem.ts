import { IListItem, ListView } from "../../../../component/ui/list/ListView";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { ActView385Item, ActView385ItemData } from "./ActView385Item";


const { ccclass, property } = cc._decorator;

export interface ActView385LayerItemData {
    /**配置的第一层是最底下的，计算宽度应该反着算 */
    layer: number

    //计算宽度用这个---等于最大层减去配置层+1
    numlayer: number

    layerInfo: ActView385ItemData[]
}

@ccclass
export class ActView385LayerItem extends cc.Component implements IListItem {

    index: number;

    @property(ListView)
    layerList: ListView = null;


    @property(GameSprite)
    bgUse: GameSprite = null;

    private _data: ActView385LayerItemData = undefined

    get data() {
        return this._data
    }
    set data(value: ActView385LayerItemData) {
        this._data = value;
        //根据当前层，确定宽度，设置layout的间距
        let width = 68 + this._data.numlayer * 101;
        let spanx = 0;
        if (this._data.layerInfo.length > 1) {
            let itemWidth = 120;
            spanx = (width - this._data.layerInfo.length * itemWidth) / (this._data.layerInfo.length - 1);
        }
        this.layerList.content.spacingX = spanx;
        this.layerList.setItemComponent(ActView385Item);
        this.layerList.dataProvider = this._data.layerInfo;
        let bgSp = {
            1: 'activity/ui/385/towerui/fdgz_img_8',
            2: 'activity/ui/385/towerui/fdgz_img_2',
            3: 'activity/ui/385/towerui/fdgz_img_3',
            4: 'activity/ui/385/towerui/fdgz_img_4',
            5: 'activity/ui/385/towerui/fdgz_img_5',
            6: 'activity/ui/385/towerui/fdgz_img_6',
            7: 'activity/ui/385/towerui/fdgz_img_7',
            8: 'activity/ui/385/towerui/fdgz_img_1',
        }

        let bgY = {
            1: 15,
            2: 0,
            3: 0,
            4: 0,
            5: 0,
            6: 0,
            7: 0,
            8: 0,
        }
        let source = bgSp[this._data.numlayer];
        if (this._data.layer == 1 && this._data.numlayer != 8) {
            source = `${source}_1`;
        }
        this.bgUse.source = source;
        this.bgUse.node.y = bgY[this._data.numlayer] - 50;
    }


}
