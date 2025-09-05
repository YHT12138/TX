import { BaseComponent } from '../../../extension/components/BaseComponent';
import { IListItem } from '../../../component/ui/list/ListView';
import { LanguageUtils } from '../../../core/utils/LanguageUtils';
import { MsgUtils } from '../../../core/utils/MsgUtils';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { SDKMgr } from '../../../core/utils/SDKMgr';
import { BtnEventType } from '../../../extension/components/GameBtn/BtnEventType';
import { GameButton } from '../../../extension/game/GameButton';
import { GameSprite } from '../../../extension/game/GameSprite';
import { EEntityType_Common_Enum, RechargeType_Common_Enum } from '../../../proxy/proto/CommonProto';
import { EntityDataLoader } from '../../common/entites/EntityDataLoader';
import { IEntityDataLoader } from '../../common/entites/loader/IEntityDataLoader';
import { RechargeMgr } from '../RechargeMgr';
import { RechargeModule } from '../RechargeMoudle';
import { LanguageType } from '../../../extension/language/LanguageType';
import { SettingModule } from '../../setting/SettingModule';
import { GameLabel } from '../../../extension/game/GameLabel';
const { ccclass, property } = cc._decorator;


@ccclass('RechargeItemColor')
export class RechargeItemColor {
    @property(cc.Color)
    color: cc.Color = new cc.Color();

    @property(cc.Color)
    outline: cc.Color = new cc.Color();
}

const RechargeConfig = {
    0: {
        bg_path: "recharge/ui/cz_img_pzk01",
        icon: "recharge/ui/cz_img_dq1",
        icon2: "recharge/ui/cz_img_jq1",
    },
    1: {
        bg_path: "recharge/ui/cz_img_pzk01",
        icon: "recharge/ui/cz_img_dq1",
        icon2: "recharge/ui/cz_img_jq1",
    },
    2: {
        bg_path: "recharge/ui/cz_img_pzk02",
        icon: "recharge/ui/cz_img_dq2",
        icon2: "recharge/ui/cz_img_jq2",
    },
    3: {
        bg_path: "recharge/ui/cz_img_pzk03",
        icon: "recharge/ui/cz_img_dq3",
        icon2: "recharge/ui/cz_img_jq3",
    },
    4: {
        bg_path: "recharge/ui/cz_img_pzk04",
        icon: "recharge/ui/cz_img_dq4",
        icon2: "recharge/ui/cz_img_jq4",
    },
    5: {
        bg_path: "recharge/ui/cz_img_pzk05",
        icon: "recharge/ui/cz_img_dq5",
        icon2: "recharge/ui/cz_img_jq5",
    },
    6: {
        bg_path: "recharge/ui/cz_img_pzk06",
        icon: "recharge/ui/cz_img_dq7",
        icon2: "recharge/ui/cz_img_jq5",
    }
}

export interface IRechargeItemData {

}

@ccclass("")
export class RechargeItem extends BaseComponent implements IListItem {

    @property(GameSprite)
    img_bg: GameSprite = undefined;

    @property(GameSprite)
    img_icon: GameSprite = undefined;

    @property(cc.Node)
    gp_double: cc.Node = undefined;

    @property(cc.Node)
    gp_vipexp: cc.Node = undefined;

    @property(cc.Label)
    blb_expnum: cc.Label = undefined;

    @property(GameLabel)
    blb_extnum: GameLabel = undefined;

    @property(GameSprite)
    img_canGet: GameSprite = undefined;

    @property(cc.Label)
    lb_canGet: cc.Label = undefined;

    @property(cc.Label)
    blb_obtain: cc.Label = undefined;

    @property(cc.Node)
    gp_price: cc.Node = undefined;

    @property(cc.Label)
    blb_price: cc.Label = undefined;

    @property(GameSprite)
    img_price_icon: GameSprite = undefined;

    @property(RechargeItemColor)
    colorConfig: RechargeItemColor[] = [];

    public index: number = 0;

    private _isStart: boolean = false;
    private _data: any;

    onLoad() {
        this._isStart = false;
    }

    start() {
        // [3]
        this._isStart = true;
        if (SDKMgr.Ins.globalIAPIcon && SDKMgr.Ins.globalIAPIcon != "") {
            this.img_price_icon.source = SDKMgr.Ins.globalIAPIcon
        }
        this.dataChanged();
    }

    private purchase() {

        if (this._data && this._data.info.module_id == 1012) {
            if (!RechargeModule.Ins.isRechargeVouchersOpen(true)) {
                MsgUtils.Ins.addMidMsg(i18n('活动尚未开启，不可购买彩玉礼包'))
                return false
            }
        }

        if (this.data.fixedConfig) {
            RechargeMgr.Ins.purchase(this.data.info, 2, this.data.fixedConfig.code, JSON.stringify({ uuid: this.data.fixedConfig.code, activityType: this.data.fixedConfig.activityType }), { activityType: this.data.fixedConfig.activityType })
        }
        else {
            //传0 就不会和活动重了
            RechargeMgr.Ins.purchase(this.data.info, RechargeType_Common_Enum.Zero)
        }
    }

    public dataChanged() {

        if (this._data && this._isStart) {
            let lang = SettingModule.Ins.language;
            this.blb_price.string = LanguageUtils.getInstance().getPriceTextByLan((this.data.info.price_sdk || this.data.info.price) * SDKMgr.Ins.globalIAPRate);
            if (this.data.info.price_name) {
                if (lang != LanguageType.Chinese && lang != LanguageType.Default) {
                    this.blb_price.string = LanguageUtils.getInstance().getPriceTextByLan(this.data.info.price * SDKMgr.Ins.globalIAPRate);
                } else {
                    this.blb_price.string = this.data.info.price_name
                }
            }

            this.index = Math.max(0, 6 - this._data.index);
            let index = this.index > 6 ? 6 : this.index;
            let config = RechargeConfig[index]

            this.img_bg.source = config.bg_path

            // 是否双倍
            if (this.data.info.buy_num <= 0) {
                if (this._data.info.module_id == 1010) {
                    this.gp_double.active = true
                    this.blb_extnum.string = `${this.data.info.diamond}`
                } else {
                    this.gp_double.active = false
                    this.blb_extnum.string = `${this.data.info.give}`
                }
            } else {
                if(this._data.info.module_id == 1010){
                    this.gp_double.active = false
                }else{
                    this.gp_double.active = true
                    this.blb_extnum.string = `${this.data.info.give}`
                }
            }

            if (this._data.info.module_id == 1010) {
                this.img_icon.source = config.icon;
            } else {
                this.img_icon.source = config.icon2;
            }


            if (this.data.fixedConfig) {
                // chl 特殊计费点，通过活动获取细节
                this.gp_double.active = false
                this.img_icon.source = this.data.fixedConfig.icon
                let c = EntityDataLoader.Ins.getDataLoaderByTypeCode(this.data.fixedConfig.rewards[0][0], this.data.fixedConfig.rewards[0][1])
                if (c)
                    this.img_canGet.source = c.icon
                this.blb_obtain.string = this.data.fixedConfig.rewards[0][2]
            } else {
                // 可获得
                this.blb_obtain.string = (this.data.info.diamond).toString()
                let rewards = JSON.parse(this.data.info.rewards || "");
                let c: IEntityDataLoader;
                if (rewards && rewards.length > 0) {
                    c = EntityDataLoader.Ins.getDataLoaderByTypeCode(rewards[0][0], rewards[0][1]);
                } else {
                    c = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeMoney, 1);
                }
                this.img_canGet.source = c.icon;
            }

            // //VIP经验
            // this.blb_expnum.string = `${this.data.info.diamond * 10}`

        }
    }

    public set data(data: any) {
        this._data = data;
        this.dataChanged();
    }

    public get data() {
        return this._data;
    }

    onEnable() {
        this.node.getComponent(GameButton).addListener(BtnEventType.OnTouchTap, this.purchase, this);
    }

    onDisable() {
        this.node.getComponent(GameButton).removeListener(BtnEventType.OnTouchTap, this.purchase, this);
    }
}