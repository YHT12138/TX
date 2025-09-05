import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { TimeMgr } from "../../../../extension/time/TimeMgr";
import { ActView340 } from "./ActView340";
import { Act340CanType, ActView340Item } from "./ActView340Item";


@RefClass
export class ActView1340 extends ActView340 {
    private _doorImg1: GameSprite;

    protected _m_tap_speed = 0.3;     // 一键砸罐子的速度

    protected _delayChange: number = 0.1;
    protected _breakEffectYOffset: number = 0;

    protected readonly FloorConfig: { [type: number]: string } = {
        [Act340CanType.LOW]: i18n`财神灵庙`,
        [Act340CanType.MID]: i18n`福星金殿`,
        [Act340CanType.HIGH]: i18n`玉皇天宫`,
    }

    protected readonly CanConfig: { [type: number]: { normalImg: string, breakImg: string, openAnim: string, source1?: string, source2?: string, aniName2?: string } } = {

        [Act340CanType.LOW]: {
            normalImg: 'activity/ui/1340/auto/cjhd_icon_fu',
            breakImg: '',
            openAnim: 'ui_xcqf_di',
            source1: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf_di',
            source2: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf',
            aniName2: 'ui_xcqf',

        },
        [Act340CanType.MID]: {
            normalImg: 'activity/ui/1340/auto/cjhd_icon_lu',
            breakImg: '',
            openAnim: 'ui_xcqf_di',
            source1: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf_di',
            source2: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf',
            aniName2: 'ui_xcqf',
        },
        [Act340CanType.HIGH]: {
            normalImg: 'activity/ui/1340/auto/cjhd_icon_shou',
            breakImg: '',
            openAnim: 'ui_xcqf_di',
            source1: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf_di',
            source2: 'activity/ui/1340/spine/ui_xcqf/ui_xcqf',
            aniName2: 'ui_xcqf',
        },
    }

    protected readonly SpineTipDownAnim: string = 'ui_wangshengjie_teshujianlichuxiang2_2';

    protected readonly FixNextFloorRewardIcon: boolean = true;

    constructor() {
        super();
        this.skinName = 'activity/prefabs/views/halloween/ActView1340';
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


    protected _playBreakEffect(index) {
        let nodeTarget = this._list_can.getItemByIndex(index);
        if (!nodeTarget) return;
        let itemData = nodeTarget.getComponent(ActView340Item).data;
        let nodeTargetWorldPos = nodeTarget.parent.convertToWorldSpaceAR(nodeTarget.position);

        let spineBreakNode = this.getBreakEffectNode();
        let spineBreak = spineBreakNode?.getComponent(GameSpine);
        if (!spineBreakNode || !spineBreak) return;

        this._NodeBreakTmp.addChild(spineBreakNode);
        spineBreakNode.setPosition(this._NodeBreakTmp.convertToNodeSpaceAR(nodeTargetWorldPos));
        spineBreakNode.y += this._breakEffectYOffset;
        spineBreakNode.active = true;
        let oneInfo = this.CanConfig[itemData.type];
        let anim = oneInfo.openAnim;
        if (anim) {
            if (this.CanConfig[itemData.type].source2) {
                spineBreak.timeScale = 2;
                spineBreak.source = oneInfo.source1;
                spineBreak.setCompleteListener(() => {
                    spineBreak.setCompleteListener(null);
                    spineBreak.source = oneInfo.source2;
                    spineBreak.setCompleteListener(() => {
                        spineBreak.setCompleteListener(null);
                        this._playFlyEffect(index);
                        this.recoverBreakEffectNode(spineBreakNode);
                        spineBreakNode.removeFromParent();
                    })
                    spineBreak.play(oneInfo.aniName2, false, true);
                })
                spineBreak.play(anim, false, true);
            }
            else {
                spineBreak.timeScale = 1;
                spineBreak.source = oneInfo.source1;
                spineBreak.setCompleteListener(() => {
                    spineBreak.setCompleteListener(null);
                    this._playFlyEffect(index);
                    this.recoverBreakEffectNode(spineBreakNode);
                    spineBreakNode.removeFromParent();
                })
                spineBreak.play(anim, false, true);
            }
        } else {
            this._playFlyEffect(index);
            this.recoverBreakEffectNode(spineBreakNode);
            spineBreakNode.removeFromParent();
        }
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
            this._spine_door.play("animation", false, true);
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

