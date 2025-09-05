import { GashaponEntryLO } from "../../config/GashaponEntryLO";
import { BTN_COLOR, PerformType } from "../../core/constant/ClientEnum";
import { TimerManager } from "../../core/manager/TimerManager";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ReportType } from "../../core/utils/enum/ReportTypeEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { BaseView } from "../../core/view/compoment/BaseView";
import { AudioConfig } from "../../extension/audio/AudioConfig";
import { AudioMgr } from "../../extension/audio/AudioMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { resource } from "../../extension/resources/ResourceManager";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, GashaponType_Common_Enum, MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { MakeGashapon_Gashapon_C2S } from "../../proxy/proto/GashaponProto";
import { EPropertyType_Property_Enum } from "../../proxy/proto/PropertyProto";
import { GashaponProxy } from "../../proxy/proxy/GashaponProxy";
import { CommonModule } from "../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { CommonIconWithNumComponent } from "../common/component/CommonIconWithNumComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { TimerComponent } from "../common/component/TimerComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { CommonModuleEventType } from "../common/types/CommonModuleEventType";
import { NoticeMgr } from "../notice/NoticeMgr";
import { NoticeType } from "../notice/NoticeType";
import { ToyMakerView } from "../toyMaker/ToyMakerView";
import { GashaponModule } from "./GashaponModule";
import { EGashaEventType } from "./type/EGashaEventType";
import { GashaponConfig } from "./type/GashaConfig";

@RefClass
export class GashaponMainView extends BaseView {

    private _ciw_cost_1: CommonIconWithNumComponent;
    private _btn_1: CommonButtonComponent;
    private _ciw_cost_10: CommonIconWithNumComponent;
    private _btn_10: CommonButtonComponent;
    private _gp_height_free: TimerComponent;
    private _toggle_skip: cc.Toggle;
    private _lb_limit: cc.Label;
    private _img_bg: GameSprite;
    private _btn_help: CommonButtonComponent;

    private sp1: GameSpine;
    private sp2: GameSpine;
    private sp3: GameSpine;
    private sp4: GameSpine;
    private sp5: GameSpine;

    private _roleSpine: RoleSpine;

    private choukaAni: cc.Animation;

    private btn_enter_1: GameButton
    private btn_enter_2: GameButton

    private gp_height_free_label: cc.Node;
    private free_label: cc.Node;
    private _btn_close: GameButton;

    private _resourceBarComponent: ResourceBarComponent;

    private _curType = GashaponType_Common_Enum.High

    public constructor() {
        super()
        this.skinName = `gacha/prefabs/gashaponMainView`
        this.isOpaque = true;
    }

    public init(root: cc.Node) {
        super.init(root)
        this._ciw_cost_1 = this.ResBase.getComponent("ciw_cost_1", CommonIconWithNumComponent);
        this._btn_1 = this.ResBase.getComponent("btn_1", CommonButtonComponent);
        this._ciw_cost_10 = this.ResBase.getComponent("ciw_cost_10", CommonIconWithNumComponent);
        this._btn_10 = this.ResBase.getComponent("btn_10", CommonButtonComponent);
        this._gp_height_free = this.ResBase.getComponent("gp_height_free", TimerComponent);
        this._toggle_skip = this.ResBase.getComponent("toggle_skip", cc.Toggle);
        // this._toggle_skip.isChecked = true

        this.btn_enter_1 = this.ResBase.getComponent("btn_enter_1", GameButton);
        this.btn_enter_2 = this.ResBase.getComponent("btn_enter_2", GameButton);

        this.choukaAni = this.ResBase.getComponent("choukaAni", cc.Animation);

        //默认不勾选
        this._toggle_skip.isChecked = false
        let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
        if (loaclData.length == 0) {
            //将数据存入
            loaclData.clear();
            loaclData.push(this._toggle_skip.isChecked);
            UserCacheMgr.Ins.saveData('GashponToggleText', loaclData)
        }
        else {
            let localToggleState = loaclData[0];
            this._toggle_skip.isChecked = localToggleState
        }



        this._lb_limit = this.ResBase.getComponent("lb_limit", cc.Label);
        this._img_bg = this.ResBase.getComponent("img_bg", GameSprite);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._btn_help = this.ResBase.getComponent("btn_help", CommonButtonComponent);
        this.gp_height_free_label = this.ResBase.getNode("gp_height_free_label");
        this.free_label = this.ResBase.getNode("free_label");


        this.sp1 = this.ResBase.getComponent("sp1", GameSpine);
        this.sp2 = this.ResBase.getComponent("sp2", GameSpine);
        this.sp3 = this.ResBase.getComponent("sp3", GameSpine);
        this.sp4 = this.ResBase.getComponent("sp4", GameSpine);
        this.sp5 = this.ResBase.getComponent("sp5", GameSpine);

        //审核服配置 屏蔽抽卡界面spine
		if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._roleSpine = this.ResBase.getComponent("roleSpine", RoleSpine);
            this._roleSpine.source = "model/LLZJC_01/LLZJC_01";
        }

        // 2024年7月16日 屏蔽抽卡相关动画
        // this.sp1.source = "gacha/spine/zhaomu_beijing_01/zhaomu_beijing_01"
        // this.sp1.play("daiji", true, true);
        // this.sp2.source = "gacha/spine/zhaomu_gou_01/zhaomu_gou_01"
        // this.sp2.play("daiji", true, true);
        // this.sp3.source = "gacha/spine/zhaomu_gou_02/zhaomu_gou_02"
        // this.sp3.play("daiji", true, true);
        // this.sp4.source = "gacha/spine/zhaomu_laoban_01/zhaomu_laoban_01"
        // this.sp4.play("daiji", true, true);
        // this.sp5.source = "gacha/spine/zhaomu_zhuozi_01/zhaomu_zhuozi_01"
        // this.sp5.play("daiji", true, true);
        // this.sp4.node.scale = 0.8


        this._resourceBarComponent = this.ResBase.getComponent<ResourceBarComponent>("resourceBar", ResourceBarComponent);

        SDKMgr.Ins.nodeRecord(ReportType.FirstEnterGashaponView);

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ToyMaker, false).allow) {
            this.btn_enter_2.node.active = true;
            this.btn_enter_1.node.active = true;
        } else {
            this.btn_enter_2.node.active = false;
            this.btn_enter_1.node.active = false;
        }
 
    }




    timeFunc() {
        //延后。防止数据刷新冲突
        let timer = setTimeout(() => {
            GashaponModule.Ins.requestInfo()
            clearTimeout(timer)
            timer = undefined
        }, 500);
    }


    private _costInfo: IEntityData;
    public initRunData() {
        this._curType = GashaponType_Common_Enum.High
        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }
        let config = GashaponEntryLO.get(gashaConfig.Once)
        this._costInfo = config.itemCosts && config.itemCosts.entites.get(0);
    }

    public updateView() {
        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }

        //审核服配置 铜币，勾玉按钮
        if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._resourceBarComponent.setData({
                data: [
                    [this._costInfo.type, this._costInfo.code, true],
                    [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, false],
    
                ],
            });
        }else{
            this._resourceBarComponent.setData({
                data: [
                    [this._costInfo.type, this._costInfo.code, true],
                    [EEntityType_Common_Enum.EEntityTypeMoney, EPropertyType_Property_Enum.EPropertyTypeDiamond, true],
    
                ],
            });
        }

        let info = GashaponModule.Ins.getInfoByType(this._curType)
        {
            let config = GashaponEntryLO.get(gashaConfig.Once)
            let data = undefined
            let itemCosts = config.itemCosts && config.itemCosts.entites.get(0)
            if (itemCosts) {
                data = itemCosts;
                let num = data.num
                if (info && info.freeTimes > 0) num = 0
                this._ciw_cost_1.data = { type: data.type, code: data.code, num: num }
            }
        }
        {

            if (info && info.freeTimes > 0) {
                //this._ciw_cost_1.node.active = false
                // this._btn_1.color = BTN_COLOR.BLUE
                // this._btn_1.string = '免费招募'
                // this._gp_height_free.setLeftTime(-1)
                this._gp_height_free.node.active = false;
                this._ciw_cost_1.node.active = false;
                this.gp_height_free_label.active = true;
                // this.free_label.active = true;
            } else {
                // this._ciw_cost_1.node.active = true
                // this._btn_1.color = BTN_COLOR.YELLOW
                this._btn_1.string = i18n('招募一次')
                let nextFreeDt = info.nextFreeDt
                if (nextFreeDt && nextFreeDt > 0) {
                    let leftTime = nextFreeDt - TimerManager.Ins.getServerTime()
                    this._gp_height_free.setLeftTime(leftTime, this.timeFunc, this)
                    this._gp_height_free.node.active = true;
                    this._ciw_cost_1.node.active = true;
                    this.gp_height_free_label.active = false;
                    // this.free_label.active = false;
                } else {
                    this._gp_height_free.setLeftTime(-1)
                    this._gp_height_free.node.active = false;
                    this._ciw_cost_1.node.active = false;
                    this.gp_height_free_label.active = true;
                    // this.free_label.active = true;
                }
            }
        }
        {
            let config = GashaponEntryLO.get(gashaConfig.Ten)
            let data = undefined
            if (config.itemCosts) {
                data = config.itemCosts.entites.get(0);
                this._ciw_cost_10.data = data
            }
        }

        // this._btn_detail.node.parent.active = this._curType == GashaponType_Common_Enum.High
        // this._img_10_5.node.active = this._curType == GashaponType_Common_Enum.High
        if (this._curType == GashaponType_Common_Enum.High && SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Gashapon)) {
            // let info = GashaponModule.Ins.getInfoByType(GashaponType_Common_Enum.High)
            this._lb_limit.string = i18n`每日招募上限次数为50次`
        } else {
            this._lb_limit.string = ``
        }

    }


    public addEvents() {
        this.btn_enter_2.addListener(BtnEventType.OnTouchTap, this.openView2, this)
        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.ToyMaker, false).allow) {
            NoticeMgr.Ins.addNoticeListener(NoticeType.LivingRoomMenu, this.btn_enter_2.node, { x: 150, y: 35 })
        }
        this._btn_1.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.addListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._btn_help.addListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        GashaponModule.Ins.addListener(EGashaEventType.GASHA_RESPONSE, this.onGashaponeCallBack, this);
        GashaponModule.Ins.addListener(EGashaEventType.GASHA_RESPONSE_ERR, this.onGashaponeError, this)
        GashaponModule.Ins.addListener(EGashaEventType.MainLoadEffectDone, this.onMainSpineLoadDone, this)

        UIMgr.Ins.addListener(UIEventType.Close, this.onViewClose, this)

        NoticeMgr.Ins.addNoticeListener(NoticeType.gashapon1, this._btn_1.node, { x: 80, y: 30 });
        NoticeMgr.Ins.addNoticeListener(NoticeType.gashapon10, this._btn_10.node, { x: 80, y: 30 });

        GashaponModule.Ins.addListener(EGashaEventType.GashaponOnce, this.gashaponOnceCallBack, this)
        GashaponModule.Ins.addListener(EGashaEventType.GashaponTen, this.GashaponTenCallBack, this)

        GashaponModule.Ins.addListener(EGashaEventType.toggleEvent, this.setToggleState, this)

        //CommonModule.Ins.dispatchEvent(CommonModuleEventType.CloseCommonRewardView);

        CommonModule.Ins.addListener(CommonModuleEventType.CloseCommonRewardView, this.showViewCloseCallBack, this)
        this._toggle_skip.node.on('toggle', this.toggleCallBack, this)

        this.choukaAni.on("finished", this.onPlayAniFinish, this)

        // this.sp1.setCompleteListener(this.playCompleteListener.bind(this, this.sp1));
        // this.sp3.setCompleteListener(this.playCompleteListener.bind(this, this.sp3));
        // this.sp5.setCompleteListener(this.playCompleteListener.bind(this, this.sp5));
        this._playing = false;

        GashaponModule.Ins.addListener(EGashaEventType.INFO_UPDATE, this.updateView, this)

    }


    setToggleState() {
        let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
        let localToggleState = loaclData[0];
        this._toggle_skip.isChecked = localToggleState

    }

    showViewCloseCallBack() {
        // 2024年7月16日 屏蔽抽卡动画
        //关闭不一定就不在播放，判断一下动画状态
        // let a = this.sp5.getState()
        // if (a.tracks[0]) {
        //     if (a.tracks[0].animation.name == 'daiji') {
        //         this._playing = false
        //     }
        //     else if (a.tracks[0].animation.name == 'kaixiang') {
        //         this._playing = true
        //     }
        // }
        // else {
        //     this._playing = false
        // }
    }


    gashaponOnceCallBack(args1, args2) {
        this._playing = false
        let a = args2[0]
        this._toggle_skip.isChecked = a
        this.MakeGashaponRequest1()
    }

    GashaponTenCallBack(args1, args2) {
        this._playing = false
        let a = args2[0]
        this._toggle_skip.isChecked = a
        this.MakeGashaponRequest10()

    }

    toggleCallBack() {
        let loaclData = (UserCacheMgr.Ins.getData("GashponToggleText") as List<boolean>) || new List();
        //将数据存入
        loaclData.clear();

        loaclData.push(this._toggle_skip.isChecked);
        UserCacheMgr.Ins.saveData('GashponToggleText', loaclData)
    }

    closeView() {
        if (this._playing) {
            return
        }
        this.close()
    }

    public removeEvents() {
        this.btn_enter_2.removeListener(BtnEventType.OnTouchTap, this.openView2, this)
        this._btn_1.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest1, this)
        this._btn_10.removeListener(BtnEventType.OnTouchTap, this.MakeGashaponRequest10, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.closeView, this)
        this._btn_help.removeListener(BtnEventType.OnTouchEnd, this.onBtnHelpTap, this);

        GashaponModule.Ins.removeListener(EGashaEventType.GASHA_RESPONSE, this.onGashaponeCallBack, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GASHA_RESPONSE_ERR, this.onGashaponeError, this)
        GashaponModule.Ins.removeListener(EGashaEventType.MainLoadEffectDone, this.onMainSpineLoadDone, this)
        UIMgr.Ins.removeListener(UIEventType.Close, this.onViewClose, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GashaponOnce, this.gashaponOnceCallBack, this)
        GashaponModule.Ins.removeListener(EGashaEventType.GashaponTen, this.GashaponTenCallBack, this)

        GashaponModule.Ins.removeListener(EGashaEventType.toggleEvent, this.setToggleState, this)

        this.choukaAni.off("finished", this.onPlayAniFinish, this)

        CommonModule.Ins.removeListener(CommonModuleEventType.CloseCommonRewardView, this.showViewCloseCallBack, this)

        this._toggle_skip.node.off('toggle', this.toggleCallBack, this)

        NoticeMgr.Ins.removeNoticeListener(NoticeType.LivingRoomMenu);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.gashapon1);
        NoticeMgr.Ins.removeNoticeListener(NoticeType.gashapon10);
        // this.sp1.setCompleteListener(undefined);
        // this.sp3.setCompleteListener(undefined);
        this.sp5.setCompleteListener(undefined);


        GashaponModule.Ins.removeListener(EGashaEventType.INFO_UPDATE, this.updateView, this)
    }


    public MakeGashaponRequest1() {
        if (this._playing) return
        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }

        // if (this._curType == GashaponType_Common_Enum.High && SDKMgr.Ins.isModuleBlock(MODULE_Common_Enum.Gashapon)) {
        //     let info = GashaponModule.Ins.getInfoByType(GashaponType_Common_Enum.High)
        //     let times = info.dailyHTimes
        //     if (times >= 50) {
        //         PopMgr.Ins.show("每日招募上限次数为50次")
        //         return
        //     }
        // }
        let enought = false
        let config = GashaponEntryLO.get(gashaConfig.Once)
        let itemCosts = config.itemCosts
        //道具足够
        if (itemCosts && itemCosts.checkEnough(false)) enought = true
        //免费
        if (!enought) {
            let info = GashaponModule.Ins.getInfoByType(this._curType)
            if (info && info.freeTimes > 0) enought = true
        }

        if (!enought) {
            let cost = this._ciw_cost_1.getCostData()
            let loader = EntityDataLoader.Ins.getDataLoader({ code: cost[1], type: cost[0], num: cost[2] })
            if (loader) {
                loader.showBuyView();
            }
            return
        }

        //审核服配置 跳过抽卡动画
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._toggle_skip.isChecked = true;
        }

        if (this._toggle_skip.isChecked) {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Once;
            // CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true)
            // this._btn_1.blockClickEvent = true
            // this._btn_10.blockClickEvent = true
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked])
            return
        }

        this._isTen = false;
        this._playing = true;

        this.choukaAni.node.active = true;
        this.choukaAni.play("choukaAni", 1)

        AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
    }


    public MakeGashaponRequest10() {

        if (this._playing) return

        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }

        let enought = false
        let config = GashaponEntryLO.get(gashaConfig.Ten)
        let itemCosts = config.itemCosts
        if (itemCosts && itemCosts.checkEnough(false)) {
            enought = true
        }

        if (!enought) {
            let cost = this._ciw_cost_10.getCostData()
            let loader = EntityDataLoader.Ins.getDataLoader({ code: cost[1], type: cost[0], num: cost[2] })
            if (loader) {
                loader.showBuyView();
            }
            return
        }
        // this.playEffect(() => {
        //     let c2s = new MakeGashapon_Gashapon_C2S();
        //     c2s.entryCode = gashaConfig.Ten;
        //     // CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true)
        //     // this._btn_1.blockClickEvent = true
        //     // this._btn_10.blockClickEvent = true
        //     GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
        //     GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked])
        // })

        //审核服配置 跳过抽卡动画
		if (SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            this._toggle_skip.isChecked = true;
        }

        if (this._toggle_skip.isChecked) {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Ten;
            // CommonModule.Ins.dispatchEvent(CommonModuleEventType.BlockTouchEvent, true)
            // this._btn_1.blockClickEvent = true
            // this._btn_10.blockClickEvent = true
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked])
            return
        }


        this._isTen = true;
        this._playing = true;
        this.choukaAni.node.active = true;
        this.choukaAni.play("choukaAni", 1)

        AudioMgr.Ins.playSound(AudioConfig.UI_Recruit);
    }

    onPlayAniFinish() {
        this.choukaAni.node.active = false;
        this._playing = false;

        let gashaConfig = undefined
        for (let index in GashaponConfig) {
            let item = GashaponConfig[index]
            if (item.Type == this._curType) {
                gashaConfig = item
                break
            }
        }
        if (!gashaConfig) {
            PopMgr.Ins.show(i18n("找不到招募配置"))
            return
        }
        if (this._isTen) {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Ten;
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked])
        } else {
            let c2s = new MakeGashapon_Gashapon_C2S();
            c2s.entryCode = gashaConfig.Once;
            GashaponModule.Ins.dispatchEvent(EGashaEventType.MainLoadEffect)
            GashaponProxy.Ins.MakeGashaponRequest(c2s, [c2s, this._toggle_skip.isChecked])
        }
    }
    // 是否是十抽
    private _isTen: boolean = false;
    private _playing: boolean = false;

    // private playCompleteListener(a: GameSpine, b) {
    //     if (a.action == "kaixiang") {
    //         a.play("daiji", true, true);
    //     }
    // }

    // private playEffect(cb) {
    //     if (this._toggle_skip.isChecked) {
    //         setTimeout(cb, 0);
    //         return
    //     }
    //     if (this._playing) return;
    //     this.sp5.play("kaixiang", false, true);
    //     this._playing = true
    //     setTimeout(cb, 1000);
    // }

    public onGashaponeCallBack(source: any, args: any[]) {
        this.updateView();
        SDKMgr.Ins.nodeRecord(ReportType.FirstGashaponSucc);
    }
    private onGashaponeError() {
        // this._btn_1.blockClickEvent = false
        // this._btn_10.blockClickEvent = false
    }


    private onMainSpineLoadDone() {
        this._img_bg.node.active = false
    }

    private onViewClose(source: UIMgr, args: any[]) {
        if (args && args[0] == "GashaponResultView") {
            // this._btn_1.blockClickEvent = false
            // this._btn_10.blockClickEvent = false
        }
    }


    onBtnHelpTap() {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Gashapon,
            worldPos: this._btn_help.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo)
    }

    onBtnAchieveTap() {
    }


    private openView2() {
        this.close();
        UIMgr.Ins.open(ToyMakerView, UILayerType.View);
    }
}

