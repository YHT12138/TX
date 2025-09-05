import { BaseComponent } from "../../../extension/components/BaseComponent";


const { ccclass, property } = cc._decorator;

export interface ToyExchangeDetailPropertyData {
    lbName: string,
    lbCurNUm: number | string,
    emptyattr?: boolean,
    lbColor?: string
}

@ccclass
export default class ToyExchangeDetailPropertyComp extends BaseComponent {

    @property(cc.Label)
    lbName = undefined;

    @property(cc.Label)
    lbCurNum = undefined;


    @property(cc.Label)
    emptyattr = undefined;



    private _data: ToyExchangeDetailPropertyData = null;

    set data(value: ToyExchangeDetailPropertyData) {

        this._data = value

        

        if(this._data.emptyattr){
            this.lbName.string = '';
            this.lbCurNum.string = '';
            this.emptyattr.string = '无属性'
        }else{
            this.lbName.string = this._data.lbName;
            this.lbCurNum.string = '+' + this._data.lbCurNUm;
            this.emptyattr.string = '';
            if (!this._data.lbColor) return
            //this.lbCurNum.node.color = (new cc.Color()).fromHEX(this._data.lbColor)
            //this.lbName.node.color = (new cc.Color()).fromHEX(this._data.lbColor)
        }





    }

    get data() {
        return this._data
    }


}
