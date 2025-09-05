/*
 * @Author: yg
 * @Date: 2023/07/10
 * @Description: 爬塔入口界面
 */

import { ChampionLO } from "../../../config/ChampionLO";
import { ProfPagodaLO } from "../../../config/ProfPagodaLO";
import { JumpMgr } from "../../../core/manager/JumpMgr";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroProfessionType_Hero_Enum } from "../../../proxy/proto/HeroProto";
import { ChampionModule } from "../../champion/ChampionModule";
import { ChampionModuleEventType } from "../../champion/types/ChampionModuleEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";
import { ProfTowerModule } from "../ProfTowerModule";
import { ProfTowerModuleEventType } from "../types/ProfTowerModuleEventType";

export interface ITowerEntranceViewData {
    showCloudEffect?: boolean;
}

type TowerShowInfo = {
    prof1: string,
    prof2: string,
    layer: string,
    openTime: string,
    isOpen: boolean,
    openDays: number[],
}

const ModuleId2TowerId: { [moduleId: number]: { towerId: number, notice: number } } = {
    [MODULE_Common_Enum.ProfPagodaTeam1]: {
        towerId: 1,
        notice: NoticeType.ProfTower1,
    },
    [MODULE_Common_Enum.ProfPagodaTeam2]: {
        towerId: 2,
        notice: NoticeType.ProfTower2,
    },
    [MODULE_Common_Enum.ProfPagodaTeam3]: {
        towerId: 3,
        notice: NoticeType.ProfTower3,
    },
}

const Prof2Img: { [prof: number]: string } = {
    [HeroProfessionType_Hero_Enum.Warrior]: 'profTower/ui/entrance/rrzt_icon_fu',
    [HeroProfessionType_Hero_Enum.Enchanter]: 'profTower/ui/entrance/rrzt_icon_dun',
    [HeroProfessionType_Hero_Enum.Assassinator]: 'profTower/ui/entrance/rrzt_icon_jian',
    [HeroProfessionType_Hero_Enum.Pastor]: 'profTower/ui/entrance/rrzt_icon_zhang',
    [HeroProfessionType_Hero_Enum.Assistor]: 'profTower/ui/entrance/rrzt_icon_shu',
    [HeroProfessionType_Hero_Enum.Shooter]: 'profTower/ui/entrance/rrzt_icon_gong',
}

@RefClass
export class TowerEntranceView extends BaseView {
    private _championBtn: GameButton;
    private _tower1Btn: GameButton;
    private _tower2Btn: GameButton;
    private _tower3Btn: GameButton;
    private _closeBtn: GameButton;
    private _helpBtn: GameButton;
    private _tower1Img: GameSprite;
    private _tower1Profession1: GameSprite;
    private _tower1Profession2: GameSprite;
    private _tower1Red: cc.Node;
    private _tower1OpenTxt: GameLabel;
    private _tower1LayerTxt: GameLabel;
    private _tower2Img: GameSprite;
    private _tower2Profession1: GameSprite;
    private _tower2Profession2: GameSprite;
    private _tower2Red: cc.Node;
    private _tower2OpenTxt: GameLabel;
    private _tower2LayerTxt: GameLabel;
    private _tower3Img: GameSprite;
    private _tower3Profession1: GameSprite;
    private _tower3Profession2: GameSprite;
    private _tower3Red: cc.Node;
    private _tower3OpenTxt: GameLabel;
    private _tower3LayerTxt: GameLabel;
    private _championTowerLayerTxt: GameLabel;
    private _championTowerRed: cc.Node;
    private _cloudEffect: GameSpine;

    private _towerInfoMap: { [id: number]: TowerShowInfo };

    public constructor() {
        super();
        this.skinName = "profTower/prefabs/towerEntranceView";
        this.isOpaque = true;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._championBtn = this.ResBase.getComponent("championBtn", GameButton);
        this._tower1Btn = this.ResBase.getComponent("tower1Btn", GameButton);
        this._tower2Btn = this.ResBase.getComponent("tower2Btn", GameButton);
        this._tower3Btn = this.ResBase.getComponent("tower3Btn", GameButton);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._helpBtn = this.ResBase.getComponent("helpBtn", GameButton);
        this._tower1Img = this.ResBase.getComponent("tower1Img", GameSprite);
        this._tower1Profession1 = this.ResBase.getComponent("tower1Profession1", GameSprite);
        this._tower1Profession2 = this.ResBase.getComponent("tower1Profession2", GameSprite);
        this._tower1Red = this.ResBase.getNode("tower1Red");
        this._tower1OpenTxt = this.ResBase.getComponent("tower1OpenTxt", GameLabel);
        this._tower1LayerTxt = this.ResBase.getComponent("tower1LayerTxt", GameLabel);
        this._tower2Img = this.ResBase.getComponent("tower2Img", GameSprite);
        this._tower2Profession1 = this.ResBase.getComponent("tower2Profession1", GameSprite);
        this._tower2Profession2 = this.ResBase.getComponent("tower2Profession2", GameSprite);
        this._tower2Red = this.ResBase.getNode("tower2Red");
        this._tower2OpenTxt = this.ResBase.getComponent("tower2OpenTxt", GameLabel);
        this._tower2LayerTxt = this.ResBase.getComponent("tower2LayerTxt", GameLabel);
        this._tower3Img = this.ResBase.getComponent("tower3Img", GameSprite);
        this._tower3Profession1 = this.ResBase.getComponent("tower3Profession1", GameSprite);
        this._tower3Profession2 = this.ResBase.getComponent("tower3Profession2", GameSprite);
        this._tower3Red = this.ResBase.getNode("tower3Red");
        this._tower3OpenTxt = this.ResBase.getComponent("tower3OpenTxt", GameLabel);
        this._tower3LayerTxt = this.ResBase.getComponent("tower3LayerTxt", GameLabel);
        this._championTowerLayerTxt = this.ResBase.getComponent("championTowerLayerTxt", GameLabel);
        this._championTowerRed = this.ResBase.getNode("championTowerRed");
        this._cloudEffect = this.ResBase.getComponent("cloudEffect", GameSpine);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._championBtn.addListener(BtnEventType.OnTouchTap, this._onClickChampionBtn, this);
        this._tower1Btn.addListener(BtnEventType.OnTouchTap, this._onClickTower1Btn, this);
        this._tower2Btn.addListener(BtnEventType.OnTouchTap, this._onClickTower2Btn, this);
        this._tower3Btn.addListener(BtnEventType.OnTouchTap, this._onClickTower3Btn, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);

        ChampionModule.Ins.addListener(ChampionModuleEventType.ChampionInfoUpdate, this._updateChampionTowerInfo, this);
        ProfTowerModule.Ins.addListener(ProfTowerModuleEventType.TowerInfoUpdata, this._onProfTowerInfoUpdate, this);

        for (let key in ModuleId2TowerId) {
            let towerId = ModuleId2TowerId[key].towerId;
            let notice = ModuleId2TowerId[key].notice;
            NoticeMgr.Ins.addNoticeListener(notice, this[`_tower${towerId}Red`]);
        }
        NoticeMgr.Ins.addNoticeListener(NoticeType.Champion, this._championTowerRed);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this._onClickCloseBtn, this);
        this._championBtn.removeListener(BtnEventType.OnTouchTap, this._onClickChampionBtn, this);
        this._tower1Btn.removeListener(BtnEventType.OnTouchTap, this._onClickTower1Btn, this);
        this._tower2Btn.removeListener(BtnEventType.OnTouchTap, this._onClickTower2Btn, this);
        this._tower3Btn.removeListener(BtnEventType.OnTouchTap, this._onClickTower3Btn, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);

        ChampionModule.Ins.removeListener(ChampionModuleEventType.ChampionInfoUpdate, this._updateChampionTowerInfo, this);
        ProfTowerModule.Ins.removeListener(ProfTowerModuleEventType.TowerInfoUpdata, this._onProfTowerInfoUpdate, this);

        for (let key in ModuleId2TowerId) {
            let notice = ModuleId2TowerId[key].notice;
            NoticeMgr.Ins.removeNoticeListener(notice);
        }
        NoticeMgr.Ins.removeNoticeListener(NoticeType.Champion);
    }

    public updateView(arg?: ITowerEntranceViewData): void {
        super.updateView(arg);

        this._updateChampionTowerInfo();
        for (let key in ModuleId2TowerId) {
            let towerId = ModuleId2TowerId[key].towerId;
            this._updateTowerInfo(towerId);
        }

        if (arg?.showCloudEffect) {
            this._cloudEffect.node.active = true;
            this._cloudEffect.source = 'profTower/spine/ui_rongyaozhita/ui_rongyaozhita';
            this._cloudEffect.play('ui_rongyaozhita', false, true);
        } else {
            this._cloudEffect.node.active = false;
        }
    }

    private _updateChampionTowerInfo(): void {
        let curId = ChampionModule.Ins.championInfo?.id ?? 1;
        let maxId = ChampionModule.Ins.maxFloorId;
        curId = Math.min(curId, maxId);
        let curPassCfg = ChampionLO.get(curId);
        this._championTowerLayerTxt.string = curPassCfg ? curPassCfg.name : "";
    }

    private _updateTowerInfo(towerId: number): void {
        let showInfo = this._getProfTowerShowInfo(MODULE_Common_Enum[`ProfPagodaTeam${towerId}`]);
        UIUtils.setBlack(this[`_tower${towerId}Img`].node, !showInfo.isOpen);
        this[`_tower${towerId}Profession1`].source = showInfo.prof1;
        this[`_tower${towerId}Profession2`].source = showInfo.prof2;
        this[`_tower${towerId}OpenTxt`].string = showInfo.openTime;
        this[`_tower${towerId}LayerTxt`].string = showInfo.layer;
    }

    private _getProfTowerShowInfo(moduleId: MODULE_Common_Enum): TowerShowInfo {
        if (!this._towerInfoMap) {
            this._towerInfoMap = {};
            ProfPagodaLO.store.foreach((day, cfg) => {
                let bossList: number[][] = JSON.parse(cfg.profession);
                if (bossList?.length) {
                    bossList.forEach((boss, index) => {
                        let moduleId = boss[0];
                        if (!this._towerInfoMap[moduleId]) {
                            this._towerInfoMap[moduleId] = {
                                prof1: Prof2Img[boss[1]],
                                prof2: Prof2Img[boss[2]],
                                layer: '',
                                openTime: '',
                                isOpen: false,
                                openDays: [],
                            }
                        }
    
                        this._towerInfoMap[moduleId].openTime += `${TimerManager.Ins.num2week[day]}、`;
                        this._towerInfoMap[moduleId].openDays.push(day);
                    });
                }
            });
            for (let key in this._towerInfoMap) {
                let info = this._towerInfoMap[key];
                let openTimeStr = info.openTime;
                info.openTime = openTimeStr.slice(0, openTimeStr.length - 1) + i18n('开启');
            }
        }

        let showInfo = this._towerInfoMap[moduleId];
        // 更新当前层
        let towerInfo = ProfTowerModule.Ins.getTowerInfo(moduleId);
        let curId = towerInfo?.id ?? 1;
        let maxId = ProfTowerModule.Ins.getMaxFloorId(moduleId);
        curId = Math.min(curId, maxId);
        let curPassCfg = ProfTowerModule.Ins.getTowerCfg(moduleId, curId);
        showInfo.layer = curPassCfg ? curPassCfg.name : "";

        // 更新是否开启
        let curDay = this._getCurDay();
        let isOpen = showInfo.openDays.includes(curDay);
        showInfo.isOpen = isOpen;

		return showInfo;
    }

    private _getCurDay(): number {
        let date = new Date(TimerManager.Ins.getServerTime(false) * 1000);
        let curDay = date.getDay();
        curDay = curDay == 0 ? 7 : curDay;
        return curDay;
    }

    private _onProfTowerInfoUpdate(target: ProfTowerModule, args: MODULE_Common_Enum[]): void {
        args?.forEach((moduelId) => {
            let towerId = ModuleId2TowerId[moduelId]?.towerId;
            if (towerId) {
                this._updateTowerInfo(towerId);
            }
        })
    }

    private _onClickCloseBtn(): void {
        CommonModule.Ins.switchMainState(MODULE_Common_Enum.Campaign, true);
        this.close();
    }

    private _onClickChampionBtn(): void {
        JumpMgr.Ins.jumpTo(MODULE_Common_Enum.Champion);
    }

    private _onClickTower1Btn(): void {
        this._openTowerView(MODULE_Common_Enum.ProfPagodaTeam1);
    }

    private _onClickTower2Btn(): void {
        this._openTowerView(MODULE_Common_Enum.ProfPagodaTeam2);
    }

    private _onClickTower3Btn(): void {
        this._openTowerView(MODULE_Common_Enum.ProfPagodaTeam3);
    }

    private _openTowerView(moduelId: MODULE_Common_Enum): void {
        let showInfo = this._getProfTowerShowInfo(moduelId);
        if (showInfo) {
            if (showInfo.isOpen) {
                JumpMgr.Ins.jumpTo(moduelId);
            } else {
                PopMgr.Ins.show(showInfo.openTime);
            }
        }
    }

    private _onClickHelpBtn(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.ProfPagoda,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }
}