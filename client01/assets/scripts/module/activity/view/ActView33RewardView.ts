

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { LanguageUtils } from "../../../core/utils/LanguageUtils";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine, MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ColorUtils } from "../../../extension/utils/ColorUtils";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { RechargeMgr } from "../../recharge/RechargeMgr";
import { RechargeModule } from "../../recharge/RechargeMoudle";
import { TrialBossMainView } from "../../trial_boss/TrialBossMainView";
import { TrialBossMainViewVo } from "../../trial_boss/vos/TrialBossMainViewVo";
import { ActivityModule } from "../ActivityModule";
import { ActivityBasePanel } from "../base/ActivityBasePanel";


@RefClass
export class ActView33RewardView extends ActivityBasePanel {

    private _gp_now: cc.Node;
    private _gp_all: cc.Node;
    private _gp_big: cc.Node;

    private _gp_nowRewards: ScrollerListComponent<IEntityData>;
    private _gp_allRewards: ScrollerListComponent<IEntityData>;
    private _gp_bigRewards: ScrollerListComponent<IEntityData>;
    
    private _lb_title:  GameLabel;
    private _lb_show:   GameLabel;
    private _lb_dengji: GameLabel;
    private _lb_up:     GameLabel;
    private _lb_time_t: GameLabel;
    private _lb_time:   GameLabel;

    private _img_bg: GameSprite;
    private _img_di_1: GameSprite;
    private _img_di_2: GameSprite;

    private _btn_buy: CommonButtonComponent;
    private _heroDynamicModel: GameSpine;

    private _closeBtn: GameButton;

    public constructor() {
        super()
        this.skinName = `activity/prefabs/views/ActView33RewardView`
    }

    protected init(root: cc.Node, needFullScreen?: boolean): void {
        super.init(root)

        this._gp_now = this.ResBase.getNode("gp_now");
        this._gp_all = this.ResBase.getNode("gp_all");
        this._gp_big = this.ResBase.getNode("gp_big");

        this._gp_nowRewards = this.ResBase.getComponent("gp_nowRewards", ScrollerListComponent);
        this._gp_allRewards = this.ResBase.getComponent("gp_allRewards", ScrollerListComponent);
        this._gp_bigRewards = this.ResBase.getComponent("gp_bigRewards", ScrollerListComponent);

        this._gp_nowRewards.setItemComponent(BaseItem);
        this._gp_allRewards.setItemComponent(BaseItem);
        this._gp_bigRewards.setItemComponent(BaseItem);

        this._lb_title  = this.ResBase.getComponent("lb_title",  GameLabel);
        this._lb_show   = this.ResBase.getComponent("lb_show",   GameLabel);
        this._lb_dengji = this.ResBase.getComponent("lb_dengji", GameLabel);
        this._lb_up     = this.ResBase.getComponent("lb_up",     GameLabel);
        this._lb_time_t = this.ResBase.getComponent("lb_time_t", GameLabel);
        this._lb_time   = this.ResBase.getComponent("lb_time",   GameLabel);

        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        this._img_di_1 = this.ResBase.getComponent("img_di_1", GameSprite);
        this._img_di_2 = this.ResBase.getComponent("img_di_2", GameSprite);
        
        this._btn_buy = this.ResBase.getComponent("btn_buy", CommonButtonComponent);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", GameSpine);
        this._heroDynamicModel.node.scale = 0.62

        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    private _setModel(code) {
        let avaCg = AvatarLO.get(code)
        if(avaCg.isMulTex == 1) this._heroDynamicModel.qualityLevel = MODEL_QUALITY.HIGH;
        else this._heroDynamicModel.qualityLevel = MODEL_QUALITY.NORMAL;
        let modelSource = avaCg.model
        this._heroDynamicModel.play(ROLE_ACTION.DJ, true);
        this._heroDynamicModel.source = ResPathUtils.getModelPath(`${modelSource}/${modelSource}`);
    }

    public updateView(params?: any): void {
        super.updateView(params)

        let info = this.info
        let data = this.data
        if (!info || !data) return
        if (Object.keys(data).length == 0) {
            return
        }

        // 标题
        this.decorateTitle(this._lb_title);

        // 新战令添加顶部动态模型
        switch (this.code) {
            case EActivityType_Activity_Enum.ModuleWarOrder: {
                this._setModel(100003);
                
                this._img_bg.source = `activity/ui/33/zlhj_img_csgdi`
                this._img_di_1.source = this._img_di_2.source = `activity/ui/33/auto/zlhj_img_htlan`

                this._lb_dengji.string = i18n("赠礼等级")

                this._lb_show.node.getComponent(cc.LabelOutline).color
                    = this._lb_dengji.node.getComponent(cc.LabelOutline).color
                    = this._lb_up.node.getComponent(cc.LabelOutline).color
                    = ColorUtils.hexToCCColor(0x243b48);

                this._lb_time_t.node.getComponent(cc.LabelOutline).color
                    = this._lb_time.node.getComponent(cc.LabelOutline).color
                    = ColorUtils.hexToCCColor(0x243b48);

                break;
            }
            case EActivityType_Activity_Enum.TrialBossOrder: {
                this._setModel(403);

                this._img_bg.source = `activity/ui/123/llzl_img_zldk`
                this._img_di_1.source = this._img_di_2.source = `activity/ui/123/llzl_img_hengtiao`

                this._lb_dengji.string = i18n("密令等级")

                this._lb_show.node.getComponent(cc.LabelOutline).color
                        = this._lb_dengji.node.getComponent(cc.LabelOutline).color
                        = this._lb_up.node.getComponent(cc.LabelOutline).color
                        = ColorUtils.hexToCCColor(0x831d16);

                this._lb_time_t.node.getComponent(cc.LabelOutline).color
                        = this._lb_time.node.getComponent(cc.LabelOutline).color
                        = ColorUtils.hexToCCColor(0x531c18);

                break;
            }
            case EActivityType_Activity_Enum.DailyFortressWarOrder: {
                this._setModel(403);

                this._img_bg.source = `activity/ui/123/llzl_img_zldk`
                this._img_di_1.source = this._img_di_2.source = `activity/ui/123/llzl_img_hengtiao`

                this._lb_dengji.string = i18n("密令等级")

                this._lb_show.node.getComponent(cc.LabelOutline).color
                        = this._lb_dengji.node.getComponent(cc.LabelOutline).color
                        = this._lb_up.node.getComponent(cc.LabelOutline).color
                        = ColorUtils.hexToCCColor(0x831d16);

                this._lb_time_t.node.getComponent(cc.LabelOutline).color
                        = this._lb_time.node.getComponent(cc.LabelOutline).color
                        = ColorUtils.hexToCCColor(0x531c18);

                break;
            }
        }
        
        this._lb_show.string = i18n`解锁${this._lb_title.string}全部内容`;


        let orderCode = data.orderCode || 1
        let allConfig = info.config
        let curConfig = allConfig.find((e) => {
            return e[0]== orderCode;
        });

        let rewardsCanGet = []  // 立刻获得
        let rewardsAllGet = []  // 累计获得

        let rewardConfigs = curConfig[4]
        this._lb_up.string = i18n`直升${curConfig[6]}级`
        let nowLevel = data.level

        let targeted: {
            level: number,
            isFreeTarget: boolean,
            isBuyTarget: boolean,
        }[] = data.targeted || []

        for (let i = 0; i < rewardConfigs.length; i++) {
            let config = rewardConfigs[i];
            let needLevel   = config[0];
            let freeRewards = config[1];
            let buyRewards  = config[2];

            if (needLevel <= nowLevel + curConfig[6]) {
                rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, buyRewards)

                // 普通奖励
                if (nowLevel < needLevel) {
                    rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, freeRewards)
                }
                else {
                    // 如果有普通奖励没领取，也加上
                    let target = targeted.find((e) => {
                        return e.level == needLevel;
                    })
                    if (target == undefined) {
                        rewardsCanGet = GeneralConfig.rewardsAdd(rewardsCanGet, freeRewards)
                    }
                }
            }

            rewardsAllGet = GeneralConfig.rewardsAdd(rewardsAllGet, buyRewards)
        }

        // 满级了
        if (rewardsCanGet.length == 0) {
            this._gp_now.active = false
            this._gp_all.active = true
            this._gp_big.active = true
            this._gp_all.y = -205.523

            this._gp_bigRewards.dataProvider = GeneralConfig.convertRewardList(rewardsAllGet)

            this._lb_dengji.node.active = false
            this._lb_up.node.active = false
        }
        else {
            this._gp_allRewards.dataProvider = GeneralConfig.convertRewardList(rewardsAllGet)
            this._gp_nowRewards.dataProvider = GeneralConfig.convertRewardList(rewardsCanGet)
            this._gp_all.active = true
            this._gp_now.active = true
            this._gp_big.active = false
            this._gp_all.y = -365.241
            this._gp_now.y = -205.523
        }


        let goodId = data.rechargeLevel
        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            if (params?.tip) {
                this._btn_buy.string = i18n('前往')
            }
            else {
                this._btn_buy.string = LanguageUtils.getInstance().getPriceTextByLan(goodInfo.price)
            }
        }
        else {
            this._btn_buy.string = i18n`商品Id错误`
        }


        this.decorateTimer(this._lb_time)
    }

    private buy() {

        if (this._btn_buy.string == i18n('前往')) {
            this.close()

            // 新战令在这添加
            switch (this.code) {
                case EActivityType_Activity_Enum.ModuleWarOrder : {
                    JumpMgr.Ins.jumpTo(MODULE_Common_Enum.ServerArena)
                    break;
                }
                case EActivityType_Activity_Enum.DailyFortressWarOrder : {
                    JumpMgr.Ins.jumpTo(MODULE_Common_Enum.DailyFortress)
                    break;
                }
                case EActivityType_Activity_Enum.TrialBossOrder : {
                    UIMgr.Ins.closeByLayerType(UILayerType.View);
                    let vo: TrialBossMainViewVo = new TrialBossMainViewVo();
                    vo.module = MODULE_Common_Enum.TrialBoss;
                    UIMgr.Ins.open(TrialBossMainView, UILayerType.FullScreen, vo);
                    break;
                }
            }

            TimeMgr.Ins.callFew(() => {
                ActivityModule.Ins.openViewByCode(this.code);
            });
            return;
        }

        let info = this.info
        let orderCode = this.data.orderCode || 1
        let allConfig = info.config

        let goodId = this.data.rechargeLevel

        let goodInfo = RechargeModule.Ins.getGoodInfo(goodId)
        if (goodInfo) {
            let ext = {
                activityType: this.code,
                code: orderCode,
                productName: this.info.productName,
            }
            RechargeMgr.Ins.purchase(goodInfo, 2, orderCode + "", JSON.stringify(ext), ext)
            this.close()
        }
        else PopMgr.Ins.show(i18n`找不到商品信息`);
    }

    private _onClickCloseBtn() {
        this.close();
    }

    addEvents(): void {
        super.addEvents()
        this._btn_buy.addListener(BtnEventType.OnTouchTap, this.buy, this)
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
    }

    removeEvents(): void {
        super.removeEvents()
        this._btn_buy.removeListener(BtnEventType.OnTouchTap, this.buy, this)
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
    }
}