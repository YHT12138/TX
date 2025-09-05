import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { ActView340 } from "./ActView340";
import { Act340CanType, ActView340Item } from "./ActView340Item";


@RefClass
export class ActView2340 extends ActView340 {
    private _doorImg1: GameSprite;

    protected _m_tap_speed = 0.3;     // 一键砸罐子的速度

    protected _delayChange: number = 0.1;
    protected _breakEffectYOffset: number = -17;

    protected readonly FloorConfig: { [type: number]: string } = {
        [Act340CanType.LOW]: i18n`寻春山`,
        [Act340CanType.MID]: i18n`长青园`,
        [Act340CanType.HIGH]: i18n`寒衣林`,
    }

    protected readonly CanConfig: { [type: number]: { normalImg: string, breakImg: string, openAnim: string } } = {
        [Act340CanType.LOW]: {
            normalImg: 'activity/ui/2340/auto/qm_icon_jindan',
            breakImg: 'activity/ui/2340/auto/qm_icon_jindan1',
            openAnim: 'ui_zadan_jin',
        },
        [Act340CanType.MID]: {
            normalImg: 'activity/ui/2340/auto/qm_icon_tongdan',
            breakImg: 'activity/ui/2340/auto/qm_icon_tongdan1',
            openAnim: 'ui_zadan_cheng',
        },
        [Act340CanType.HIGH]: {
            normalImg: 'activity/ui/2340/auto/qm_icon_zuanshidan',
            breakImg: 'activity/ui/2340/auto/qm_icon_zuanshidan1',
            openAnim: 'ui_zadan_lan',
        },
    }

    protected readonly SpineTipDownAnim: string = 'ui_wangshengjie_teshujianlichuxiang2_2';

    protected readonly FixNextFloorRewardIcon: boolean = true;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/halloween/ActView2340';
    }

    init(root: cc.Node): void {
        super.init(root);
        this._doorImg1 = this.ResBase.getComponent("doorImg1", GameSprite);
    }

    addEvents() {
        super.addEvents();
    }

    removeEvents() {
        super.removeEvents();
    }

    updateView(params?: any) {
        super.updateView(params);
    }

    protected _updateToNext() {
        this._m_isToNext = false;
        cc.Tween.stopAllByTarget(this._node_scroll);
        this._node_scroll.position = cc.v3(0, 0);
        this._node_block_move.active = false;
        this._node_ui.active = true;
        this._spine_door.node.active = false;
        this._doorImg1.node.active = true;
    }


    protected _toNextLayer() {
        this._m_isToNext = true;
        this._node_block_move.active = true;
        this._node_ui.active = false;

        let pos = cc.v3(0, - this._node_bg_main.getContentSize().height);

        // 清理残余的气泡特效
        this._updateFly();

        this._spine_door.node.active = true;
        TimeMgr.Ins.callLater(0.3, () => {
            this._spine_door.setStartListener(() => {
                this._spine_door.setStartListener(undefined);
                this._doorImg1.node.active = false;
            });
            this._spine_door.play("dakai", false, true);
        });

        cc.tween(this._node_scroll)
            .delay(1)
            .to(2, { position: pos }, { easing: cc.easing.sineInOut })
            .call(() => {
                this._updateCan();

                // 迟一点显示 UI
                TimeMgr.Ins.callLater(0.3, () => {
                    this._m_isToNext = false;
                    this._node_scroll.position = cc.v3(0, 0);
                    this._node_block_move.active = false;
                    this._node_ui.active = true;
                    this._spine_door.node.active = false;
                    this._doorImg1.node.active = true;
                    this._updateResourse();
                    this._updateTips();
                });
            })
            .start();
    }
}

