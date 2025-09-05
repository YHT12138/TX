import { BaseItem } from "../../../../component/ui/item/BaseItem";
import { ListView } from "../../../../component/ui/list/ListView";
import { GeneralConfig } from "../../../../core/constant/GeneralConfig";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBasePanel } from "../../base/ActivityBasePanel";

@RefClass
export class ActView249Reward extends ActivityBasePanel {
    private _lb_snowReward: GameLabel;
    private _gp_rewards: ListView;
    private _receiveBtn: CommonButtonComponent;

    private _placeEff2Config = {};
    private _id: number;
    constructor() {
        super();
        this.skinName = "activity/prefabs/views/249/ActView249Reward"
    }

    init(root: cc.Node) {
        super.init(root);
        this.isClickMaskerToClose = false
        this._lb_snowReward = this.ResBase.getComponent("lb_snowReward", GameLabel);
        this._receiveBtn = this.ResBase.getComponent("receiveBtn", CommonButtonComponent);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.item.getComponent(BaseItem).touchEnable = true;
        this._gp_rewards.setItemComponent(BaseItem);
    }
    addEvents() {
        this._receiveBtn.addListener(BtnEventType.OnTouchTap, this._onReceiveBtnHandler, this);
    }
    removeEvents() {
        this._receiveBtn.removeListener(BtnEventType.OnTouchTap, this._onReceiveBtnHandler, this);
    }

    private _onReceiveBtnHandler() {
        let info = this.info;
        let data = this.data;
        let placeLevel = data.placeLevel;
        let maxLevel = data.maxLevel;
        let currentConfig = this._placeEff2Config[placeLevel];
        if (currentConfig[3] == maxLevel) {
            ActivityModule.Ins.doCommonOperation({
                code: this.code,
                jsonArgs: JSON.stringify({ id: 6, num: this._id, info: [] })
            });
            this.close();
        }
    }

    updateView(args?: any): void {
        super.updateView(args);
        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }
        let placeLevel = data.placeLevel;
        let maxLevel = data.maxLevel;
        let config = info.config;
        config && config[10].forEach(item => {
            if (!this._placeEff2Config[item[0]]) {
                this._placeEff2Config[item[0]] = item;
            }
        })
        let currentConfig = this._placeEff2Config[placeLevel];
        let rewards = undefined;

        this._lb_snowReward.string = i18n(`雪人Lv.${currentConfig[3]}`);
        this._id = currentConfig[0];
        rewards = currentConfig[2];
        this._gp_rewards.dataProvider = GeneralConfig.convertRewardList(rewards);
    }
}