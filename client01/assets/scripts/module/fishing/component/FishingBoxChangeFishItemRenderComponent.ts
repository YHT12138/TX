/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 19:39:10
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { FishLO } from "../../../config/FishLO";
import { ATTR_TYPE } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { SellFish_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../common/view/CommonTipsDialog";
import { FishingModule } from "../FishingModule";
import { FishingUtils } from "../FishingUtils";
import { FishingBoxChangeView } from "../view/FishingBoxChangeView";
import { FishIconItemComponent } from "./FishIconItemComponent";

const { ccclass, property } = cc._decorator;


@ccclass
export class FishingBoxChangeFishItemRenderComponent extends BaseComponent implements IListItem {
    @property(CommonButtonComponent)
    public btn_change: CommonButtonComponent = undefined;
    @property(ListView)
    public list_attr: ListView = undefined;
    @property(cc.Label)
    public lb_fish_size: cc.Label = undefined;
    @property(FishIconItemComponent)
    public fishIconItem: FishIconItemComponent = undefined;

    public index: number;
    private _data: any;

    protected onLoad(): void {
        if (this.btn_change) {
            this.btn_change.addListener(BtnEventType.OnTouchTap, this._onSellClick, this);
        }
    }

    protected onDestroy(): void {
        if (this.btn_change) {
            this.btn_change.destroy()
        }
    }

    private _onSellClick() {
        if (this.data) {
            let currentFishName = FishLO.get(FishingModule.Ins.fishingInfo?.fish.code).name
            let targetFishName = FishLO.get(this.data.code).name
            let params: ICommonTipsDialogData = {
                commonTips: [{ text: `是否将${targetFishName}更换为${currentFishName}，并出售${targetFishName}`, style: { size: 30, textColor: "d78747" } }],
                clickCB: (ret) => {
                    if (ret.type == 1) {
                        let c2s = new SellFish_Fishing_C2S()
                        c2s.uuid = this.data.uuid
                        FishingProxy.Ins.SellFishRequest(c2s, [this._onSellCallBackClick.bind(this)])
                    }
                }
            }
            UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, params);
        }
    }

    private _onSellCallBackClick() {
        FishingProxy.Ins.PlaceFishRequest()
        UIMgr.Ins.close(FishingBoxChangeView)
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
        this.fishIconItem.fish = data
        this.lb_fish_size.string = FishingUtils.getSizeDesc(data.size);
        if (this.list_attr) {
            let dataList: any = []
            data.attr.foreach((type, value) => {
                dataList.push({ type: type, value: value, appendTxt: ':', valuePrefix: '+', toFixed: 2, attrType: ATTR_TYPE.Player });
            });
            this.list_attr.setItemComponent(SimpleAttrComponent)
            this.list_attr.dataProvider = dataList;
        }
    }
}

