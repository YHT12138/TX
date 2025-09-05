/*
 * @Author: yg
 * @Date: 2022/09/05
 * @Description: 新皮肤获得界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroDermaLO } from "../../../config/HeroDermaLO";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";

export interface INewHeroSkinGetPanelData {
    heroCode: number;
    avatarCode: number;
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
    [7]: {
        icon: 'hero/ui/newHeroGet/hdxwj_img_chuanshuo',
        titleBg: 'hero/ui/newHeroGet/hdxwj_img_hfhong',
        openEffect: 'hero/ui/spine/ui_hdgx_chuanshuo/ui_hdgx_chuanshuo',
        effect1: 'hero/ui/spine/ui_hdxwj_chuanqi_01/ui_hdxwj_chuanqi_01',
        effect2: 'hero/ui/spine/ui_hdxwj_chuanqi_02/ui_hdxwj_chuanqi_02',
    },
}

@RefClass
export class NewHeroSkinGetPanel extends BasePanel {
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
        this.skinName = "heroDerma/prefabs/newHeroSkinGetPanel";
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
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: INewHeroSkinGetPanelData): void {
        super.updateView(arg);
        let heroCfg = HeroLO.get(arg?.heroCode);
        let avaCfg = AvatarLO.get(arg?.avatarCode);
        if (!heroCfg || !avaCfg) return;

        this._curQuality = avaCfg.dermaColor;
        let qualityConfig = this.qualityConfig;
        this._titleBg.source = qualityConfig.titleBg;
        this._heroQualityImg.source = qualityConfig.icon;
        this._heroProfessionImg.source = PROFESSION_CONFIG[heroCfg.profession].icon;
        this._heroName.string = avaCfg.name;
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, heroCfg.code) as HeroDataLoader;
        loader.showAvatar = avaCfg.code;
        this._heroDynamicModel.model = loader.model;

        let listData: IHeroAttrItemComponentData[] = [];
        let dermaCfg = HeroDermaLO.get(avaCfg.code);
        (JSON.parse(dermaCfg?.attr) as number[][]).forEach((attr) => {
            listData.push({ type: attr[0], value: attr[1] });
        })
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
        this._effect1.setLoadCompletedHandle(() => {
            let bone: sp.spine.Bone = this._effect1.findBone('biaoti_guge');
            if (bone) bone.active = false;
            bone = this._effect1.findBone('diaodaola');
            if (bone) bone.active = false;
        })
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