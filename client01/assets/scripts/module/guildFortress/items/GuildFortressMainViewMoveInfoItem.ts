/*
 * @Author: yg
 * @Date: 2023/05/25
 * @Description: 堡垒战主界面移动信息item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { GuildFortressBattleMgr } from "../battle/GuildFortressBattleMgr";
import { GuildFortressBattleOperateType, GuildFortressBattlePlayerState } from "../battle/types/GuildFortressBattleEnum";
import { GuildFortressBattleEvent } from "../battle/types/GuildFortressBattleEvent";
import { GuildFortressCountDownComp } from "../components/GuildFortressCountDownComp";
import { GuildFortressUtil } from "../utils/GuildFortressUtil";
import { guildFortressEnemyAttackListView } from "../views/guildFortressEnemyAttackListView";

const { ccclass, property } = cc._decorator;

const DefaultConfig = 10000;

const StateConfig: { [state: number]: { img: string, myStateTxt: string, enemyStateTxt: string } } = {
    [GuildFortressBattlePlayerState.Init]: {
        img: 'guildFortress/ui/auto/blz_icon_zhuzha',
        myStateTxt: '布阵',
        enemyStateTxt: '强敌来袭',
    },
    [GuildFortressBattlePlayerState.Dead]: {
        img: 'guildFortress/ui/auto/blz_icon_fuhuo',
        myStateTxt: '复活',
        enemyStateTxt: '强敌来袭',
    },
    [GuildFortressBattlePlayerState.StandBy]: {
        img: 'guildFortress/ui/auto/blz_icon_zhuzha',
        myStateTxt: '驻扎',
        enemyStateTxt: '强敌来袭',
    },
    [GuildFortressBattlePlayerState.Move]: {
        img: 'guildFortress/ui/auto/blz_icon_xingju',
        myStateTxt: '行军',
        enemyStateTxt: '强敌来袭',
    },
    [GuildFortressBattlePlayerState.Fight]: {
        img: 'guildFortress/ui/auto/blz_icon_jingong',
        myStateTxt: '战斗',
        enemyStateTxt: '强敌来袭',
    },
    [GuildFortressBattlePlayerState.Fail]: {
        img: 'guildFortress/ui/auto/blz_icon_fuhuo',
        myStateTxt: '已淘汰',
        enemyStateTxt: '',
    },

    [DefaultConfig]: {
        img: '',
        myStateTxt: '',
        enemyStateTxt: ''
    }
}

export enum GuildFortressMainViewMoveInfoItemType {
    /**敌人 */
    Enemy,
    /**自己 */
    Myself,
}

export interface IGuildFortressMainViewMoveInfoItemData {
    type: GuildFortressMainViewMoveInfoItemType;
    state: GuildFortressBattlePlayerState;
    startDt: number;
    endDt: number;
    buildName?: string;
}

@ccclass
export class GuildFortressMainViewMoveInfoItem extends BaseComponent implements IListItem {
    @property(GameSprite)
    public itemIcon: GameSprite = undefined;
    @property(cc.ProgressBar)
    public moveBar: cc.ProgressBar = undefined;
    @property(cc.Label)
    public itemTips: cc.Label = undefined;
    @property(GuildFortressCountDownComp)
    public timeTips: GuildFortressCountDownComp = undefined;
    @property(CommonButtonComponent)
    public locationBtn: CommonButtonComponent = undefined;
    @property(CommonButtonComponent)
    public speedBtn: CommonButtonComponent = undefined;


    public index: number;
    private _data: IGuildFortressMainViewMoveInfoItemData;

    public get data(): IGuildFortressMainViewMoveInfoItemData {
        return this._data;
    }

    public set data(data: IGuildFortressMainViewMoveInfoItemData) {
        this.setData(data);
    }

    public setData(data: IGuildFortressMainViewMoveInfoItemData): void {
        if (!data) return;
        this._data = data;

        let isMy = data.type == GuildFortressMainViewMoveInfoItemType.Myself;
        let config = StateConfig[data.state] ?? StateConfig[DefaultConfig];
        this.itemIcon.source = config.img;
        this.itemTips.string = isMy ? config.myStateTxt : config.enemyStateTxt;
        if (isMy) {
            let isMove = data.state == GuildFortressBattlePlayerState.Move;
            this.speedBtn.node.active = isMove;
            this.locationBtn.node.active = !isMove;

            this.timeTips.clearCountDown();
            let leftTime = GuildFortressUtil.getSurplusTime(data.endDt);
            if (leftTime > 0) {
                this.timeTips.startCountDown(leftTime);
                let curServerTime = TimerManager.Ins.getServerTime();
                this.moveBar.progress = (curServerTime - data.startDt) / (data.endDt - data.startDt);
            } else {
                if (data.state == GuildFortressBattlePlayerState.StandBy) {
                    // 驻扎时显示建筑名
                    this.timeTips.setTxt(data.buildName);
                } else {
                    this.timeTips.setTxt('');
                }
                this.moveBar.progress = 1;
            }
        } else {
            this.speedBtn.node.active = false;
            this.locationBtn.node.active = true;
            let leftTime = GuildFortressUtil.getSurplusTime(data.endDt);
            this.timeTips.startCountDown(leftTime);
            let curServerTime = TimerManager.Ins.getServerTime();
            this.moveBar.progress = (curServerTime - data.startDt) / (data.endDt - data.startDt);
        }
    }

    public onEnable(): void {
        this.node.on(cc.Node.EventType.TOUCH_END, this._onNodeClick, this);
        this.locationBtn.addListener(BtnEventType.OnTouchTap, this._onLocatioinBtnClick, this);
        this.speedBtn.addListener(BtnEventType.OnTouchTap, this._onSpeedBtnClick, this);
    }

    public onDisable(): void {
        this.node.off(cc.Node.EventType.TOUCH_END, this._onNodeClick, this);
        this.locationBtn.removeListener(BtnEventType.OnTouchTap, this._onLocatioinBtnClick, this);
        this.speedBtn.removeListener(BtnEventType.OnTouchTap, this._onSpeedBtnClick, this);
    }

    private _onNodeClick(): void {
        let data = this.data;
        if (data?.type == GuildFortressMainViewMoveInfoItemType.Enemy) {
            UIMgr.Ins.open(guildFortressEnemyAttackListView, UILayerType.View);
        } else if (data?.type == GuildFortressMainViewMoveInfoItemType.Myself) {

        }
    }

    private _onLocatioinBtnClick(): void {
        let data = this.data;
        if (data?.type == GuildFortressMainViewMoveInfoItemType.Enemy) {
            UIMgr.Ins.open(guildFortressEnemyAttackListView, UILayerType.View);
        } else if (data?.type == GuildFortressMainViewMoveInfoItemType.Myself) {
            let player = GuildFortressBattleMgr.Ins.myPlayerInfo;
            if (player) {
                GuildFortressBattleMgr.Ins.dispatchEvent(GuildFortressBattleEvent.LocationTile, player.gridId);
            }
        }
    }

    private _onSpeedBtnClick(): void {
        let data = this.data;
        if (data?.type == GuildFortressMainViewMoveInfoItemType.Myself) {
            // 加速行军
            GuildFortressBattleMgr.Ins.doOperate(GuildFortressBattleOperateType.SpeedUp);
        }
    }
}