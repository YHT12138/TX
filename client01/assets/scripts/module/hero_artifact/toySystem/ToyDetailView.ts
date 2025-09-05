import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroArtifactBaptizeLO } from "../../../config/HeroArtifactBaptizeLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { HeroArtifactSectionLO } from "../../../config/HeroArtifactSectionLO";
import { HeroLO } from "../../../config/HeroLO";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { COLOR_2_FONT_COLOR, BTN_COLOR, ATTR_CONFIG, COLOR_CONFIG } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { UnlockMgr } from "../../../core/utils/UnlockMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum, MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactBaptizeR_HeroArtifact_S2C } from "../../../proxy/proto/HeroArtifactProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { BattleFormationModuleEventType } from "../../battleFormation/types/BattleFormationModuleEventType";
import { CommonModule } from "../../common/CommonModule";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { HeroModule } from "../../hero/HeroModule";
import { ToyTransformUtil } from "../../toyTransform/utils/ToyTransformUtil";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { ToyBaptizeEntrance } from "./ToyBaptizeEntrance";
import { ToyDetailPropertyData } from "./ToyDetailPropertyComp";
import { ToyItemData } from "./ToyItemComp";
import { ToyUpStarView } from "./ToyUpStarView";


@RefClass
export class ToyDetailView extends BasePanel {

    private _toyName: cc.Label;
    private _mainList: ScrollerListComponent<any>;
    private _specialList: ScrollerListComponent<any>;
    private _skillItem: SkillItemComponent;
    private _btnUpStar: GameButton;
    private _btnSelf: GameButton;
    private _btnWear: GameButton;
    private _upStarRed: cc.Node;
    private _desc: cc.Label;
    private _data: ToyItemData = null
    private _wearName: cc.Label;
    private _specialProperty: cc.Node;
    private _skillNode: cc.Node;
    private _toyFight: cc.Label;
    private _mainProperty: cc.Node;
    private _specialNameNode: cc.Node;
    private _specialNameNode1: cc.Node;
    private _specialName: cc.Label;
    private _skillIntroduce: cc.Label;
    private _skillNames: cc.Label;
    private _specialView: cc.Node;
    private _base_item_plus: BaseItem;
    private _heroNode: cc.Node;
    private _heroIcon: GameSprite;
    private _btnNode: cc.Node;
    private _btnNodeLayout: cc.Layout;
    // private _btnBuyActview122: GameButton;

    private _transformNode: cc.Node;
    private _transformList: ListView;
    private _transformLevel: GameLabel;

    private _baptizeProperty: cc.Node;
    private _baptizeList: ListView;
    private _btnBaptize: CommonButtonComponent;
    private _baptizeRed: GameSprite;
    private _baptizeLockTips: GameLabel;

    protected init(root: cc.Node): void {
        root.scale = 0.86;
        super.init(root)
        this._toyName = this.ResBase.getComponent("toyName", cc.Label);
        this._mainList = this.ResBase.getComponent("mainList", ScrollerListComponent);
        this._specialList = this.ResBase.getComponent("specialList", ScrollerListComponent);
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._skillNames = this.ResBase.getComponent("skillNames", cc.Label);
        this._skillIntroduce = this.ResBase.getComponent("skillIntroduce", cc.Label);
        this._btnUpStar = this.ResBase.getComponent("btnUpStar", GameButton);
        this._btnSelf = this.ResBase.getComponent("btnSelf", GameButton);
        this._btnWear = this.ResBase.getComponent("btnWear", GameButton);
        this._upStarRed = this.ResBase.getNode("upStarRed");
        this._desc = this.ResBase.getComponent("desc", cc.Label);
        this._wearName = this.ResBase.getComponent("wearName", cc.Label);
        this._specialName = this.ResBase.getComponent("specialName", cc.Label);
        this._specialProperty = this.ResBase.getNode("specialProperty");
        this._skillNode = this.ResBase.getNode("skillNode");
        this._mainProperty = this.ResBase.getNode("mainProperty");
        this._toyFight = this.ResBase.getComponent("toyFight", cc.Label);
        this._specialNameNode = this.ResBase.getNode("specialNameNode");
        this._specialNameNode1 = this.ResBase.getNode("specialNameNode1");
        this._btnNode = this.ResBase.getNode("btnNode");
        this._btnNodeLayout = this.ResBase.getComponent("btnNode", cc.Layout);
        this._specialView = this.ResBase.getNode("specialView");
        this._base_item_plus = this.ResBase.getComponent("base_item_plus", BaseItem);

        //this._btnBuyActview122 = this.ResBase.getComponent("btnBuyActview122", GameButton);
        this._heroNode = this.ResBase.getNode("heroNode");
        this._heroIcon = this.ResBase.getComponent("heroIcon", GameSprite);

        this._transformNode = this.ResBase.getNode("transformProperty");
        this._transformList = this.ResBase.getComponent("transformList", ListView);
        this._transformLevel = this.ResBase.getComponent("transformLevel", GameLabel);

        this._baptizeProperty = this.ResBase.getNode("baptizeProperty");
        this._baptizeList = this.ResBase.getComponent("baptizeList", ListView);
        this._btnBaptize = this.ResBase.getComponent("btnBaptize", CommonButtonComponent);
        this._baptizeRed = this.ResBase.getComponent("baptizeRed", GameSprite);
        this._baptizeLockTips = this.ResBase.getComponent("baptizeLockTips", GameLabel);
    }

    constructor() {
        super()
        this.skinName = 'toyMain/prefabs/view/toyDetailView'
    }

    public initRunData(args?: ToyItemData): void {
        this._data = args
        this.updateBaseInfo();
        this.updateBtn();
        this.updateProperty()

        // this.darkAlpha = args.isBlack ? 0 : 0.75

        this.darkAlpha = args.blackNum ? args.blackNum : 0.75

        this.updateToyHero()

    }

    /**显示被哪个英雄穿戴 */
    updateToyHero() {

        if (this._data?.toyInfo?.heroUuid && !this._data.teamId) {
            let myHero = HeroModule.Ins.getHero(this._data.toyInfo.heroUuid);
            if (myHero) {
                this._heroNode.opacity = 255
                let heroConfig = HeroLO.get(myHero.code)
                let icon = AvatarLO.get(heroConfig.avatarCode).avatar2
                this._heroIcon.source = ResPathUtils.getShuzhiPath(icon)
                // this._heroIcon.scale=0.7
            } else {
                this._heroNode.opacity = 0
            }
        }
        else {
            this._heroNode.opacity = 0
        }



    }



    /**基础信息更新 */
    updateBaseInfo() {
        //名字技能介绍什么的都是不会变的
        let code = this._data.isHandBook ? this._data.toyCode : this._data.toyInfo.code
        //console.log(code)
        let config = HeroArtifactLO.get(code);
        this._toyName.string = config.name;
        this._toyName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[config.color]);
        //描述
        this._desc.string = config.desc

        this._toyFight.string = COLOR_CONFIG[config.color].qualityName;
        this._base_item_plus.data = { code: code, type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, originData: this._data.toyInfo }
        this._base_item_plus.isShowNumLabel = false;
        this._base_item_plus.isShowLevelLabel = false;
    }

    /**升星，穿戴，卸下按钮 */
    updateBtn() {
        if (this._data.isUnShowBtn) {
            this._btnNode.active = false
            return
        }
        this._btnNode.active = true


        //穿戴按钮
        if (this._data.isUnShowWear) {
            this._btnWear.node.active = false
        }
        else {
            this._btnWear.node.active = true
            //按钮显示要判断是穿戴还是卸下
            let heroUUid = this._data.heroUUid;
            if (this._data.teamId) {
                // 多队伍英雄
                let teamToy = BattleFormationModule.Ins.getTeamArtifacrt(this._data.teamId, this._data.toyInfo.uuid, this._data.heroUUid);
                this._wearName.string = teamToy ? i18n('卸 下') : i18n('佩 戴');
            } else {
                let toyHeroUUid = this._data.toyInfo.heroUuid
                if (heroUUid) {
                    this._wearName.string = heroUUid == toyHeroUUid ? i18n('卸 下') : i18n('佩 戴')
                }
                else {
                    // 说明是仓库，直接跳到装备界面
                    this._wearName.string = i18n('佩 戴')
                }
            }
        }




        // this._btnNode.active = this._data.isUnShowBtn ? false : true
        // if (this._data.isUnShowBtn) return
        // this._btnWear.node.active = this._data.isUnShowWear ? false : true
        // if (!this._data.isUnShowWear) {

        // }

        //升星按钮
        let config = HeroArtifactLO.get(this._data.toyInfo.code);
        //满星和穿参数控制不显示升星按钮
        if (config.nextCode == 0 || !this._data.isShowUpStar) {
            this._btnUpStar.node.active = false
        }
        else {
            this._btnUpStar.node.active = true

            if (HeroArtifactModule.Ins.isArtifactCanUpStar(this._data.toyInfo)) {
                this._upStarRed.active = true;
            }
            else {
                this._upStarRed.active = false;
            }
        }

        // 洗练按钮
        if (!this._data.isNotShowBaptize && HeroArtifactModule.Ins.isArtifactCanBaptize(this._data.toyInfo.uuid)) {
            this._btnBaptize.node.active = true;
            let ret = UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactBaptize, false);
            if (!ret.allow) {
                this._baptizeLockTips.node.active = true;
                this._baptizeLockTips.string = ret.ext?.tips ?? '';
                this._btnBaptize.color = BTN_COLOR.BAG_YELLOW;
            } else {
                this._baptizeLockTips.node.active = false;
                this._btnBaptize.color = BTN_COLOR.BAG_YELLOW;
            }
            this._baptizeRed.node.active = ret.allow && HeroArtifactModule.Ins.needShowToyBaptizeUnlockRed > 0;
            if (!this._baptizeRed.node.active) {
                this._baptizeRed.node.active = HeroArtifactModule.Ins.checkToyCanBatizeUpLevel(this._data.toyInfo.uuid);
            }

        } else {
            this._btnBaptize.node.active = false;
        }


        if (this._btnWear.node.active == false && this._btnUpStar.node.active == false && !this._btnBaptize.node.active) {
            this._btnNode.active = false
        }


        // 如果有自定义的按钮则其他一律不显示
        if (this._data.isShowSelfBtn) {
            this._btnNode.active = true
            this._btnUpStar.node.active = this._btnWear.node.active = this._btnBaptize.node.active = false;
            this._btnSelf.node.active = true;
        }
        else {
            this._btnSelf.node.active = false;
        }

        this._updateBtnNodeLayout();
    }

    private _updateBtnNodeLayout(): void {
        if (this._btnNodeLayout) {
            let activeNum = 0;
            this._btnNode.children.forEach((node) => {
                if (node.active) activeNum++;
            })
            this._btnNodeLayout.spacingX = activeNum < 3 ? 80 : 10;
        }
    }


    updateProperty() {
        //主属性
        let toyInfo: HeroArtifact_GameDef_S2C = this._data.toyInfo
        let code = this._data.isHandBook ? this._data.toyCode : this._data.toyInfo.code
        let config = HeroArtifactLO.get(code);
        let attr = JSON.parse(config.baseAttr);
        let exAttrDesc = JSON.parse(config.exSkillDesc)
        let exType = config.exType
        //存在(提前拿出，专属存在就放在专属里面，专属不存在就放在主属性里面
        let exAttrDescList = []
        if (exAttrDesc.length > 0) {
            exAttrDesc.forEach((value, index) => {
                let name = value[0];
                let num = value[1];
                //let typeConfig = ATTR_CONFIG[type]
                let data: ToyDetailPropertyData = {
                    lbName: name,
                    lbCurNUm: num,
                    //icon: icon
                }
                exAttrDescList.push(data)
            })
        }

        let mainList = []
        attr.forEach((value) => {
            let type = value[0]
            //数值
            let num = GeneralConfig.getAttrValueStr(type, value[1], 0);
            //图标
            let typeConfig = ATTR_CONFIG[type]
            let name = typeConfig?.name ? i18n(typeConfig?.name) : i18n('无配置')
            let data: ToyDetailPropertyData = {
                lbName: name,
                lbCurNUm: num,
                icon: typeConfig.icon3
            }
            mainList.push(data)
        })

        if (exType == 0) {
            //说明没有，加到主属性里面
            mainList = mainList.concat(exAttrDescList);
            //进来这里就直接置空这个
            exAttrDescList = []

        }

        this._mainList.dataProvider = mainList;

        // 改造属性
        this._transformNode.active = false;
        if (this._data?.toyInfo?.level > 0) { // 可以改造且已经改造过
            this._transformNode.active = true;

            this._transformLevel.string = `Lv.${this._data.toyInfo.level}`;
            let attrList: number[][] = [];
            let info_toy = ToyTransformUtil._getUpGradeConfig(this._data.toyInfo, false)
            if (info_toy) {
                let transformAttr = JSON.parse(info_toy.attr);
                for (let i = 0; i < transformAttr.length; i++) {
                    let value = transformAttr[i][1];
                    if (value > 0) {
                        attrList.push(transformAttr[i]);
                    }
                }
            }



            if (this._data.toyInfo.sectionLevel > 0) { // 已经突破过
                let breakAttr = JSON.parse(ToyTransformUtil._getUpSectionConfig(this._data.toyInfo, false).attr);

                for (let i = 0; i < breakAttr.length; i++) {
                    let config = breakAttr[i];
                    let type = config[0];
                    let value = config[1];
                    if (value > 0) {
                        let check = false;
                        for (let j = 0; j < attrList.length; j++) {
                            if (attrList[j][0] == type) {
                                attrList[j][1] += value;
                                check = true;
                            }
                        }
                        if (!check) {
                            attrList.push(config);
                        }
                    }
                }
            }

            let transformAttrDataList: ToyDetailPropertyData[] = [];
            for (let i = 0; i < attrList.length; i++) {
                let type = attrList[i][0];
                let value = attrList[i][1];

                let data: ToyDetailPropertyData = {
                    lbName: GeneralConfig.getAttrName(type),
                    lbCurNUm: GeneralConfig.getAttrValueStr(type, value, 0)
                }
                transformAttrDataList.push(data);
            }

            this._transformList.dataProvider = transformAttrDataList

            this._transformNode.active = transformAttrDataList.length > 0;
        }

        // 洗练属性
        this._updateBaptizeProperty();

        //专属英雄
        let isActive = false
        if (exType != 0) {
            let hero: HeroLO = null
            let allInfo = HeroLO.store.getValues();
            for (let i = 0; i < allInfo.length; i++) {
                let info = allInfo[i];
                if (info.subType == exType) {
                    hero = info
                    break
                }
            }
            this._specialName.string = AvatarLO.get(hero.avatarCode).name
            this._specialProperty.active = true;
            if (toyInfo) {
                let wearHeroUuid: string;
                if (this._data.teamId) {
                    let teamToy = BattleFormationModule.Ins.getTeamArtifacrt(this._data.teamId, this._data.toyInfo.uuid, this._data.heroUUid);
                    if (teamToy) {
                        wearHeroUuid = this._data.heroUUid;
                    }
                } else {
                    wearHeroUuid = toyInfo?.heroUuid;
                }
                if (wearHeroUuid) {
                    let myHero = HeroModule.Ins.getHero(wearHeroUuid)
                    let heroCode = myHero ? myHero.code : this._data.otherPlayerHeroCode;
                    if (heroCode && HeroLO.get(heroCode)?.subType == hero.subType) {
                        isActive = true
                    }
                }
            }
        } else {
            this._specialProperty.active = false
        }

        //通用技能
        if (exType == 0) {
            if (this._data.teamId) {
                let teamToy = BattleFormationModule.Ins.getTeamArtifacrt(this._data.teamId, this._data.toyInfo.uuid, this._data.heroUUid);
                isActive = !!teamToy;
            } else {
                if (toyInfo && toyInfo.heroUuid) {
                    isActive = true
                }
            }
        }


        if (this._data.isHandBook) isActive = true

        //专属属性
        let exAttr: [] = JSON.parse(config.exAttr)

        if (exAttr.length > 0) {
            let exList = []
            // let color = isActive ? '#F2E07D' : '#898989'

            exAttr.forEach((value) => {
                let type = value[0];
                let num = GeneralConfig.getAttrValueStr(type, value[1], 0);
                //图标
                let icon = ATTR_CONFIG[type].icon;
                //名字
                let name = i18n(ATTR_CONFIG[type].name)
                let data: ToyDetailPropertyData = {
                    lbName: name,
                    lbCurNUm: num,
                    icon: icon,
                    // lbColor: color
                }
                exList.push(data);
            })
            exList = exList.concat(exAttrDescList)

            this._specialList.node.height = (exList.length) * 40
            this._specialView.height = (exList.length) * 40

            this._specialList.dataProvider = exList

            this._specialList.node.active = true
        }
        else {
            this._specialList.node.active = false
        }


        //专属技能(存在而且exAttrDesc不存在)
        let exSkill: [] = JSON.parse(config.exSkill)

        if (exSkill.length > 0 && exAttrDesc.length == 0) {

            let code = 0;
            this._skillNode.active = true
            exSkill.forEach((value, index) => {
                let skill = SkillBaseLO.get(value)
                if (!skill) {
                    console.warn(`技能表中无${value}`)
                    this._skillNode.active = false

                    return
                }

                code = value;
            })

            // 优先显示改造后的专属技能
            for (let i = 0; i < HeroArtifactSectionLO.store.length; i++) {
                let config = HeroArtifactSectionLO.store[i];
                if (config.code == this._data?.toyInfo?.code) {
                    if (config.id <= this._data.toyInfo.sectionLevel) {
                        let exSkillConfig = JSON.parse(config.exSkill);
                        let exSkill = exSkillConfig[0];
                        if (exSkill) {
                            code = exSkill;
                        }
                    }
                }
            }

            let skill = SkillBaseLO.get(code)
            this._skillNames.string = skill.name;
            this._skillIntroduce.string = skill.desc
            this._skillItem.data = { code: code, unlock: isActive, showSkillType: false }
        }
        else {
            this._skillNode.active = false
        }






        if (isActive || this._data.isHandBook) {
            this._specialNameNode.color = (new cc.Color()).fromHEX('#C5A761')
            this._specialNameNode1.color = (new cc.Color()).fromHEX('#CCBFA3')
            this._specialName.node.color = (new cc.Color()).fromHEX('#CCBFA3')
            this._skillNames.node.color = (new cc.Color()).fromHEX('#CE6FFF')
            this._skillIntroduce.node.color = (new cc.Color()).fromHEX('#E0E0E0')


        }
        else {
            this._specialNameNode.color = (new cc.Color()).fromHEX('#C5A761')
            this._specialNameNode1.color = (new cc.Color()).fromHEX('#CCBFA3')
            this._specialName.node.color = (new cc.Color()).fromHEX('#CCBFA3')
            this._skillIntroduce.node.color = (new cc.Color()).fromHEX('#CE6FFF')
            this._skillNames.node.color = (new cc.Color()).fromHEX('#E0E0E0')
        }

    }

    private _updateBaptizeProperty(): void {
        let toyInfo = this._data?.toyInfo;
        if (!toyInfo?.baptizeAttr?.length) {
            this._baptizeProperty.active = false;
            return;
        }

        this._baptizeProperty.active = true;
        let listData: ToyDetailPropertyData[] = [];
        toyInfo.baptizeAttr.foreach((slotId, info) => {
            let attrId = info.attrCode;
            let cfg = HeroArtifactBaptizeLO.get(attrId);
            let color = cfg?.attrQuality;
            let attrType = cfg?.attrType;
            let attrValue = info.attrValue ?? 0;


            let colorStr = COLOR_2_FONT_COLOR[color] ?? '#ffffff'

            if (cfg.attrQuality == 7) {
                colorStr = '#f5ff56'
            }


            listData.push({
                lbName: cfg ? GeneralConfig.getAttrName(attrType) : `error:${attrId}`,
                lbCurNUm: cfg ? GeneralConfig.getAttrValueStr(attrType, attrValue) : '',
                lbColor: colorStr,
                // @ts-ignore
                slotId: slotId,
            })
        })
        // @ts-ignore
        listData.sort((a, b) => a.slotId - b.slotId);
        this._baptizeList.dataProvider = listData;
    }


    protected addEvents(): void {
        this._btnWear.addListener(BtnEventType.OnTouchTap, this.onWearBtnTap, this)
        this._btnSelf.addListener(BtnEventType.OnTouchTap, this.onClickSelfBtn, this)
        this._btnUpStar.addListener(BtnEventType.OnTouchTap, this.onUpStarBtnTap, this)
        this._btnBaptize.addListener(BtnEventType.OnTouchTap, this._onClickBaptizeBtn, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyPutOnAndDown, this.toyPutOnAndDownCallback, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyUpStar, this.toyUpStarCallback, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this)



    }
    protected removeEvents(): void {
        this._btnWear.removeListener(BtnEventType.OnTouchTap, this.onWearBtnTap, this)
        this._btnSelf.removeListener(BtnEventType.OnTouchTap, this.onClickSelfBtn, this)
        this._btnUpStar.removeListener(BtnEventType.OnTouchTap, this.onUpStarBtnTap, this)
        this._btnBaptize.removeListener(BtnEventType.OnTouchTap, this._onClickBaptizeBtn, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyPutOnAndDown, this.toyPutOnAndDownCallback, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyUpStar, this.toyUpStarCallback, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeRResponse, this._onHeroArtifactBaptizeRResponse, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.HeroArtifactBaptizeExchangeRResponse, this._onHeroArtifactBaptizeExchangeRResponse, this)

    }


    //穿戴回调
    toyPutOnAndDownCallback(args1, args2) {
        this.close();
        return;
        let type = args2[0][0]
        if (this._data.isShowUpStar) {
            if (type == 1) {
                //穿戴
                let wearArtifactInfo = HeroArtifactModule.Ins.getHeroArtifact(this._data.heroUUid);
                this._data.toyInfo = wearArtifactInfo
                this.updateBtn();
            }
            else if (type == 0) {
                //卸下
                let artifact = HeroArtifactModule.Ins.getArtifact(this._data.toyInfo.uuid);
                if (!artifact) {
                    //说明uuid改变
                    artifact = HeroArtifactModule.Ins.getUnWearArtifactByCode(this._data.toyInfo.code)
                }
                this._data.toyInfo = artifact
                this.updateBtn();
            }
        }
    }


    //穿戴
    onWearBtnTap() {
        if (this._data.teamId) {
            let teamArtifact = BattleFormationModule.Ins.getTeamArtifacrt(this._data.teamId, this._data.toyInfo.uuid, this._data.heroUUid);
            if (teamArtifact) {
                BattleFormationModule.Ins.teamHeroChangeArtifact(this._data.teamId, this._data.heroUUid);
            } else {
                BattleFormationModule.Ins.teamHeroChangeArtifact(this._data.teamId, this._data.heroUUid, this._data.toyInfo.uuid);
            }
            this.close();
            BattleFormationModule.Ins.dispatchEvent(BattleFormationModuleEventType.CloseArtifactSelectView);
        } else {
            let heroUUid = this._data.heroUUid;
            let toyHeroUUid = this._data.toyInfo.heroUuid;
            let toyUuid = this._data.toyInfo.uuid
            if (heroUUid) {
                if (heroUUid == toyHeroUUid) {
                    //已经佩戴，去卸下
                    HeroArtifactProxy.Ins.HeroArtifactPutDownRequest({ uuid: toyUuid, heroUuid: this._data.heroUUid }, [0])
                    return
                }
                HeroArtifactProxy.Ins.HeroArtifactPutOnRequest({ uuid: toyUuid, heroUuid: this._data.heroUUid }, [1])
            }
            else {
                this.close()
                CommonModule.Ins.switchMainState(MODULE_Common_Enum.Equip);
            }
        }
    }

    //升星
    onUpStarBtnTap() {
        UIMgr.Ins.open(ToyUpStarView, UILayerType.View, { toyInfo: this._data.toyInfo })
    }

    toyUpStarCallback() {
        //更新这个this.data


        let curInfo = HeroArtifactModule.Ins.getToyUpStarReallyInfo(this._data.toyInfo)
        this._data.toyInfo = curInfo
        this.updateBtn();
        this.updateProperty()
    }

    onClickSelfBtn() {
        this._data.cb(this._data.toyInfo);
        this.close();
    }

    private _onClickBaptizeBtn(): void {
        if (!this._data?.toyInfo) return;

        if (UnlockMgr.Ins.checkPass(MODULE_Common_Enum.HeroArtifactBaptize, true).allow) {
            // let param: IToyBaptizeViewData = {
            //     uuid: this._data.toyInfo.uuid
            // }
            // UIMgr.Ins.open(ToyBaptizeView, UILayerType.View, param);

            UIMgr.Ins.open(ToyBaptizeEntrance, UILayerType.View, { uuid: this._data.toyInfo.uuid });

            this.close();
        }
    }

    private _onHeroArtifactBaptizeRResponse(target: HeroArtifactModule, args: any[]): void {
        // 堆叠分离时有洗练属性的肯定是分离出来的，其余情况只会有一个
        let s2c: HeroArtifactBaptizeR_HeroArtifact_S2C = args[0];
        if (!s2c?.heroArtifactList?.length) return;

        let find = false;
        if (s2c.heroArtifactList.length > 1) {
            for (let i = 0; i < s2c.heroArtifactList.length; ++i) {
                let artifact = s2c.heroArtifactList.get(i);
                if (artifact.baptizeAttr?.length) {
                    this._data.toyInfo = HeroArtifactModule.Ins.getArtifact(artifact.uuid);
                    find = true;
                    break;
                }
            }
        } else {
            this._data.toyInfo = HeroArtifactModule.Ins.getArtifact(s2c.heroArtifactList.get(0).uuid);
            find = true;
        }
        if (!find) {
            this.logWarning('找不到洗练后的风物志');
            return;
        }

        this._updateBaptizeProperty();
    }

    private _onHeroArtifactBaptizeExchangeRResponse(target: HeroArtifactModule, args: any[]): void {
        this._data.toyInfo = HeroArtifactModule.Ins.getArtifact(args[1])
        if (this._data.toyInfo) {
            this._updateBaptizeProperty();
        } else {
            this.close()
        }
    }
}