/*
 * @Author: yg
 * @Date: 2022/06/13
 * @Description: 
 */

import { ListView } from "../../../component/ui/list/ListView";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { AudioConfig } from "../../../extension/audio/AudioConfig";
import { AudioMgr } from "../../../extension/audio/AudioMgr";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EAttrType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { HeroDynamicModel } from "../HeroDynamicModel";
import { HeroModule } from "../HeroModule";

export interface INewHeroGetViewData {
    code: number;
}

const QualityConfig: { [color: number]: { icon: string, titleBg: string, openEffect: string, effect1: string, effect2: string } } = {
    [4]: {
        icon: 'hero/ui/newHeroGet/hdxwj_img_xiyou',
        titleBg: 'hero/ui/newHeroGet/hdxwj_img_hfzi',
        openEffect: 'hero/ui/spine/ui_hdgx_xiyou/ui_hdgx_xiyou',
        effect1: 'hero/ui/spine/ui_hdxwj_xiyou_01/ui_hdxwj_xiyou_01',
        effect2: 'hero/ui/spine/ui_hdxwj_xiyou_02/ui_hdxwj_xiyou_02',
    },
    [5]: {
        icon: 'hero/ui/newHeroGet/hdxwj_img_jingying',
        titleBg: 'hero/ui/newHeroGet/hdxwj_img_hfcheng',
        openEffect: 'hero/ui/spine/ui_hdgx_jingying/ui_hdgx_jingying',
        effect1: 'hero/ui/spine/ui_hdxwj_jingying_01/ui_hdxwj_jingying_01',
        effect2: 'hero/ui/spine/ui_hdxwj_jingying_02/ui_hdxwj_jingying_02',
    },
    [6]: {
        icon: 'hero/ui/newHeroGet/hdxwj_img_chuanshuo',
        titleBg: 'hero/ui/newHeroGet/hdxwj_img_hfhong',
        openEffect: 'hero/ui/spine/ui_hdgx_chuanshuo/ui_hdgx_chuanshuo',
        effect1: 'hero/ui/spine/ui_hdxwj_chuanshuo_01/ui_hdxwj_chuanshuo_01',
        effect2: 'hero/ui/spine/ui_hdxwj_chuanshuo_02/ui_hdxwj_chuanshuo_02',
    },
}

@RefClass
export class NewHeroGetView extends BasePanel {
    private _titleBg: GameSprite;
    private _heroProfessionImg: GameSprite;
    private _heroName: cc.Label;
    private _heroQualityImg: GameSprite;
    private _heroDynamicModel: HeroDynamicModel;
    private _heroAttrList: ListView;
    private _closeBtn: CommonButtonComponent;
    private _openEffect: GameSpine;
    private _effect1: GameSpine;
    private _effect2: GameSpine;
    private _heroBgImg: GameSprite;
    private _heroRaceGroup: cc.Node;
    private _heroAttrBg: GameSprite;
    private _boxImg: GameSprite;

    private _curQuality: number;

    private _resetTimer: number;

    private get qualityConfig() {
        let config = QualityConfig[this._curQuality];
        if (!config) {
            this.logWarning('没有对应品质配置：', this._curQuality);
            config = QualityConfig[4];
        }
        return config;
    }

    public constructor() {
        super();
        this.skinName = "hero/prefabs/newHeroGetView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._titleBg = this.ResBase.getComponent("titleBg", GameSprite);
        this._heroProfessionImg = this.ResBase.getComponent("heroProfessionImg", GameSprite);
        this._heroName = this.ResBase.getComponent("heroName", cc.Label);
        this._heroQualityImg = this.ResBase.getComponent("heroQualityImg", GameSprite);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._heroAttrList = this.ResBase.getComponent("heroAttrList", ListView);
        this._heroAttrList.setItemComponent(HeroAttrItemComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", CommonButtonComponent);
        this._openEffect = this.ResBase.getComponent("openEffect", GameSpine);
        this._effect1 = this.ResBase.getComponent("effect1", GameSpine);
        this._effect2 = this.ResBase.getComponent("effect2", GameSpine);
        this._heroBgImg = this.ResBase.getComponent("heroBgImg", GameSprite);
        this._heroRaceGroup = this.ResBase.getNode("heroRaceGroup");
        this._heroAttrBg = this.ResBase.getComponent("heroAttrBg", GameSprite);
        this._boxImg = this.ResBase.getComponent("boxImg", GameSprite);
        UIUtils.setNodeRenderAble(this._heroAttrList.node, false);
        UIUtils.setNodeRenderAble(this._heroDynamicModel.node, false);

        // 特殊获取特效
        this._heroDynamicModel.isSpecial = true;
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public initRunData() {
        super.initRunData();
        AudioMgr.Ins.playSound(AudioConfig.UI_GetHero);
    }

    public updateView(arg?: INewHeroGetViewData): void {
        super.updateView(arg);

        let heroCfg = HeroLO.get(arg?.code);
        if (!heroCfg) return;

        this._curQuality = heroCfg.quality;
        let qualityConfig = this.qualityConfig;
        this._titleBg.source = qualityConfig.titleBg;
        this._heroQualityImg.source = qualityConfig.icon;
        this._heroProfessionImg.source = PROFESSION_CONFIG[heroCfg.profession].icon;
        this._heroName.string = HeroModule.Ins.getHeroNameFromLo(heroCfg);
        this._heroDynamicModel.code = heroCfg.code;

        let listData: IHeroAttrItemComponentData[] = [];
        let showAttrTypes = [EAttrType_Battle_Enum.Atk, EAttrType_Battle_Enum.Life, EAttrType_Battle_Enum.Defence, EAttrType_Battle_Enum.Speed];
        (JSON.parse(heroCfg.baseAttr) as number[][]).forEach((attr) => {
            let type = attr[0];
            if (showAttrTypes.indexOf(type) !== -1) {
                listData.push({ type: type, value: attr[1] ?? 0, initValue: 0 });
            }
        });
        this._heroAttrList.dataProvider = listData;

        this._prepareAnim();
        this._playOpenEffect();
    }

    private _prepareAnim(): void {
        this.isClickMaskerToClose = false;
        this._heroBgImg.node.active = false;
        this._heroRaceGroup.active = false;
        this._heroAttrBg.node.active = false;
        this._closeBtn.node.active = false;
        UIUtils.setNodeRenderAble(this._heroAttrList.node, false);
        UIUtils.setNodeRenderAble(this._heroDynamicModel.node, false);
        this._effect1.node.active = false;
        this._effect2.node.active = false;
        this._boxImg.node.opacity = 0;
    }

    private _playOpenEffect(): void {
        let qualityConfig = this.qualityConfig;
        this._openEffect.source = qualityConfig.openEffect;
        this._openEffect.play(this._getAnimName(qualityConfig.openEffect), false, true);
        this._openEffect.setCompleteListener(() => {
            this._doAnim();
        });
        // 防止卡死，2s后开启点击关闭
        this._resetTimer = TimeMgr.Ins.callLater(2, () => {
            this.isClickMaskerToClose = true;
            this._resetTimer = 0;
        })
    }

    private _doAnim(): void {
        let qualityConfig = this.qualityConfig;
        this._effect1.node.active = true;
        this._effect2.node.active = true;
        this._effect1.source = qualityConfig.effect1;

        this._effect1.play(this._getAnimName(qualityConfig.effect1), false, true);
        this._effect2.source = qualityConfig.effect2;
        this._effect2.play(this._getAnimName(qualityConfig.effect2), true, true);

        let modelNode = this._heroDynamicModel.node;
        UIUtils.setNodeRenderAble(modelNode, true);
        cc.Tween.stopAllByTarget(modelNode);
        let originY = 0;
        let upTime = 0.4;
        let downTime = 0.2;
        cc.tween(modelNode)
            .set({ scale: 0, y: originY + this._boxImg.node.y - modelNode.parent.y })
            .to(upTime, { scale: 1, y: originY + 300 })
            .call(() => {

            }).to(downTime, { y: originY })
            .call(() => {
                this._heroDynamicModel.playVoice();
                UIUtils.setNodeRenderAble(this._heroAttrList.node, true);
                this._heroAttrBg.node.active = true;
                this._closeBtn.node.active = true;
                this._heroRaceGroup.active = true;
                this.isClickMaskerToClose = true;
                this._heroBgImg.node.active = true;
                this._clearTimer();
            }).start();

        let boxNode = this._boxImg.node;
        cc.Tween.stopAllByTarget(boxNode);
        cc.tween(boxNode)
            .set({ opacity: 255 })
            .delay(upTime)
            .to(downTime, { opacity: 0 })
            .start();

            this._effect1.setLoadCompletedHandle(() => {
                let bone: sp.spine.Bone = this._effect1.findBone('biaoti_guge2');
                if (bone) bone.active = false;
                bone = this._effect1.findBone('diaodaola');
                if (bone) bone.active = false;
            })
    }

    private _getAnimName(source: string): string {
        let strs = source.split('/');
        return strs[strs.length - 1];
    }

    private _clearTimer(): void {
        if (this._resetTimer) {
            TimeMgr.Ins.remove(this._resetTimer);
            this._resetTimer = 0;
        }
    }

    protected onClose() {
        super.onClose();
        this._clearTimer();
    }
}