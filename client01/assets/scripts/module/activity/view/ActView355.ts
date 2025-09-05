import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListEvent } from "../../../component/ui/list/event/ListEvent";
import { ListView } from "../../../component/ui/list/ListView";
import { commonProgressBar } from "../../../component/ui/progressBar/commonProgressBar";
import { AvatarLO } from "../../../config/AvatarLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { RoleSpine, ROLE_ACTION } from "../../../extension/game/RoleSpine";
import { EaseType } from "../../../extension/view/types/EaseType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EaseUtils } from "../../../extension/view/utils/EaseUtils";
import { DoCommonOperation_Activity_C2S } from "../../../proxy/proto/ActivityProto";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { ActivityModule } from "../ActivityModule";
import { ActivityBaseView } from "../base/ActivityBaseView";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";
import { IGoddessItemData } from "./ActView355HeroItem";


type ViewConfig = {
    bigBgSource: string,
    giveBtnSource: string,
    roleModuleY: number,

    bigBgSpineSource: string,
    bigBgSpineAniName: string,

    giveSpineSource: string,
    giveSpineAniName: string

    isShowGiveBtnLb: boolean

    /**顶部图片路径，为空时候显示文字 */
    topPicSource?: string

}


const ViewConfigObj: { [code: number]: ViewConfig } = {
    [1355]: {
        bigBgSource: 'activity/ui/355/520_img_bg2',
        giveBtnSource: 'activity/ui/355/ui/520_img_xin',
        roleModuleY: -290,

        bigBgSpineSource: 'activity/ui/355/spine/ui_nvshen_huaban',
        bigBgSpineAniName: 'ui_nvshen_huaban',

        giveSpineSource: 'activity/ui/355/spine/ui_nvshen_shengxing_1',
        giveSpineAniName: 'ui_nvshen_shengxing_1',
        isShowGiveBtnLb: true,
        topPicSource: 'activity/ui/355/ui/520_img_wzi'
    },
    [2355]: {
        bigBgSource: 'activity/ui/355/stpd_bg_ghmy',
        giveBtnSource: 'activity/ui/355/ui/stpd_btn_anniu',
        roleModuleY: -210,

        bigBgSpineSource: 'activity/ui/355/spine/ui_yg',
        bigBgSpineAniName: 'ui_yg',

        giveSpineSource: 'activity/ui/355/spine/ui_xx',
        giveSpineAniName: 'ui_xx',
        isShowGiveBtnLb: false,
        topPicSource: 'activity/ui/355/ui/stpd_img_biaoti'
    },
    [3355]: {
        bigBgSource: 'activity/ui/355/sdhd_bg_dnzl',
        giveBtnSource: 'activity/ui/355/ui/520_img_xin',
        roleModuleY: -210,

        bigBgSpineSource: 'activity/ui/355/spine/ui_sdj_xj/ui_sdj_xj',
        bigBgSpineAniName: 'ui_sdj_xj',

        giveSpineSource: 'activity/ui/355/spine/ui_nvshen_shengxing_1',
        giveSpineAniName: 'ui_nvshen_shengxing_1',
        isShowGiveBtnLb: true,
        topPicSource: 'activity/ui/355/ui/sdhd_img_dnzl'
    },
    [355]: {
        bigBgSource: 'activity/ui/355/nsj_bg_yaotiaoyiren',
        giveBtnSource: 'resources/ui/common/btn/common_btn_huangse',
        roleModuleY: -290,

        bigBgSpineSource: 'activity/ui/355/spine/ui_nvshen_huaban',
        bigBgSpineAniName: 'ui_nvshen_huaban',

        giveSpineSource: 'activity/ui/355/spine/ui_nvshen_shengxing_1',
        giveSpineAniName: 'ui_nvshen_shengxing_1',
        isShowGiveBtnLb: true,

    }

}


@RefClass
export class ActView355 extends ActivityBaseView {
    /** 角色形象 */
    private _role_model: RoleSpine;
    private _lb_desc: GameLabel;
    private _lb_name: GameLabel;
    private _lb_level: GameLabel;
    /** 角色选择滚动条 */
    private _scl_hero_choice: ListView;
    /** 进度条 */
    private _round_pro_bar: commonProgressBar;
    private _lb_pro: GameLabel;
    /** 达标奖励 */
    private _reward_item: BaseItem;
    /** 礼物选择滚动条 */
    private _scl_gift_choice: ListView;
    /** 亲密度数值展示 */
    private _intimacy: GameSprite;
    private _lb_intimacy: GameLabel;
    /** 赠送按钮 */
    private _btn_give: GameButton;
    /** 帮助按钮 */
    private _btn_help: CommonButtonComponent;
    /** 赠送飞特效 */
    // private _fly_eff02: GameSpine;
    private _role_spine: GameSpine;
    /** 奖励列表 */
    private _reward_list: ListView;

    private _BG: GameSprite;
    private _show1355: cc.Node;
    private _show_spine: GameSpine;

    private _bg_spine: GameSpine;
    private _showTipsNode: GameLabel;

    private _roleSpineAniname: string = ''


    private _tisTween: cc.Tween = undefined
    // proxy
    public curHeroItemIndex: number;
    public curGiftItemIndex: number;
    private curInitmacy: number = 0;
    private targetInitmacy: number = 0;
    private maxIntimacy: number = 0;
    private allFinishReceiveFlag: boolean = false;
    private heroArray: IGoddessItemData[] = [];
    private giftArray = [];
    private rewardArray = [];
    private redPointEff2Map = { 0: false, 1: false, 2: false };
    private preNum = 0
    private preCode = 0

    constructor() {
        super();
        this.skinName = "activity/prefabs/views/ActView355";

        this.curHeroItemIndex = -1;
        this.curGiftItemIndex = -1;
        this.redPointEff2Map = { 0: false, 1: false, 2: false };
    }

    init(root: cc.Node): void {
        super.init(root);

        this.curHeroItemIndex = -1;
        this.curGiftItemIndex = -1;

        this._role_model = this.ResBase.getComponent("role_model", RoleSpine);
        this._lb_desc = this.ResBase.getComponent("lb_desc", GameLabel);
        this._lb_name = this.ResBase.getComponent("lb_name", GameLabel);
        this._lb_level = this.ResBase.getComponent("lb_level", GameLabel);
        this._scl_hero_choice = this.ResBase.getComponent("scl_hero_choice", ListView);
        this._round_pro_bar = this.ResBase.getComponent("round_pro_bar", commonProgressBar);
        this._lb_pro = this.ResBase.getComponent("lb_pro", GameLabel);
        this._reward_item = this.ResBase.getComponent("reward_item", BaseItem);
        this._scl_gift_choice = this.ResBase.getComponent("scl_gift_choice", ListView);
        this._intimacy = this.ResBase.getComponent("intimacy", GameSprite);
        this._lb_intimacy = this.ResBase.getComponent("lb_intimacy", GameLabel);
        this._btn_give = this.ResBase.getComponent("btn_give", GameButton);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        // this._fly_eff02 = this.ResBase.getComponent("fly_eff02", GameSpine);
        this._role_spine = this.ResBase.getComponent("role_spine", GameSpine);
        this._reward_list = this.ResBase.getComponent("reward_list", ListView);

        this._reward_item.touchEnable = false;
        // this._fly_eff02.node.active = false;
        this._role_spine.node.active = false;
        this.redPointEff2Map = { 0: false, 1: false, 2: false };
        this._BG = this.ResBase.getComponent("BG", GameSprite);
        this._show1355 = this.ResBase.getNode("show1355");
        this._show_spine = this.ResBase.getComponent("show_spine", GameSpine);
        this._bg_spine = this.ResBase.getComponent("bg_spine", GameSpine);
        this._showTipsNode = this.ResBase.getComponent("showTipsNode", GameLabel);


    }

    public updateView(params?: any): void {
        super.updateView(params);
        this._show_spine.node.active = false
        let info = this.info;
        let data = this.data;

        if (!info || !data) {
            console.error("没有活动数据,code:", this.code);
            return;
        }
        this._showTipsNode.node.active = false
        this._stopTipsTween()
        let useConfig = ViewConfigObj[this.code] ?? ViewConfigObj[355];
        this._BG.source = useConfig.bigBgSource;
        this._btn_give.node.children[0].active = useConfig.isShowGiveBtnLb
        this._role_model.node.y = useConfig.roleModuleY
        this._btn_give.getComponent(GameSprite).source = useConfig.giveBtnSource;
        this._role_spine.source = useConfig.giveSpineSource
        this._roleSpineAniname = useConfig.giveSpineAniName
        this._bg_spine.source = useConfig.bigBgSpineSource
        this._bg_spine.play(useConfig.bigBgSpineAniName, true, true)
        if (useConfig.topPicSource) {
            this._show1355.active = true
            this._show1355.getComponent(GameSprite).source = useConfig.topPicSource
            this._lb_desc.node.active = false

        }
        else {
            this._lb_desc.node.active = true
            this._show1355.active = false
        }

        let array = [];
        for (let j = 0; j < this.info.config.length; j++) {
            array.push.apply(array, this.info.config[j][2]);
        }
        this.maxIntimacy = Math.max.apply(Math, array.map(item => { return item[1] }));

        this.curGiftItemIndex = -1;
        if (this.curHeroItemIndex < 0) {
            this.curHeroItemIndex = 0;
        }

        /** 更新进度条 */
        this.updateProgressBar();
        /** 更新英雄显示列表 */
        this.updateHeroList();
        /** 更新礼物显示列表 */
        this.updateGiftList();
        /** 更新角色形象 */
        this.updateRoleSpine(this.curHeroItemIndex);
        /** 更新道具物品亲密度 */
        this.updateIntimacy();
        /** 亲密度展示 */
        this._intimacy.node.active = false;

    }

    private updateHeroList() {
        this.heroArray = [];

        let config = this.info.config;
        let data = this.data;
        let targeted = data || [];
        if (Object.keys(targeted).length === 0) {
            targeted = [];
        }
        for (let i = 0; i < config.length; i++) {
            let item = config[i];
            let avatar = AvatarLO.get(item[0])
            let temp: IGoddessItemData = {
                code: item[0],
                icon: avatar.avatar2,
                color: avatar.dermaColor,
                name: avatar.name,
                model: ResPathUtils.getModelPath(`${avatar.model}/${avatar.model}`),
                isSelect: this.curHeroItemIndex == i,
                redPoint: this.redPointEff2Map[i]
            }
            this.heroArray.push(temp);
        }
        this._scl_hero_choice.dataProvider = this.heroArray;
        this._scl_hero_choice.getComponent(cc.Widget).updateAlignment();
    }

    private updateGiftList() {
        this.giftArray = [];

        let config = this.info.config[this.curHeroItemIndex || 0];
        if (config) {
            let giftConfig = config[2];
            for (let i = 0; i < giftConfig.length; i++) {
                let item = giftConfig[i];
                let temp = {
                    reward: item[0],
                    initmacy: item[1],
                    isSelect: i == this.curGiftItemIndex,
                    special: item[1] == this.maxIntimacy
                }
                this.giftArray.push(temp);
            }
            this._scl_gift_choice.dataProvider = this.giftArray;
            this._scl_gift_choice.getComponent(cc.Widget).updateAlignment();
        }
    }

    private updateProgressBar() {
        this.rewardArray = [];
        let data = this.data;
        let targeted = data || [];
        if (Object.keys(targeted).length === 0) {
            targeted = [];
        }
        let config = this.info.config[this.curHeroItemIndex || 0];
        if (config) {
            /** 达标奖励配置 */
            let standardInfo = config[1];
            /** 当前亲密度 */
            let curInfo = targeted.filter((item) => item.id == config[0]);

            let rewardInfo = curInfo[0]?.rewardInfo || [];
            if (Object.keys(rewardInfo).length === 0) {
                rewardInfo = [];
            }
            let index = rewardInfo.length;

            if (curInfo[0]?.intimacy) {
                if (index == standardInfo.length) {
                    this.allFinishReceiveFlag = true;
                } else {
                    this.allFinishReceiveFlag = false;
                }
                this.curInitmacy = curInfo[0].intimacy ?? 0
            } else {
                this.curInitmacy = 0;
                this.allFinishReceiveFlag = false;
            }

            let rewardCfg = standardInfo[index] || standardInfo[rewardInfo.length - 1];

            this.targetInitmacy = rewardCfg[0];
            this._lb_level.string = `${index + 1}`;
            let curNum = this.curInitmacy - (index > 0 ? standardInfo[index - 1][0] : 0);
            this._round_pro_bar.init(curNum, 100);
            this._lb_pro.string = `${curNum}/${100}`;
            let isFinish: boolean = false;
            if (this.allFinishReceiveFlag || this.curInitmacy < this.targetInitmacy) {
                isFinish = false;
                this.redPointEff2Map[this.curHeroItemIndex] = false;
            } else {
                isFinish = true;
                this.redPointEff2Map[this.curHeroItemIndex] = true;
            }

            rewardCfg && rewardCfg[1].forEach(item => {
                let temp = {
                    reward: item,
                    isFinish: isFinish
                };
                this.rewardArray.push(temp);
            })
            this._reward_list.dataProvider = this.rewardArray;
            this._reward_list.getComponent(cc.Widget).updateAlignment();
        }

    }

    protected addEvents(): void {
        super.addEvents();
        ActivityModule.Ins.addListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        this._scl_hero_choice.node.on(ListEvent.ListItemTouched, this._onHeroListItemTap, this);
        this._scl_gift_choice.node.on(ListEvent.ListItemTouched, this._onGiftListItemTap, this);

        this._reward_list.node.on(cc.Node.EventType.TOUCH_END, this._onClickReceiveBtn, this);
        this._btn_give.addListener(BtnEventType.OnTouchTap, this._onClickGiveBtn, this);
        this._btn_help.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        ActivityModule.Ins.removeListener(ActivityModuleEventType.ON_OPE_CB, this.commonOperationHandle, this);
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.onDataUpdate, this);

        this._scl_hero_choice.node.off(ListEvent.ListItemTouched, this._onHeroListItemTap, this);
        this._scl_gift_choice.node.off(ListEvent.ListItemTouched, this._onGiftListItemTap, this);

        this._reward_list.node.off(cc.Node.EventType.TOUCH_END, this._onClickReceiveBtn, this);
        this._btn_give.removeListener(BtnEventType.OnTouchTap, this._onClickGiveBtn, this);
        this._btn_help.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._stopTipsTween()

    }

    public onDataUpdate(source: any, args: any[]) {
        let code = args[0];
        this._btn_give.enabled = true;
        if (code == this.code) {

            if (this.preCode != undefined && this.preNum != undefined) {
                let data = this.data;
                let targeted = data || [];
                if (Object.keys(targeted).length === 0) {
                    targeted = [];
                }

                for (let i = 0; i < targeted.length; i++) {
                    let a = targeted[i]
                    if (a.id == this.preCode) {
                        if (a.intimacy > this.preNum) {
                            this._show_spine.setCompleteListener(() => {
                                this._show_spine.node.active = false
                            })
                            this._show_spine.node.active = true
                            this._show_spine.play('ui_jdt', false, true)
                        }
                        break
                    }
                }
            }
            if (this.preCode && this.preNum) {
                this._showTips();
            }


            this.preCode = undefined
            this.preNum = undefined

            /** 更新进度条 */
            this.updateProgressBar();
            /** 更新英雄显示列表 */
            this.updateHeroList();
            /** 更新礼物显示列表 */
            this.updateGiftList();
            /** 更新道具物品亲密度 */
            this.updateIntimacy(this.curGiftItemIndex);
        }
    }

    private _stopTipsTween() {
        if (this._tisTween) {
            this._tisTween.stop()
            this._tisTween = undefined
        }
    }

    private _showTips() {
        this._stopTipsTween()
        let giftInfo = this.giftArray[this.curGiftItemIndex];
        if (giftInfo) {
            let startPosY = -300;
            let startPosX = -251 + (170 * this.curGiftItemIndex);
            this._showTipsNode.node.setPosition(startPosX, startPosY);
            this._showTipsNode.string = `+${giftInfo.initmacy}`
            this._tisTween = cc.tween(this._showTipsNode.node)
                .set({ scale: 0, opacity: 255, active: true })
                .parallel(
                    cc.tween(this._showTipsNode.node).by(1.5, { y: 160 }, EaseUtils.GetEaseData(EaseType.OutSine)),
                    cc.tween(this._showTipsNode.node)
                        .to(1, { scale: 1, opacity: 255 }, EaseUtils.GetEaseData(EaseType.OutBack))
                        .delay(0.1)
                        .to(0.3, { opacity: 0 })
                )
                .call(() => {
                    this._showTipsNode.node.active = false
                    this._stopTipsTween()

                })
                .start();
        }
    }


    private _onHeroListItemTap(index: number, selected: boolean) {
        if (selected && this.curHeroItemIndex != index) {
            this.curHeroItemIndex = index;
            this.updateView();
        }
    }

    private _onGiftListItemTap(index: number, selected: boolean) {
        if (selected) {
            this.curGiftItemIndex = index;
            /** 亲密度展示 */
            this._intimacy.node.active = this.curGiftItemIndex >= 0 ? true : false;
            this.updateIntimacy(index);
        }
    }

    private _onClickReceiveBtn() {
        /** 领取 */
        let code = this.code
        let heroCode = this.heroArray[this.curHeroItemIndex]?.code;
        if (this.allFinishReceiveFlag) {
            return PopMgr.Ins.show("已达到最大等级，奖励已领取");
        }
        if (this.curInitmacy < this.targetInitmacy) {
            return PopMgr.Ins.show(i18n`亲密度不足`);
        }
        let s2c: DoCommonOperation_Activity_C2S = {
            code: code,
            jsonArgs: JSON.stringify({ id: heroCode, target: this.targetInitmacy })
        }
        ActivityModule.Ins.getCommonReward(s2c);
    }

    private updateRoleSpine(index: number = 0) {
        let heroInfo = this.heroArray[index];
        if (heroInfo) {
            this._role_model.source = heroInfo.model;
            this._role_model.scale = 0.8
            this._role_model.play(ROLE_ACTION.DJ, true, true);
            this._lb_name.string = i18n`${heroInfo.name}`;
            let roleDesArr = ['闭月羞花', '国色天香', '一笑倾城'];
            this._lb_desc.string = i18n`${roleDesArr[index]}`;
        }
    }

    private updateIntimacy(index: number = 0) {
        let giftInfo = this.giftArray[index];
        if (giftInfo) {
            this._lb_intimacy.string = i18n`亲密度+${giftInfo.initmacy}`
        }
    }

    private _onClickGiveBtn() {
        /** 赠送 */
        if (this.curGiftItemIndex < 0) {
            return PopMgr.Ins.show("请先选择赠送道具");
        }

        let code = this.code
        let heroCode = this.heroArray[this.curHeroItemIndex]?.code;
        let costReward = this.giftArray[this.curGiftItemIndex]?.reward;

        let flyCb = () => {
            let s2c: DoCommonOperation_Activity_C2S = {
                code: code,
                jsonArgs: JSON.stringify({ id: heroCode, itemId: costReward[1] })
            }
            let data = this.data;
            let targeted = data || [];
            if (Object.keys(targeted).length === 0) {
                targeted = [];
            }
            this.preNum = 0
            for (let i = 0; i < targeted.length; i++) {
                let a = targeted[i]
                if (a.id == heroCode) {
                    this.preNum = a.intimacy
                    this.preCode = heroCode
                    break
                }
            }

            if (this.allFinishReceiveFlag) {
                return CommonModule.Ins.showCommonTip({
                    costTips: i18n`。此女神亲密度已达最大值，后续无奖励，是否继续赠送物品？`,
                    cost: [costReward],
                    cb: true,
                    source: "ActView355",
                    clickCB: (ret) => {
                        if (ret.type == 1) {
                            ActivityModule.Ins.doCommonOperation(s2c);
                        }
                    }
                })
            }
            ActivityModule.Ins.doCommonOperation(s2c);
        }

        let playFly2Eff = () => {
            this._role_spine.play(this._roleSpineAniname, false, true);
            this._role_spine.setCompleteListener(() => {
                this._role_spine.node.active = false;
                this._role_spine.setCompleteListener(null);

                flyCb();
            });
        }

        if (EntityDataLoader.Ins.checkEnough([costReward], true)) {
            this._btn_give.enabled = false;
            this._role_spine.node.active = true;
            if (this._role_spine.isLoaded) {
                playFly2Eff();
            } else {
                this._role_spine.setLoadCompletedHandle(() => {
                    this._role_spine.setLoadCompletedHandle(null);
                    playFly2Eff();
                });
            }
        }
    }

    private _onClickHelpBtn() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: ActivityModule.Ins.getActivityModuleId(this.code),
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        };
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    protected onClose(): void {
        super.onClose();
        // if (this._fly_eff02) {
        //     this._fly_eff02.setCompleteListener(null);
        // }
        if (this._role_spine) {
            this._role_spine.setCompleteListener(null);
        }
    }
}