/*
 * @Author: yg
 * @Date: 2022/06/22
 * @Description: 七日签到item
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem } from "../../../component/ui/list/ListView";
import { REWARD_STATUS } from "../../../core/constant/ClientEnum";
import { MathUtils } from "../../../core/utils/MathUtils";
import { NumberFormatUtils } from "../../../core/utils/NumberFormatUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityActionType } from "../../common/entites/types/EntityActionType";
import { TimeMgr } from "../../../extension/time/TimeMgr";

const { ccclass, property } = cc._decorator;

export interface IActView12ComponentData {
    isBig: boolean;
    day: number;
    itemData: IEntityData;
    status: REWARD_STATUS;
}

@ccclass
export class ActView12Component extends BaseComponent implements IListItem {
    @property(cc.Node)
    public blackGroup: cc.Node = undefined;
    @property(cc.Node)
    public normalBgGroup: cc.Node = undefined;
    @property(cc.Node)
    public specialBgGroup: cc.Node = undefined;
    @property(GameSprite)
    public normalBgImg: GameSprite = undefined;
    @property(GameSprite)
    public specialBgImg: GameSprite = undefined;
    @property(cc.Label)
    public itemName: cc.Label = undefined;
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(cc.Label)
    public itemNum: cc.Label = undefined;
    @property(GameSprite)
    public getImg: GameSprite = undefined;
    @property(cc.Label)
    public dayTxt: cc.Label = undefined;
    @property(GameSprite)
    public dayTxtBg: GameSprite = undefined;
    @property(GameSpine)
    public normalEffect: GameSpine = undefined;
    @property(GameSpine)
    public specialEffect: GameSpine = undefined;
    @property(GameSprite)
    public itemBg: GameSprite = undefined;
    @property(GameSprite)
    public curItemBg: GameSprite = undefined;


    public index: number;
    private _data: IActView12ComponentData;

    public get data(): IActView12ComponentData {
        return this._data;
    }

    public set data(data: IActView12ComponentData) {
        this.setData(data);
    }

    public setData(data: IActView12ComponentData): void {
        if (!data) return;
        this._data = data;

        this.dayTxt.string = i18n`第${MathUtils.formatNumToCharacter(data.day)}天`;
        let itemData = data.itemData;
        let loader = EntityDataLoader.Ins.getDataLoader(itemData);
        this.itemNum.string = 'x' + NumberFormatUtils.formatNumStyle1(itemData.num);
        this.itemIcon.source = loader.icon;
        this.itemName.string = loader.name;
        let isBig = data.isBig;
        this.normalBgGroup.active = !isBig;
        this.specialBgGroup.active = isBig;
        //this.itemIcon.node.position = isBig ? cc.v3(48, 0, 0) : cc.v3(0, 0, 0);
        //this.itemNum.node.position = isBig ? cc.v3(103, -32.5, 0) : cc.v3(27, -32.5, 0);
        this.node.setContentSize(isBig ? this.specialBgImg.node.getContentSize() : this.normalBgImg.node.getContentSize());
        //let canGet = data.status == REWARD_STATUS.AVAILABLE;
        //this.normalEffect.node.active = !isBig && canGet;
        //this.specialEffect.node.active = isBig && canGet;
        this._updateState(data.status);
        if(data.day == 7) {
            this.itemBg.source = 'activity/ui/12/auto/qiriqiandao_bar2';
            this.curItemBg.source = 'activity/ui/12/auto/qiriqiandao_bar2_se';
            this.getImg.source = 'activity/ui/12/auto/qiriqiandao_bar2_mask';
            this.itemBg.node.x = 165;
            this.curItemBg.node.x = 165;
            this.getImg.node.x = 165;
            this.itemBg.node.y = 33;
            this.curItemBg.node.y = 33;
            this.getImg.node.y = 33;
            this.dayTxt.node.active = false;
            this.getImg.node.getChildByName("getsp").y = 0;
            this.blackGroup.x = 310;
            this.blackGroup.y = 30;
            console.log("this.itemBg.node.x",this.itemBg.node.x);
            console.log("this.curItemBg.node.x",this.curItemBg.node.x);
            console.log("this.getImg.node.x",this.getImg.node.x);
        }
    }

    private _updateState(status: REWARD_STATUS): void {
        let bgSource: string;
        let dayTxtColor: string;
        switch (status) {
            case REWARD_STATUS.RECEIVED:// 已领
                this.curItemBg.node.active = false;
                bgSource = 'activity/ui/12/auto/qrqd_img_btn1';
                dayTxtColor = '#503b20';
                break;
            case REWARD_STATUS.AVAILABLE://可领取
                bgSource = 'activity/ui/12/auto/qrqd_img_btn1';
                dayTxtColor = '#623800';
                break;
            case REWARD_STATUS.UNAVAILABLE:// 不可领
                bgSource = 'activity/ui/12/auto/qrqd_img_btn2';
                dayTxtColor = '#503b20';
                break;
        }
        
        let isReceived = status == REWARD_STATUS.RECEIVED;
        UIUtils.setBlack(this.blackGroup, isReceived);
        this.getImg.node.active = isReceived;
        //this.normalBgImg.source = bgSource;
        // this.dayTxt.node.color = cc.color().fromHEX(this.data.isBig ? '#ff6f60' : dayTxtColor);
        this.dayTxt.node.color = cc.color().fromHEX(dayTxtColor);
        this.dayTxtBg.source = bgSource;
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onItemClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onItemClick, this);
    }

    private _onItemClick(): void {
        switch (this.data.status) {
            case REWARD_STATUS.AVAILABLE:
            case REWARD_STATUS.RECEIVED:
            case REWARD_STATUS.UNAVAILABLE:
                let itemNode = this.node;
                let loader = EntityDataLoader.Ins.getDataLoader(this.data.itemData);
                let worldPos = itemNode.parent.convertToWorldSpaceAR(itemNode.position);
                loader.showDetails(EntityActionType.Detial, new cc.Vec4(worldPos.x, worldPos.y, itemNode.width, itemNode.height));
                break;
        }
    }
}