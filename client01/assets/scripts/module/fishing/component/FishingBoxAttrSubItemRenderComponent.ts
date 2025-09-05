/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-12-24 16:41:46
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { FishLO } from "../../../config/FishLO";
import { ATTR_TYPE } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SellFish_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { FishingUtils } from "../FishingUtils";
import { FishIconItemComponent } from "./FishIconItemComponent";

const { ccclass, property } = cc._decorator;


@ccclass
export class FishingBoxAttrSubItemRenderComponent extends BaseComponent implements IListItem {
    @property(CommonButtonComponent)
    public btn_sell: CommonButtonComponent = undefined;
    @property(ListView)
    public list_attr: ListView = undefined;
    @property(cc.Label)
    public lb_fish_size: cc.Label = undefined;
    @property(FishIconItemComponent)
    public fishIconItem: FishIconItemComponent = undefined;
    @property(cc.Node)
    public lb_toast: cc.Node = undefined;
    @property(cc.Node)
    public node_item_content: cc.Node = undefined;
    @property(GameSprite)
    public image_color: GameSprite = undefined

    public index: number;
    private _data: any;

    protected onLoad(): void {
        if (this.btn_sell) {
            this.btn_sell.addListener(BtnEventType.OnTouchTap, this._onSellClick, this);
        }
    }

    protected onDestroy(): void {
        if (this.btn_sell) {
            this.btn_sell.destroy()
        }
    }

    private _onSellClick() {
        if (this.data) {
            let targetFishName = FishLO.get(this.data.code).name
            let basePrice = FishLO.get(this.data.code).basePrice
            let params: ICommonTipsDialogData = {
                commonTips: [{ text: i18n`是否出售${targetFishName}，价格为${basePrice[0][2]}铜币`, style: { size: 30, textColor: "d78747" } }],
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        let c2s = new SellFish_Fishing_C2S()
                        c2s.uuid = this.data.uuid
                        FishingProxy.Ins.SellFishRequest(c2s)
                    }
                }
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        }
    }

    get data() {
        return this._data
    }

    set data(data: Fish_GameDef_S2C) {
        this._data = data
        this.setData(data);
    }

    public setData(data: Fish_GameDef_S2C): void {
        if (this.fishIconItem) {
            this.fishIconItem.node.active = !!data.uuid
        }
        if (this.lb_toast) {
            this.lb_toast.active = false
        }
        if (data.uuid) {
            this.btn_sell.node.active = true
            this.fishIconItem.fish = data
            this.image_color.source = `skin/ui/pf_img_dizuo${FishLO.get(data.code).color}`
            this.lb_fish_size.string = FishingUtils.getSizeDesc(data.size);
            if (this.list_attr) {
                let dataList: any = []
                data.attr.foreach((type, value) => {
                    dataList.push({ type: type, value: value, appendTxt: ':', toFixed: 2, attrType: ATTR_TYPE.Player });
                });
                this.list_attr.setItemComponent(SimpleAttrComponent);
                this.list_attr.dataProvider = dataList;
            }
        } else {
            this.lb_toast.active = true
            this.btn_sell.node.active = false
            this.list_attr.node.active = false
        }
    }
}

