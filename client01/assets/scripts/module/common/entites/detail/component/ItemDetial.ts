import { ItemLO } from '../../../../../config/ItemLO';
import { ItemVo } from '../../../../bag/vos/ItemVo';
import { IEntityData } from '../../base/IEntityData';
import { EntityDataLoader } from '../../EntityDataLoader';
const { ccclass, property } = cc._decorator;


@ccclass
export class ItemDetial extends cc.Component {

    @property(cc.Label)
    itemName?: cc.Label = undefined;

    @property(cc.Label)
    num?: cc.Label = undefined;

    @property(cc.Label)
    desc?: cc.Label = undefined;

    @property(cc.Node)
    lb_tips?: cc.Node = undefined;

    private _data?: IEntityData;


    //         public gp_baseInfo: eui.Group;
    //         public lb_dt: eui.Label;
    //         public img_tier_icon: eui.Image;
    //         public gp_limit: eui.Group;
    //         public lb_limit: eui.Label;
    //         public gp_btn: eui.Group;
    //         public btn_left: eui.Button;
    //         public btn_right: eui.Button;
    //         public gp_access: eui.Group;
    //         public gp_ways: eui.Group;
    //         public lb_tips: eui.Label;


    start() {
        // [3]
    }

    public set data(data: IEntityData) {
        this._data = data;
        this._updateData();
    }


    public _updateData() {

        if (this._data) {


            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(this._data.type, this._data.code);

            if (this.itemName) {
                this.itemName.string = loader.name;
            }

            if (this.num) {
                this.num.string = i18n`数量: ${this._data.num ? this._data.num.toString() : "0"}`;
            }

            if (this.desc) {
                this.desc.string = loader.desc;
            }

            if (this.lb_tips) {
                if (this._data instanceof ItemVo) {
                    this.lb_tips.active = this._data.expiredDt != 0;
                } else {
                    this.lb_tips.active = false;
                }
            }
        } else {

        }
    }

    //有效数据
    // private updateExpireTime() {
    //             if (this.params.expiredDay) {
    //                 this.lb_dt.visible = true
    //                 this.lb_dt.text = i18n`有效期：${this.params.expiredDay}天`
    //             } else if (this.params.source == BASEITEM_SOURCE.BACKPACK && this.params.expiredDt) {
    //                 this.lb_dt.visible = true

    //                 let dt = this.params.expiredDt - Utils.TimerManager.getServerTime()
    //                 let day = Math.ceil(dt / 86400)
    //                 this.lb_dt.text = `有效期：${day > 1 ? day : i18n("今")}天`
    //             } else {
    //                 this.lb_dt.visible = false
    //             }
    //         }

    // update (deltaTime: number) {
    //     // [4]
    // }
}