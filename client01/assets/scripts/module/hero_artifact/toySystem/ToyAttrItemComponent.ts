

import { IListItem } from "../../../component/ui/list/ListView";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { HeroArtifactLockSlot_HeroArtifact_S2C } from '../../../proxy/proto/HeroArtifactProto';
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { HeroArtifactModule } from "../HeroArtifactModule";

const { ccclass, property } = cc._decorator;

export interface IToyBaptizeExchangeSelectViewClickData {
    uuid?: string;
    showclick: boolean;
    AttrItemdata: IHeroAttrItemComponentData;
    toylength?: number;
    Repeatattruuid?: string;
}

@ccclass
export class ToyAttrItemComponent extends BaseComponent implements IListItem {

    @property(cc.Toggle)
    public toggle_skip: cc.Toggle = undefined;
    @property(HeroAttrItemComponent)
    public attrItem: HeroAttrItemComponent = undefined;
    @property(GameLabel)
    public baptizeattr: GameLabel = undefined;
    @property(GameLabel)
    public emptyattr: GameLabel = undefined;


    public index: number;
    private _data: IToyBaptizeExchangeSelectViewClickData;
    private repeatlistdata: any;

    public get data(): IToyBaptizeExchangeSelectViewClickData {
        return this._data;
    }

    public set data(data: IToyBaptizeExchangeSelectViewClickData) {
        this.setData(data);
    }

    public setData(data: IToyBaptizeExchangeSelectViewClickData): void {
        if (!data) return;
        this._data = data;
        if(!data.AttrItemdata.type){
            this.emptyattr.node.active = true;
            this.attrItem.node.active = false
        }else{
            this.emptyattr.node.active = false;
            
            this.attrItem.node.active = true
            this.attrItem.setData(data.AttrItemdata);

        }
        // this.repeatlistdata = HeroArtifactModule.Ins._repeatExchange;
        if (data.showclick) {
            this.toggle_skip.node.active = true;
            this.toggle_skip.isChecked = false;
         
            // let repeattoy = HeroArtifactModule.Ins.getArtifact(this._data.Repeatattruuid);

            // repeattoy.baptizeAttr.foreach((key, value) => {

            //     let cfg = HeroArtifactBaptizeLO.get(value.attrCode);
            //     if (data.AttrItemdata.type == cfg.attrType) {
            //         if (this.repeatlistdata) {
            //             this.repeatlistdata.push({ lockSlotId: this._data.AttrItemdata.est })
            //             HeroArtifactModule.Ins._slotExchange = this.repeatlistdata
            //             this.toggle_skip.isChecked = true;
            //             this.updatebaptizeclick()
            //         } else {
            //             this.repeatlistdata = new List<HeroArtifactLockSlot_HeroArtifact_S2C>();
            //             this.repeatlistdata.push({ lockSlotId: this._data.AttrItemdata.est })
            //             HeroArtifactModule.Ins._slotExchange = this.repeatlistdata
            //             this.toggle_skip.isChecked = true;
            //             this.updatebaptizeclick()
            //         }
            //     }

            // });
        } else {
            this.toggle_skip.node.active = false;
        }

        // HeroArtifactModule.Ins._repeatExchange = this.repeatlistdata;
    }

    private toggleCallBack() {
        // let repeatbool: boolean;
        let listdata = HeroArtifactModule.Ins._slotExchange;
        if (listdata) {
            if (this.toggle_skip.isChecked) {

                if (this._data.toylength == listdata.length) {
                    PopMgr.Ins.show(i18n`最多选择${this._data.toylength}条属性`);
                    this.toggle_skip.isChecked = false;
                    return;
                } else {
                    listdata.push({ lockSlotId: this._data.AttrItemdata.est })
                }

            }
            else {
                // let repeatdata = HeroArtifactModule.Ins._repeatExchange;
                // if (repeatdata) {

                //     repeatdata.forEach((value1) => {

                //         if (this._data.AttrItemdata.est == value1.lockSlotId) {
                //             repeatbool = false;
                //             PopMgr.Ins.show("一个属性类别在同一风物志下只能存在一个");
                //             this.toggle_skip.isChecked = true;
                //             return;
                //         }

                //     });
                // }
                // if (repeatbool) {
                listdata.forEach((value) => {
                    if (value.lockSlotId == this._data.AttrItemdata.est) {
                        listdata.remove(value)
                    }
                })
                // }




            }
        }
        else {
            listdata = new List<HeroArtifactLockSlot_HeroArtifact_S2C>();
            listdata.push({ lockSlotId: this._data.AttrItemdata.est })
        }
        HeroArtifactModule.Ins._slotExchange = listdata;
        this.updatebaptizeclick();
    }


    updatebaptizeclick() {
        this.baptizeattr.string = `已选${HeroArtifactModule.Ins._slotExchange.length}/${this._data.toylength}属性`
    }

    public onEnable(): void {
        this.toggle_skip.node.on('toggle', this.toggleCallBack, this)
    }

    public onDisable(): void {
        this.toggle_skip.node.off('toggle', this.toggleCallBack, this)
    }

}