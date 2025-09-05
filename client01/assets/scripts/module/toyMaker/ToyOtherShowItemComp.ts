

const { ccclass, property } = cc._decorator;


export interface ToyOtherShowItemData {
    name: string,
    num: string,
    numHight: string

}



@ccclass
export default class ToyOtherShowItemComp extends cc.Component {

    @property(cc.Label)
    name_lb: cc.Label = null;





    private _data: ToyOtherShowItemData;
    set data(data: ToyOtherShowItemData) {
        this.setData(data);
    }
    get data(): ToyOtherShowItemData {
        return this._data;
    }

    public setData(data: ToyOtherShowItemData) {
        this._data = data
        let a = '  '
        let b = '  '
        if (data.num != '0') {
            a = i18n`  ${data.num}(普通)`;
        }

        if (data.numHight != '0') {
            b = i18n`  ${data.numHight}(高级)`;
        }
        this.name_lb.string = this._data.name + '  ' + a + b
    }


}
