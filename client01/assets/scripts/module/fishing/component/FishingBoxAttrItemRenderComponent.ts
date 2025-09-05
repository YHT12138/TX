/*
 * @Author: jinkyle.li
 * @Date: 2022-11-01 15:51:07
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-10 11:02:56
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { FISH_TYPE_NAME } from "../../../core/constant/ClientEnum";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { EFishType_Fishing_Enum } from "../../../proxy/proto/FishingProto";
import { Fish_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { FishingBoxAttrSubItemRenderComponent } from "./FishingBoxAttrSubItemRenderComponent";

const { ccclass, property } = cc._decorator;

export interface IFishingBoxAttrItemRenderData {
    fishType: EFishType_Fishing_Enum,
    fishList: Fish_GameDef_S2C[],
}

@ccclass
export class FishingBoxAttrItemRenderComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    public lb_type_name: cc.Label = undefined;

    @property(ListView)
    public list_fish: ListView = undefined;

    @property(cc.Label)
    lb_type_num: cc.Label = undefined;


    public index: number;

    set data(data: IFishingBoxAttrItemRenderData) {
        this.setData(data);
    }

    public setData(data: IFishingBoxAttrItemRenderData): void {
        if (!data) return;

        if (this.lb_type_name) {
            this.lb_type_name.string = FISH_TYPE_NAME[data.fishType]
        }
        let placeLength = 0;
        if (this.list_fish) {
            let dataList: any = []
            data.fishList.forEach(fish => {
                dataList.push(fish)
                if (fish.uuid) {
                    placeLength++
                }
            });
            this.list_fish.setItemComponent(FishingBoxAttrSubItemRenderComponent);
            this.list_fish.dataProvider = dataList;
        }

        if (this.lb_type_num) {
            this.lb_type_num.string = `${placeLength}/${data.fishList.length}`
        }
    }
}

