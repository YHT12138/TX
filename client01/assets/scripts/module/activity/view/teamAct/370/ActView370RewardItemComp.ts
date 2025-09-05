import { IListItem, ListView } from "../../../../../component/ui/list/ListView";
import { BTN_COLOR } from "../../../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { IEntityData } from "../../../../common/entites/base/IEntityData";


const { ccclass, property } = cc._decorator;

export interface ActView370RewardItemCompData {
    rank: string,
    dataList: IEntityData[],
    id: number,
    isGot: boolean,
    canGot: boolean,
    callback :Function,
}

@ccclass
export class ActView370RewardItemComp extends BaseComponent implements IListItem {


    @property(cc.Label)
    rankLb: cc.Label = null;

    @property(ListView)
    rewList: ListView = null;

    @property(CommonButtonComponent)
    button: CommonButtonComponent = null;

    index: number;

    private _data: ActView370RewardItemCompData = undefined; 

    set data(value: ActView370RewardItemCompData) {
        this._data = value;
        this.rankLb.string = value.rank
        this.rewList.dataProvider = value.dataList;

        if(this.button){
            if(value.callback){
                this.button.node.active = true;
                if(value.isGot){
                    this.button.color = BTN_COLOR.GRAY;
                    this.button.string = "已领取"
                }else if(value.canGot){
                    this.button.color = BTN_COLOR.YELLOW;
                    this.button.string = "领取"
                }else{
                    this.button.color = BTN_COLOR.GRAY;
                    this.button.string = "未通关"
                }
            }else{
                this.button.node.active = false;
            }
        }
    }

    private onClick(){
        if(this._data.callback){
            this._data.callback(this._data.id);
        }
    }

    protected onEnable(): void {
        this.button.addListener(BtnEventType.OnTouchEnd, this.onClick, this);
    }

    protected onDisable(): void {
        this.button.removeListener(BtnEventType.OnTouchEnd, this.onClick, this);
    }


}
