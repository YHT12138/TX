import { ListView } from "../../component/ui/list/ListView";
import { GameRichText } from "../../extension/game/GameRichText";
import { GameSprite } from "../../extension/game/GameSprite";
import { ToyMakerPreItemData } from "./ToyMakerPreItemComp";

const { ccclass, property } = cc._decorator;

export interface ToyMakerGroupData {
    list: ToyMakerPreItemData[];
    index: number
}


// 红色风物志高级鉴定获得概率1.468%
// 橙色风物志高级鉴定获得概率13.536%，普通鉴定获得概率0.06%
// 紫色风物志普通鉴定获得概率2.95%
// 蓝色风物志普通鉴定获得概率11.99%


const HandBookGroupHeroConfig = {
    4: {
        //蓝色风物志普通鉴定获得概率11.99%
        title: "<outline color=#000000  width = 2 ><color=#61a0ff>蓝色风物志<color=#feff8b>普通鉴定获得概率<color=#57f571>11.99%</color></outline>",
    },
    3: {
        //  紫色风物志普通鉴定获得概率2.95%
        title: "<outline color=#000000  width = 2 ><color=#FF6FF0>紫色风物志<color=#feff8b>普通鉴定获得概率<color=#57f571>2.95%</color></outline>",
    },
    2: {
        //橙色风物志高级鉴定获得概率13.536%，普通鉴定获得概率0.06%
        title: "<outline color=#000000  width = 2 ><color=#FF7734>橙色风物志<color=#feff8b>高级鉴定获得概率<color=#57f571>13.536%<color=#feff8b>,普通鉴定获得概率<color=#57f571>0.06%</color></outline>",
    },
    1: {
        //  红色风物志高级鉴定获得概率1.468%
        title: '<outline color=#000000 width= 2 ><color=#FF5656>红色风物志<color=#feff8b>高级鉴定获得概率<color=#57f571>1.468%</outline>'
    }
}



@ccclass
export default class ToyMakerPreGroupComp extends cc.Component {


    @property(cc.RichText)
    title: cc.RichText = undefined


    @property(ListView)
    list: ListView = undefined



    private _data: ToyMakerGroupData;
    set data(data: ToyMakerGroupData) {
        this.setData(data);
    }
    get data(): ToyMakerGroupData {
        return this._data;
    }

    public setData(data: ToyMakerGroupData) {
        this._data = data;
        if (data.index) {
            let index = data.index
            this.title.string = i18n(HandBookGroupHeroConfig[index].title)
        }
        this.list.dataProvider = data.list
    }

}