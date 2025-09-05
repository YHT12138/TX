import { BaseItem } from "../../component/ui/item/BaseItem";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../config/ConstLO";
import { HeroArtifactLO } from "../../config/HeroArtifactLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel"
import { RefClass } from "../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C, Magical_GameDef_S2C, SClientRewardPreview_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroArtifactProxy } from "../../proxy/proxy/HeroArtifactProxy";
import { MagicalProxy } from "../../proxy/proxy/MagicalProxy";
import { ColorCostBtnComponent } from "../common/component/ColorCostBtnComponent";
import { ResourceBarComponent } from "../common/component/ResourceBarComponent";
import { IEntityData } from "../common/entites/base/IEntityData";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../common/entites/loader/HeroArtifactDataLoader";
import { MagicalDataLoader } from "../common/entites/loader/MagicalDataLoader";
import { HeroArtifactModule } from "../hero_artifact/HeroArtifactModule";
import { ToyDetailView } from "../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../hero_artifact/toySystem/ToyItemComp";
import { HeroArtifactEventType } from "../hero_artifact/types/HeroArtifactEventType";
import { MagicalModule } from "../magical/MagicalModule";
import { MagicalModuleEventType } from "../magical/types/MagicalModuleEventType";
import { IMagicalDetailPanelData, MagicalDetailPanel } from "../magical/views/MagicalDetailPanel";
import { IToyTransformSelectViewItemData } from "./items/ToyTransformSelectViewItem";
import { ToyTransformResetSelectView } from "./ToyTransformResetSelectView";


@RefClass
export class ToyTransformResetView extends BasePanel {
    private _spriteSelectAdd: cc.Node;

    private _spriteSelect: cc.Node;


    private _content: ScrollerListComponent<IEntityData>;

    private _btnClose: GameButton;

    private _clickNode: cc.Node;
    private _spriteToy: GameSprite;

    private _empty: cc.Node;
    private _resourceBar: ResourceBarComponent;
    private _ColorCostBtn: ColorCostBtnComponent;
    private _spine: GameSpine;


    private _curTransform: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C = undefined
    private _tween: cc.Tween = undefined
    private _rewardData = []
    public init(root: cc.Node): void {
        super.init(root)

        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(BaseItem)

        this._btnClose = this.ResBase.getComponent("btnClose", GameButton);
        this._clickNode = this.ResBase.getNode("clickNode");
        this._spriteSelectAdd = this.ResBase.getNode("spriteSelectAdd");
        this._spriteToy = this.ResBase.getComponent("spriteToy", GameSprite);
        this._empty = this.ResBase.getNode("empty");
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this._ColorCostBtn = this.ResBase.getComponent("ColorCostBtn", ColorCostBtnComponent);
        this._spine = this.ResBase.getComponent("spine", GameSpine);
        this._spriteSelect = this.ResBase.getNode("spriteSelect");
    }

    constructor() {
        super()
        this.skinName = 'toyTransform/prefabs/toyTransformResetView'
    }

    public initRunData(args?: any): void {
        this._curTransform = undefined
        this._spine.node.active = false
        this._content.node.parent.parent.active = false
        this._rewardData = []
        this.updateMiddleIcon()
        this.updateRewList()
        this.updateCost()
        this.updateBtn()
    }

    updateCost() {
        let cost: number[][] = [];
        if (this._curTransform instanceof Magical_GameDef_S2C) {
            cost = JSON.parse(ConstLO.get('MagicalReformRollBackCosts').constValue)
        } else {
            cost = JSON.parse(ConstLO.get('HeroArtifactRollbackCosts').constValue)
        }
        let type = cost[0][0]
        let code = cost[0][1]
        let lst = [
            [type, code]
        ];
        this._resourceBar.setData({
            data: lst,
            gap: 35
        });
    }

    updateBtn() {
        let cost: number[][] = [];
        if (this._curTransform instanceof Magical_GameDef_S2C) {
            cost = JSON.parse(ConstLO.get('MagicalReformRollBackCosts').constValue)
        } else {
            cost = JSON.parse(ConstLO.get('HeroArtifactRollbackCosts').constValue)
        }
        let type = cost[0][0]
        let code = cost[0][1]
        let num = cost[0][2]

        if (!this._curTransform) {
            num = 0
        }
        let data: IEntityData = {
            type: type,
            code: code,
            num: num
        }
        this._ColorCostBtn.cost = data
        this._ColorCostBtn.string = i18n('重置')
    }

    //显示当前奖励
    updateRewList() {
        if (this._rewardData && this._rewardData.length > 0) {
            this._empty.opacity = 0
            this._content.node.parent.parent.active = true
            this._content.dataProvider = this._rewardData
        }
        else {
            this._content.node.parent.parent.active = false

            this._empty.opacity = 255
        }
    }

    updateMiddleIcon() {
        this.stopTween()
        if (this._curTransform) {
            this._ColorCostBtn.node.active = true
            this._spriteSelect.active = true
            this._spriteSelectAdd.opacity = 0
            let data: IEntityData = {
                type: this._curTransform instanceof HeroArtifact_GameDef_S2C ? EEntityType_Common_Enum.EEntityTypeHeroArtifact : EEntityType_Common_Enum.EEntityTypeMagical,
                code: this._curTransform.code,
                uuid: this._curTransform.uuid
            }
            let loader = EntityDataLoader.Ins.getDataLoader(data) as MagicalDataLoader | HeroArtifactDataLoader;

            this._spriteToy.source = loader.icon2;
            this._spriteToy.node.opacity = 255
            let oriY = this._spriteToy.node.y
            this._tween = cc.tween(this._spriteToy.node)
                .to(1, { y: oriY + 30 })
                .to(1, { y: oriY })
                .union()
                .repeatForever()
                .start()
        }
        else {
            this._ColorCostBtn.node.active = false
            this._spriteSelect.active = false
            this._spriteToy.node.opacity = 0
            this._spriteSelectAdd.opacity = 255
            let showAnim = false;
            let artifactList = HeroArtifactModule.Ins.artifactList;
            for (let i = 0; i < artifactList.length; i++) {
                let info = artifactList.get(i);
                if (info.level > 0 && !info.heroUuid) {
                    showAnim = true;
                    break;
                }
            }
            if (!showAnim) {
                let allMagical = MagicalModule.Ins.uuid2MagicalMap;
                for (let i = 0; i < allMagical.length; i++) {
                    let info = allMagical.getValueByIndex(i);
                    let level = info.reformLevel ?? 0;
                    if (level > 0 && !info.heroUuid) {
                        showAnim = true;
                        break;
                    }
                }
            }

            if (showAnim) {
                this._tween = cc.tween(this._spriteSelectAdd)
                    .to(1, { opacity: 255 })
                    .to(1, { opacity: 0 })
                    .union()
                    .repeatForever()
                    .start()
            }
        }
    }

    stopTween() {
        if (this._tween) {
            this._tween.stop();
            this._tween = undefined
        }
    }

    sureReset() {
        if (!this._curTransform) {
            PopMgr.Ins.show(i18n('请选择物品'))
            return
        }
        // EntityDataLoader.Ins.checkEnough(costs, false)
        let cost = this._ColorCostBtn.cost

        let loader = EntityDataLoader.Ins.getDataLoader(cost)

        if (loader.hasNum >= cost.num) {
            this.playSpine()
        }
        else {
            PopMgr.Ins.show(i18n`${loader.name}不足`)
        }

    }


    addEvents() {

        this._clickNode.on(cc.Node.EventType.TOUCH_END, this.oepnSelctView, this)
        this._ColorCostBtn.addListener(BtnEventType.OnTouchEnd, this.sureReset, this)

        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyResetPre, this.preFunCallBack, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyResetSuccsee, this.initRunData, this)

        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformResetPreview, this.preFunCallBack, this);
        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalTransformReset, this.initRunData, this);
    }

    removeEvents() {

        this._clickNode.off(cc.Node.EventType.TOUCH_END, this.oepnSelctView, this)
        this._ColorCostBtn.removeListener(BtnEventType.OnTouchEnd, this.sureReset, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyResetPre, this.preFunCallBack, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyResetSuccsee, this.initRunData, this)

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformResetPreview, this.preFunCallBack, this);
        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalTransformReset, this.initRunData, this);

        this._spine.node.active = false
        this._spine.setCompleteListener(null)
        this._curTransform = undefined
    }

    playSpine() {
        this._spine.node.active = true;
        this._spine.play('ui_chongwugaizao_ruchong_1_01', false, true)
        this._spine.timeScale = 1.4
        this._spine.setCompleteListener(() => {
            this._spine.node.active = false
            this._spine.setCompleteListener(null)
            if (this._curTransform instanceof Magical_GameDef_S2C) {
                MagicalProxy.Ins.RollbackMagicalReformRequest({ uuid: this._curTransform.uuid });
            } else {
                HeroArtifactProxy.Ins.HeroArtifactRollbackRequest({ uuid: this._curTransform.uuid })
            }
        })
    }

    oepnSelctView() {
        let list = this.getList();
        if (this._curTransform) {
            if (list.toy.length == 0 && list.magical.length == 0) {
                PopMgr.Ins.show(i18n('当前无可以切换的物品'))
                return
            }
            UIMgr.Ins.open(ToyTransformResetSelectView, UILayerType.View, list)
        } else {
            if (list.toy.length == 0 && list.magical.length == 0) {
                PopMgr.Ins.show(i18n('当前无可以重置的物品'))
                return
            }
            UIMgr.Ins.open(ToyTransformResetSelectView, UILayerType.View, list)
        }
    }

    getList(): { toy: IToyTransformSelectViewItemData[], magical: IToyTransformSelectViewItemData[] } {
        let toyDataList: IToyTransformSelectViewItemData[] = [];
        let configToy = HeroArtifactLO.store;
        let artifactList = HeroArtifactModule.Ins.artifactList;
        artifactList.forEach((value) => {
            // if (!HeroArtifactModule.Ins.isArtifactBaptizeEmpty(value)) {
            //     return
            // }
            if (value.level || value.sectionLevel) {
                if (this._curTransform && this._curTransform.uuid == value.uuid) {
                    return
                }
                let config = configToy.getValue(value.code)
                let data: IToyTransformSelectViewItemData = {
                    toyInfo: value,
                    isShowOnPosImg: true,
                    cb: this._onClickCallback.bind(this),
                    color: config.color,
                    haveHero: value.heroUuid ? 1 : 0,
                    canSelect: true
                }
                toyDataList.push(data)
            }
        })
        if (toyDataList.length > 1) {
            //上阵未上阵>品质>星级>改造等级
            toyDataList.sort((a: IToyTransformSelectViewItemData, b: IToyTransformSelectViewItemData) => {
                if (a.toyInfo.heroUuid && !b.toyInfo.heroUuid) {
                    return 1
                }
                if (!a.toyInfo.heroUuid && b.toyInfo.heroUuid) {
                    return -1
                }

                if (a.color != b.color) {
                    return b.color - a.color
                }

                if (a.toyInfo.sectionLevel != b.toyInfo.sectionLevel) {
                    return b.toyInfo.sectionLevel - a.toyInfo.sectionLevel
                }

                return b.toyInfo.level - a.toyInfo.level
            })
        }

        let magicalDataList: IToyTransformSelectViewItemData[] = [];
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            if (uuid == this._curTransform?.uuid) return;
            let level = magical.reformLevel ?? 0;
            if (level < 1) return;

            let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeMagical, code: magical.code, uuid: magical.uuid });
            let data: IToyTransformSelectViewItemData = {
                magicalInfo: magical,
                isShowOnPosImg: true,
                cb: this._onClickCallback.bind(this),
                color: loader.color,
                haveHero: magical.heroUuid ? 1 : 0,
                canSelect: true
            }
            magicalDataList.push(data);
        })
        magicalDataList.sort((a: IToyTransformSelectViewItemData, b: IToyTransformSelectViewItemData) => {
            if (a.magicalInfo.heroUuid && !b.magicalInfo.heroUuid) {
                return 1
            }
            if (!a.magicalInfo.heroUuid && b.magicalInfo.heroUuid) {
                return -1
            }

            if (a.color != b.color) {
                return b.color - a.color
            }

            if (a.magicalInfo.reformStar != b.magicalInfo.reformStar) {
                return b.magicalInfo.reformStar - a.magicalInfo.reformStar
            }

            if (a.magicalInfo.reformSection != b.magicalInfo.reformSection) {
                return b.magicalInfo.reformSection - a.magicalInfo.reformSection
            }

            return (b.magicalInfo.reformLevel ?? 0) - (a.magicalInfo.reformLevel ?? 0)
        })

        return { toy: toyDataList, magical: magicalDataList };
    }


    private _onClickCallback(transformInfo: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C, itemIndex: number, fakeUuid?: string) {
        if (transformInfo instanceof HeroArtifact_GameDef_S2C) {
            if (transformInfo.heroUuid) {
                PopMgr.Ins.show(i18n('已穿戴的风物志不可进行重置'))
                return
            } else {
                let config = HeroArtifactLO.store[transformInfo.code];

                let data: ToyItemData = {
                    baseItemData: {
                        type: EEntityType_Common_Enum.EEntityTypeHeroArtifact,
                        code: transformInfo.code,
                        uuid: transformInfo.uuid
                    },
                    heroUUid: transformInfo.heroUuid,
                    toyInfo: transformInfo,

                    starLevel: config.sectionLevel,
                    color: config.color,
                    name: config.name,

                    isShowSelfBtn: true,
                    cb: this.selectFun.bind(this)
                }
                UIMgr.Ins.open(ToyDetailView, UILayerType.View, data)
            }
        } else {
            if (transformInfo.heroUuid) {
                PopMgr.Ins.show(i18n('已穿戴的武器不可进行重置'));
                return;
            }
            let param: IMagicalDetailPanelData = {
                myMagicalUuid: transformInfo.uuid,
                justShowSelectBtn: true,
                selectBtnCB: this.selectFun.bind(this)
            }
            UIMgr.Ins.open(MagicalDetailPanel, UILayerType.View, param);
        }
    }


    selectFun(transformInfo: HeroArtifact_GameDef_S2C | Magical_GameDef_S2C) {
        //预览请求
        this._curTransform = transformInfo
        if (transformInfo instanceof HeroArtifact_GameDef_S2C) {
            HeroArtifactProxy.Ins.HeroArtifactRollbackPreviewRequest({ uuid: transformInfo.uuid })
        } else {
            MagicalProxy.Ins.RollbackMagicalReformPreviewRequest({ uuid: transformInfo.uuid });
        }
    }

    //预览回调
    preFunCallBack(args, args1) {

        let info: SClientRewardPreview_GameDef_S2C = args1[0]
        this._rewardData = []

        info.rewards.forEach((value) => {
            let data: IEntityData = {
                type: value.type,
                code: value.code,
                num: value.num
            }
            this._rewardData.push(data)
        })
        UIMgr.Ins.close(ToyTransformResetSelectView);
        this.updateMiddleIcon()
        this.updateRewList();
        // this.updateCost()
        this.updateBtn()
    }
}