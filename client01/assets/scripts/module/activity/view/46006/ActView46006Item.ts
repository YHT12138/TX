/*
 * @Author: lmx 
 * @Date: 2023-10-18 11:14:42 
 * @Last Modified by: lmx
 * @Last Modified time: 2023-10-19 20:45:34
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { HeroDermaLO } from "../../../../config/HeroDermaLO";
import { SkillBaseLO } from "../../../../config/SkillBaseLO";
import { BTN_COLOR, REWARD_STATUS } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { BagModule } from "../../../bag/BagModule";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { ItemDataLoader } from "../../../common/entites/loader/ItemDataLoader";
import { HeroSkillAwakeDetailView, IHeroAwakeSkillDetailPanelData } from "../../../hero/HeroSkillAwakeDetailView";
import { HeroDermaModule } from "../../../hero_derma/HeroDermaModule";
import { RechargeMgr } from "../../../recharge/RechargeMgr";
import { RechargeModule } from "../../../recharge/RechargeMoudle";
import { SummonerSkinModule } from "../../../summoner/SummonerSkinModule";
import { ActivityModule } from "../../ActivityModule";
import { ActView46006Vo } from "./ActView46006";


const { ccclass, property } = cc._decorator;

@ccclass
export class ActView46006Item extends BaseComponent implements IListItem {

    @property(GameSprite)
    public img_bg: GameSprite = undefined;
    @property(GameSprite)
    public img_bg1: GameSprite = undefined;
    @property(CommonButtonComponent)
    public btn_reward: CommonButtonComponent = undefined;
    @property(CommonButtonComponent)
    public btn_buy: CommonButtonComponent = undefined;
    @property(GameLabel)
    public lab_name: GameLabel = undefined;
    @property(GameButton)
    public img_skill: GameButton = undefined;
    @property(GameLabel)
    public lab_color: GameLabel = undefined;


    public index: number;
    private _data: ActView46006Vo;
    private _isHave: boolean

    public get data(): ActView46006Vo {
        return this._data;
    }

    public set data(data: ActView46006Vo) {
        this.setData(data);
    }

    public setData(data: ActView46006Vo): void {
        if (!data) return;
        this._data = data;

        this.img_bg.source = `activity/ui/46006/${data?.iconSource}`;
        this.lab_color.string = `${data?.color || ""}`;

        this.btn_buy.label.string = `${data?.btnLabel}`;
        this.lab_name.string = `${data?.title}`;

        let skillcode: number = HeroDermaLO.get(data?.heroCode)?.skill;
        let heroType: number = data?.heroType == 1 ? EEntityType_Common_Enum.EEntityTypeSummonerDerma : EEntityType_Common_Enum.EEntityTypeDerma;

        let reward = data.rewards[0];
        let item = EntityDataLoader.Ins.getDataLoader({ type: reward[0], code: reward[1], num: reward[2] }) as ItemDataLoader;
        this._isHave = BagModule.Ins.checkSkinHasGet(item);

        // this._isHave = SummonerSkinModule.Ins.checkSkinHasGet(data?.heroCode) || !!HeroDermaModule.Ins.getDermaInfoByCode(data?.heroCode);

        this.img_bg1.node.active = !!skillcode;
        if (!!skillcode) {
            let skillicon = this.img_skill.getComponent(GameSprite);
            skillicon.source = ResPathUtils.getShuzhiPath(SkillBaseLO.get(skillcode)?.iconName);
        }

        // this.btn_buy.color = data?.status == REWARD_STATUS.HASBUY ? BTN_COLOR.GRAY : BTN_COLOR.YELLOW;
        // this.node.color = data?.status == REWARD_STATUS.HASBUY ? new cc.Color().fromHEX("#301e1b") : new cc.Color().fromHEX("#301e1b");
        UIUtils.setGrey(this.node, data?.status == REWARD_STATUS.HASBUY || this._isHave);

        this.btn_reward["selfData"] = this._data;
    }

    public onEnable() {
        this.btn_buy.addListener(BtnEventType.OnTouchEnd, this.onBuyClick, this);
        this.img_skill.addListener(BtnEventType.OnTouchEnd, this.showSkill, this);
    }


    public onDisable() {
        this.btn_buy.removeListener(BtnEventType.OnTouchEnd, this.onBuyClick, this);
        this.img_skill.removeListener(BtnEventType.OnTouchEnd, this.showSkill, this)
    }


    public onBuyClick() {
        let selfData = this._data;
        if (!selfData) return;
        if (this._isHave) {
            PopMgr.Ins.show(i18n`已获得`);
            return;
        }
        let status = selfData.status
        switch (status) {
            case REWARD_STATUS.CANBUY:
                let goodInfo = RechargeModule.Ins.getGoodInfo(selfData.id)
                if (!goodInfo) {
                    PopMgr.Ins.show(i18n("找不到商品信息"))
                    return
                }
                let info = ActivityModule.Ins.getInfo(selfData.activityCode)
                let titleName = info.productName
                let ext = {
                    activityType: selfData.activityCode,
                    code: selfData.ext,
                    productName: titleName,
                    reward: selfData.rewards
                }
                RechargeMgr.Ins.purchase(goodInfo, 2, selfData.ext, JSON.stringify(ext), ext)
                break
            case REWARD_STATUS.HASBUY:
                PopMgr.Ins.show(i18n`已购买`)
                break
            case REWARD_STATUS.AVAILABLE:
                ActivityModule.Ins.getCommonReward({
                    code: selfData.activityCode,
                    jsonArgs: JSON.stringify({ code: selfData.ext })
                });
                break
        }
    }


    private showSkill(): void {
        let skillcode: number = HeroDermaLO.get(this.data?.heroCode)?.skill;
        if (!skillcode) return;
        let code = SkillBaseLO.get(skillcode)?.id

        let worldPos = this.img_skill?.node?.parent?.convertToWorldSpaceAR(this.img_skill?.node?.position);
        let param: IHeroAwakeSkillDetailPanelData = {
            code: code,
            decorateDescFunc: null,
            posInfo: new cc.Vec4(worldPos?.x, worldPos?.y / 1.5, this.img_skill?.node?.width, this.img_skill?.node?.height),

        };
        UIMgr.Ins.open(HeroSkillAwakeDetailView, UILayerType.Tooltip, param);
    }

}

