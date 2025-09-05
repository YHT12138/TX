/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-08-31 10:48:29
 * @LastEditors: yf
 * @LastEditTime: 2023-08-11 11:44:26
 */
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { UIUtils } from "../../../core/utils/UIUtils";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { LongClickTipsComponent } from "../../common/component/LongClickTipsComponent";
import { IEntityData } from "../../common/entites/base/IEntityData";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroModule } from "../HeroModule";
import { HeroUtils } from "../utils/HeroUtils";
import { GameSprite } from "../../../extension/game/GameSprite";

const { ccclass, property } = cc._decorator;

export interface IHeroFormationViewHeroItemComponentData {
    hero: IEntityData;
    onSelect: (uuid: string) => void;
    onLongClick?: (uuid: string) => void;
    needLongClickTips?: (uuid: string) => boolean;
    /**当前出战位置，传0代表未出战 */
    formationPos: number;

    /**队伍id，若传递了该参数则强制显示对应队伍上阵标签 */
    onFormationTeamId?: number;
    /**强制灰掉item */
    forceGray?: boolean;
}

const DefaultTeamId = -100;

const TeamFormationConfig: { [teamId: number]: { onFormationImg: string } } = {
    [1]: {
        onFormationImg: 'hero/ui/subView/wsdh_img_yidui',
    },
    [2]: {
        onFormationImg: 'hero/ui/subView/wsdh_img_erdui',
    },
    [3]: {
        onFormationImg: 'hero/ui/subView/wsdh_img_sandui',
    },

    [DefaultTeamId]: {
        onFormationImg: 'hero/ui/subView/jspy_icon_ysz',
    }
}

@ccclass
export class HeroFormationViewHeroItemComponent extends BaseComponent implements IListItem {
    public index: number;

    @property(cc.Node)
    onPos: cc.Node = undefined;

    @property(cc.Node)
    baseItemNode: cc.Node = undefined;

    @property(cc.Label)
    heroName: cc.Label = undefined;

    @property(LongClickTipsComponent)
    longClickTips: LongClickTipsComponent = undefined;

    @property(GameSprite)
    onPosSprite?: GameSprite = undefined;

    private _isClick: boolean;
    private _touchStartLocation: cc.Vec2;
    private _longClickTimer: number;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.isShowNumLabel = false;
        }
        return this._baseItem;
    }

    private _data: IHeroFormationViewHeroItemComponentData;

    get data() {
        return this._data;
    }

    set data(data: IHeroFormationViewHeroItemComponentData) {
        this._data = data;

        let showEntity = data.hero;
        let loader = EntityDataLoader.Ins.getDataLoader(showEntity);
        this.baseItem.loader = loader;
        let notOnPos = data.formationPos === 0;
        if (this.onPosSprite) {
            let teamConfig = TeamFormationConfig[DefaultTeamId];
            let teamId = data.onFormationTeamId;
            if (teamId != undefined && TeamFormationConfig[teamId]) {
                teamConfig = TeamFormationConfig[teamId];
                notOnPos = false;
            }
            // TODO 暂时没有队伍区分，屏蔽队伍上阵标记，使用默认图片
            // this.onPosSprite.source = teamConfig.onFormationImg;
        }
        this.onPos.active = notOnPos ? false : true;

        let iconNode = this.baseItem.icon.node;
        if (data.forceGray) {
            UIUtils.setBlack(iconNode, false);
            UIUtils.setGrey(iconNode, true);
        } else {
            UIUtils.setGrey(iconNode, false);
            UIUtils.setBlack(iconNode, notOnPos ? false : true);
        }

        if (this.heroName) {
            let hero: Hero_GameDef_S2C = showEntity.originData ?? HeroModule.Ins.getHero(showEntity.uuid);
            this.heroName.string = loader.name + HeroUtils.getHeroNameSuffix(hero);
            this.heroName.node.color = HeroUtils.getHeroNameColor(hero?.code);
        }
    }

    onEnable() {
        this.node.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
    }

    onDisable() {
        this.node.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.node.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.node.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.node.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
    }

    private _onTouchStart(event: cc.Event.EventTouch) {
        this._isClick = true;
        this._touchStartLocation = event.getLocation();
        if (this.data.onLongClick) {
            let responseLongClickTime = 0.5;
            this._clearLongClickTimer();
            this._longClickTimer = TimeMgr.Ins.callLater(responseLongClickTime, () => {
                this._longClickTimer = 0;
                this._isClick = false;
                this.data.onLongClick(this.data.hero.uuid);
            })
            let needTips = this.data.needLongClickTips ? this.data.needLongClickTips(this.data.hero.uuid) : true;
            if (this.longClickTips && needTips) {
                this.longClickTips.responseTime = responseLongClickTime;
                this.longClickTips.touchStart();
            }
        }
    }

    private _onTouchMove(event: cc.Event.EventTouch) {
        let location = event.getLocation();
        if (this._isClick && cc.Vec2.distance(location, this._touchStartLocation) > 10) {
            this._isClick = false;
        }
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        if (this._isClick) {
            this.data.onSelect(this.data.hero.uuid);
        }
        this._clearLongClickTimer();
        this._stopLongClickTips();
        this._isClick = false;
    }

    private _onTouchCancel(event: cc.Event.EventTouch): void {
        this._clearLongClickTimer();
        this._stopLongClickTips();
        this._isClick = false;
    }

    private _clearLongClickTimer(): void {
        if (this._longClickTimer) {
            TimeMgr.Ins.remove(this._longClickTimer);
            this._longClickTimer = 0;
        }
    }

    private _stopLongClickTips(): void {
        if (this.longClickTips) {
            this.longClickTips.touchStop();
        }
    }
}