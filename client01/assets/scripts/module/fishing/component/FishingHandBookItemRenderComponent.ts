/*
 * @Author: jinkyle.li 
 * @Date: 2022-11-01 15:51:07 
 * @Last Modified by: jinkyle.li
 * @Last Modified time: 2022-11-21 22:00:23
 */

import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { ATTR_TYPE, BTN_COLOR } from "../../../core/constant/ClientEnum";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ActiveHandBook_Fishing_C2S } from "../../../proxy/proto/FishingProto";
import { FishingProxy } from "../../../proxy/proxy/FishingProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SimpleAttrComponent } from "../../common/component/itemRender/SimpleAttrComponent";
import { FishingModule } from "../FishingModule";
import { FishingHandBookFishRenderComponent, IFishingHandBookFishRenderData } from "./FishingHandBookFishRenderComponent";

const { ccclass, property } = cc._decorator;

export interface IFishingHandBookItemRenderData {
    chapterCode: number,
    handBookCode: number,
    name: string;
    fishCodeList: number[];
    rewardAttr: any[];
}


@ccclass
export class FishingHandBookItemRenderComponent extends BaseComponent implements IListItem {
    @property(cc.Label)
    lb_name: cc.Label = undefined;

    @property({ type: ListView })
    list_fish: ListView = undefined;

    @property({ type: ListView })
    list_attr: ListView = undefined;

    @property({ type: CommonButtonComponent })
    btn_active: CommonButtonComponent = undefined;

    @property({ type: GameSprite })
    img_active: GameSprite = undefined;

    public index: number;
    private _data: IFishingHandBookItemRenderData;
    private _allUnlock: boolean = true

    set data(data: IFishingHandBookItemRenderData) {
        this._data = data
        this.setData(data);
    }

    public setData(data: IFishingHandBookItemRenderData): void {
        if (!data) return;
        this._allUnlock = true
        if (this.lb_name) {
            this.lb_name.string = data.name
        }

        if (this.list_fish) {
            let dataList: IFishingHandBookFishRenderData[] = []
            data.fishCodeList.forEach(fishCode => {
                let isUnlock = FishingModule.Ins.fishingHistoryInfoMap[fishCode]?.num > 0
                if (!isUnlock) {
                    this._allUnlock = false
                }
                dataList.push({
                    chapterCode: this._data.chapterCode,
                    handBookCode: this._data.handBookCode,
                    fishCode: fishCode,
                    isUnlock: isUnlock,
                })
            });
            this.list_fish.setItemComponent(FishingHandBookFishRenderComponent);
            this.list_fish.dataProvider = dataList;
        }

        if (this.list_attr) {
            let dataList = []
            data.rewardAttr.forEach((attrArr: number[]) => {
                let type = Number(attrArr[0]);
                let value = Number(attrArr[1]);
                dataList.push({ type: type, value: value, appendTxt: ':', valuePrefix: '+', toFixed: 2, attrType: ATTR_TYPE.Player });
            });
            this.list_attr.setItemComponent(SimpleAttrComponent)
            this.list_attr.dataProvider = dataList;
        }

        let isGot = FishingModule.Ins.fishingInfo.handbookRecord.indexOf(this._data.handBookCode) != -1;

        if (this.btn_active) {
            if(!isGot){
                this.btn_active.node.active = true
                this.btn_active.btnColor = this._allUnlock ?  BTN_COLOR.YELLOW : BTN_COLOR.GRAY;
                this.btn_active.node.getChildByName('red_dot').active = this._allUnlock && !isGot
                this.btn_active.string = i18n("激 活")
            }else{
                this.btn_active.node.active = false;
            }
        }

        if (this.img_active) {
            if (this._allUnlock){
                this.img_active.node.active = isGot
            }else{
                this.img_active.node.active = false
            }
        }
    }

    private _activeHandBook() {
        if (!this._allUnlock) {
            PopMgr.Ins.addMidMsg(i18n('未达到解锁条件'))
            return
        }
        let c2s = new ActiveHandBook_Fishing_C2S();
        c2s.code = this._data.handBookCode
        FishingProxy.Ins.ActiveHandBookRequest(c2s,[this._data.handBookCode])
    }

    protected onEnable(): void {
        this.btn_active.addListener(BtnEventType.OnTouchEnd, this._activeHandBook, this)
    }

    protected onDisable(): void {
        this.btn_active.removeListener(BtnEventType.OnTouchEnd, this._activeHandBook, this)
    }
}

