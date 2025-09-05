/*
 * @Author: yg
 * @Date: 2023/03/28
 * @Description: 英雄重置活动
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { BaseItemType } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../../core/utils/UIUtils";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { SClientRewardPreview_GameDef_S2C } from "../../../../proxy/proto/GameDefProto";
import { HeroRollbackPreviewR_Hero_S2C, HeroRollbackR_Hero_S2C, HeroRollbackType_Hero_Enum } from "../../../../proxy/proto/HeroProto";
import { HeroProxy } from "../../../../proxy/proxy/HeroProxy";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { EntityDataParser } from "../../../common/entites/EntityDataParser";
import { HeroDataLoader } from "../../../common/entites/loader/HeroDataLoader";
import { CommonTipsDialog, ICommonTipsDialogData } from "../../../common/view/CommonTipsDialog";
import { HeroDynamicModel } from "../../../hero/HeroDynamicModel";
import { HeroModule } from "../../../hero/HeroModule";
import { HeroStarComponent } from "../../../hero/HeroStarComponent";
import { EHeroEventType } from "../../../hero/types/EHeroEventType";
import { HeroUtils } from "../../../hero/utils/HeroUtils";
import { ActivityModule } from "../../ActivityModule";
import { ActivityBaseView } from "../../base/ActivityBaseView";
import { Act361ConfigType, Act361DataType } from "../../types/ActivityClientEnum";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { ActView361RewardItem, IActView361RewardItemData } from "./components/ActView361RewardItem";
import { ActView361ChooseHeroPanel, IActView361ChooseHeroPanelData } from "./views/ActView361ChooseHeroPanel";


@RefClass
export class ActView361 extends ActivityBaseView {
    private _helpBtn: CommonButtonComponent;
    private _addHeroTips: cc.RichText;
    private _leftHeroSpine: HeroDynamicModel;
    private _addImg: GameSprite;
    private _leftStarGp: cc.Node;
    private _leftStar: HeroStarComponent;
    private _rightHeroSpine: HeroDynamicModel;
    private _rightStarGp: cc.Node;
    private _rightStar: HeroStarComponent;
    private _rewardList: ListView;
    private _resetBtn: CommonButtonComponent;
    private _timesTxt: GameLabel;
    private _touchChangeNode: cc.Node;
    private _boomEffect: GameSpine;

    private _curHeroUuid: string = '';
    private _s2c: HeroRollbackR_Hero_S2C;

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/361/ActView361";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._addHeroTips = this.ResBase.getComponent("addHeroTips", cc.RichText);
        this._leftHeroSpine = this.ResBase.getComponent("leftHeroSpine", HeroDynamicModel);
        this._addImg = this.ResBase.getComponent("addImg", GameSprite);
        this._leftStarGp = this.ResBase.getNode("leftStarGp");
        this._leftStar = this.ResBase.getComponent("leftStar", HeroStarComponent);
        this._rightHeroSpine = this.ResBase.getComponent("rightHeroSpine", HeroDynamicModel);
        this._rightStarGp = this.ResBase.getNode("rightStarGp");
        this._rightStar = this.ResBase.getComponent("rightStar", HeroStarComponent);
        this._rewardList = this.ResBase.getComponent("rewardList", ListView);
        this._rewardList.setItemComponent(ActView361RewardItem);
        this._resetBtn = this.ResBase.getComponent("resetBtn", CommonButtonComponent);
        this._timesTxt = this.ResBase.getComponent("timesTxt", GameLabel);
        this._touchChangeNode = this.ResBase.getNode("touchChangeNode");
        this._boomEffect = this.ResBase.getComponent("boomEffect", GameSpine);
    }

    protected addEvents(): void {
        super.addEvents();
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._resetBtn.addListener(BtnEventType.OnTouchTap, this._onResetBtnClick, this);
        this._touchChangeNode.on(cc.Node.EventType.TOUCH_END, this._onAddImgClick, this);

        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroRollbackRResponse, this._onHeroRollbackRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onHelpBtnClick, this);
        this._resetBtn.removeListener(BtnEventType.OnTouchTap, this._onResetBtnClick, this);
        this._touchChangeNode.off(cc.Node.EventType.TOUCH_END, this._onAddImgClick, this);

        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        HeroModule.Ins.removeListener(EHeroEventType.HeroRollbackRResponse, this._onHeroRollbackRResponse, this);

        this._clear();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._updateHero();
        this._updateReward();
        this._updateTimes();
    }

    private _updateHero(): void {
        if (this._curHeroUuid) {
            this._addImg.node.active = false;
            this._addHeroTips.node.active = false;
            this._leftHeroSpine.node.active = true;
            this._leftStarGp.active = true;
            this._rightHeroSpine.node.active = true;
            this._rightStarGp.active = true;

            let hero = HeroModule.Ins.getHero(this._curHeroUuid);
            let leftHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid }) as HeroDataLoader;
            this._leftHeroSpine.model = leftHeroLoader.model;
            let leftHeroRenderData = leftHeroLoader.getItemRenderData(BaseItemType.Plus);
            this._leftStar.data = leftHeroRenderData.starInfo;

            let rightHeroCode = HeroUtils.getHeroCodeByStar(leftHeroLoader.config.subType, 0);
            let rightHeroLoader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: rightHeroCode }) as HeroDataLoader;
            if (hero.dermaCode) rightHeroLoader.showAvatar = hero.dermaCode;
            this._rightHeroSpine.model = rightHeroLoader.model;
            let rightHeroRenderData = rightHeroLoader.getItemRenderData(BaseItemType.Plus);
            this._rightStar.data = rightHeroRenderData.starInfo;
            if (rightHeroRenderData.starInfo.starLevel <= 0) this._rightStarGp.active = false;
        } else {
            this._addImg.node.active = true;
            this._addHeroTips.node.active = true;
            this._leftHeroSpine.node.active = false;
            this._leftStarGp.active = false;
            this._rightHeroSpine.node.active = false;
            this._rightStarGp.active = false;

            cc.Tween.stopAllByTarget(this._addImg.node);
            UIUtils.blink(this._addImg.node, 1).start();
        }
    }

    private _updateReward(rewardPreview?: SClientRewardPreview_GameDef_S2C): void {
        let listData: IActView361RewardItemData[] = [];
        if (rewardPreview) {
            rewardPreview.rewards.forEach((reward) => {
                listData.push({ reward: { type: reward.type, code: reward.code, num: reward.num } });
            })
        } else {
            for (let i = 0; i < 3;  ++i) {
                listData.push({});
            }
        }
        this._rewardList.dataProvider = listData;
    }

    private _updateTimes(): void {
        let data: Act361DataType = this.data;
        let config: Act361ConfigType = this.info?.config ?? [0];
        let maxTimes = config[0];
        let times = data?.num ?? 0;
        this._timesTxt.string = `次数：${Math.max(0, times)}/${maxTimes}`;
    }

    private _onHelpBtnClick(): void {
		let vo: CommonRulerHelperViewVo = {
			moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
			worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.Vec2.ZERO),
		};
		UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
	}

    private _onResetBtnClick(): void {
        if (!this._curHeroUuid) {
            PopMgr.Ins.show('请先选择要重置的队士');
            return;
        }
        let data: Act361DataType = this.data;
        let config: Act361ConfigType = this.info?.config ?? [0];
        let maxTimes = config[0];
        let times = data?.num ?? 0;
        if (times >= maxTimes) {
            PopMgr.Ins.show('次数不足');
            return;
        }

        let hero = HeroModule.Ins.getHero(this._curHeroUuid);
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: hero.code, uuid: hero.uuid });
        let param: ICommonTipsDialogData = {
            commonTips: i18n`确定重置${loader.name}？`,
            clickCB: (ret: { type: number }) => {
                if (ret && ret.type) {
                    HeroProxy.Ins.HeroRollbackRequest({ uuid: this._curHeroUuid, type: HeroRollbackType_Hero_Enum.Star, code: this.code }, []);
                }
            },
        }
        UIMgr.Ins.open(CommonTipsDialog, UILayerType.View, param);
    }

    private _onAddImgClick(): void {
        let data: Act361DataType = this.data;
        let config: Act361ConfigType = this.info?.config ?? [0];
        let maxTimes = config[0];
        let times = data?.num ?? 0;
        if (times >= maxTimes) {
            PopMgr.Ins.show('次数不足');
            return;
        }

        let param: IActView361ChooseHeroPanelData = {
            curHeroUuid: this._curHeroUuid,
            confirmCB: (uuid) => {
                if (uuid == this._curHeroUuid) return;

                this._curHeroUuid = uuid;
                this._updateHero();
                if (this._curHeroUuid) {
                    HeroProxy.Ins.HeroRollbackPreviewRequest({ uuid: this._curHeroUuid, type: HeroRollbackType_Hero_Enum.Star, code: this.code }, [(s2c: HeroRollbackPreviewR_Hero_S2C) => {
                        this._updateReward(s2c?.rewardPreview);
                    }]);
                }
            }
        }
        UIMgr.Ins.open(ActView361ChooseHeroPanel, UILayerType.View, param);
    }

    private _onHeroRollbackRResponse(target: HeroModule, args: any[]): void {
        let s2c: HeroRollbackR_Hero_S2C = args[0];
        if (s2c) {
            this._s2c = s2c;
            this._boomEffect.source = `activity/ui/361/spine/ui_chongzhichenggong`;
            this._boomEffect.play('ui_chongzhichenggong', false, true);
            this._boomEffect.setCompleteListener(() => {
                this._boomEffect.setCompleteListener(null);
                this._checkHandleReward();
                
                this._curHeroUuid = '';
                this._updateHero();
                this._updateReward();
            });
        }
    }

    private _checkHandleReward(): void {
        if (this._s2c) {
            EntityDataParser.Ins.handleClientRewardAndCost(this._s2c.clientReward, this._s2c.clientCost);
            this._s2c = null;
        }
    }

    private _clear(): void {
        this._curHeroUuid = '';
        this._boomEffect.setCompleteListener(null);
        this._checkHandleReward();
    }
}