import { IListItem } from "../../../component/ui/list/ListView";

import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../core/utils/UIUtils";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { HaloModule } from "../HaloModule";
import { HaloItemCompData, HaloStatus } from "./HaloEventType";



const { ccclass, property } = cc._decorator;

const horseBg = {
    "0": "",
    "1": "",
    "2": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_1"),
    "3": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_2"),
    "4": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_3"),
    "5": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_4"),
    "6": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_5"),
    "7": ResPathUtils.getCommonTexturePath("item_frame/common_img_pinzhikuang_6"),
    "8": "",
};

@ccclass
export class HaloItemComp extends cc.Component implements IListItem {

    index

    @property(cc.Node)
    redNode: cc.Node = undefined;

    @property(cc.Node)
    chooseNode: cc.Node = undefined;

    @property(GameSprite)
    horseImg: GameSprite = undefined;


    @property(GameSprite)
    public itemBg: GameSprite = undefined;

    @property(cc.Node)
    public sumonerWear: cc.Node = undefined;


    private _data: HaloItemCompData = undefined;

    get data() {
        return this._data;
    }

    set data(value: HaloItemCompData) {
        this._data = value;
        this.chooseNode.active = value.isChoose;
        this.horseImg.source = ResPathUtils.getShuzhiPath(value.haloConfig.icon);


        this.updateRed();
        this.sumonerWear.active = this._data?.showSummonerWear;


        let btnComp = this.node.getComponent(GameButton);
        if (btnComp) {
            btnComp.enabled = false;
        }

        let state = this._data.status;

        if (state == HaloStatus.actived || state == HaloStatus.weared) {
            UIUtils.setGrey(this.itemBg.node, false);
            UIUtils.setGrey(this.horseImg.node, false);
            UIUtils.setBlack(this.horseImg.node, false);
        } else if (state == HaloStatus.canActive) {
            UIUtils.setGrey(this.itemBg.node, false);
            UIUtils.setGrey(this.horseImg.node, false);
            UIUtils.setBlack(this.horseImg.node, true);
        } else {
            UIUtils.setGrey(this.itemBg.node, true);
            UIUtils.setGrey(this.horseImg.node, true);
            UIUtils.setBlack(this.horseImg.node, false);
        }

        this.itemBg.source = horseBg[this._data.haloConfig.color];
    }


    public updateRed() {
        //升级升星，激活
        let show = false;
        if (this._data.haloProxyData) {
            show = HaloModule.Ins.isHaloCanUpLvAndStar(this._data.haloProxyData);
        }
        else {
            show = this._data.status == HaloStatus.canActive;
        }
        this.redNode.active = show;
    }

    protected onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._clickFun, this);
    }

    protected onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._clickFun, this);

    }

    private _clickFun() {
        if (this._data.clickFun) {
            this._data.clickFun(this._data);
        }
    }

}
