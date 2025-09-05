import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { HeroLO } from "../../../config/HeroLO";
import { ATTR_CONFIG, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME_PLUS, SPECIAL_SKILL } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroArtifactProxy } from "../../../proxy/proxy/HeroArtifactProxy";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { ICommonIconWithNumData } from "../../common/component/CommonIconWithNumComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroStarComponent } from "../../hero/HeroStarComponent";
import { HeroArtifactModule } from "../HeroArtifactModule";
import { HeroArtifactEventType } from "../types/HeroArtifactEventType";
import { ToyUpStarPropertyData } from "./ToyUpStarPropertyComp";
import { ToyUpStarSuccessView } from "./ToyUpStarSuccessView";


export interface ToyUpStarViewData {
    toyInfo: HeroArtifact_GameDef_S2C
}

@RefClass
export class ToyUpStarView extends BasePanel {

    //private _horseIcon: GameSprite;
    // private _lbName: cc.Label;
    private _btn_close: GameButton;
    private _maxStarView: cc.Node;
    private _maxContent: ScrollerListComponent<any>;
    private _upStar: GameButton;
    private _comonStar: cc.Node;
    private _heroStarBig: HeroStarComponent;
    private _heroStarBig1: HeroStarComponent;
    private _heroStarBig2: HeroStarComponent;
    private _curSkill: SkillItemComponent;
    private _upSkill: SkillItemComponent;
    private _Maxview: cc.Node;
    private _content: ScrollerListComponent<any>;




    private _costList: ListView;


    //主属性存起来，可以传递给升星成功界面
    private _toyMainList = []

    private _CommondaTanchuKuang: cc.Node;
    private _commonSkill: cc.Node;
    private _maxSkillNode: cc.Node;
    private _skillContent: ListView


    private _base_item_plus: BaseItem;
    private _viewHeight = 650;
    private _skillHeiht = 110;
    private _propertyHeigt = 40
    private _uuid = ""
    private _code = 0
    private _toyInfo: HeroArtifact_GameDef_S2C = null
    protected init(root: cc.Node): void {
        super.init(root)


        this._upStar = this.ResBase.getComponent("upStar", GameButton);

        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
        this._maxStarView = this.ResBase.getNode("maxStarView");
        this._comonStar = this.ResBase.getNode("comonStar");
        this._maxContent = this.ResBase.getComponent("maxContent", ScrollerListComponent);

        this._curSkill = this.ResBase.getComponent("curSkill", SkillItemComponent);
        this._upSkill = this.ResBase.getComponent("upSkill", SkillItemComponent);



        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._heroStarBig1 = this.ResBase.getComponent("heroStarBig1", HeroStarComponent);
        this._heroStarBig2 = this.ResBase.getComponent("heroStarBig2", HeroStarComponent);
        this._costList = this.ResBase.getComponent("costList", ListView);

        this._CommondaTanchuKuang = this.ResBase.getNode("CommondaTanchuKuang");
        this._commonSkill = this.ResBase.getNode("commonSkill");
        this._maxSkillNode = this.ResBase.getNode("maxSkillNode");
        this._skillContent = this.ResBase.getComponent("skillContent", ListView);
        this._base_item_plus = this.ResBase.getComponent("base_item_plus", BaseItem);

        this._Maxview = this.ResBase.getNode("Maxview");
    }
    public constructor() {
        super();
        this.skinName = 'toyMain/prefabs/view/toyUpStarView'
    }

    public initRunData(args: ToyUpStarViewData): void {
        //当前星级配置
        this._toyInfo = args.toyInfo
        let curCode = args.toyInfo.code
        this._uuid = args.toyInfo.uuid
        this._code = curCode
        let curConfig = HeroArtifactLO.get(curCode);
        this._base_item_plus.data = { code: curConfig.code, type: EEntityType_Common_Enum.EEntityTypeHeroArtifact }
        let curConfigArrt = JSON.parse(curConfig.baseAttr);
        if (curConfig.nextCode != 0) {
            //说明还有下一星级
            this._maxStarView.active = false;
            this._comonStar.active = true;
            let nextConfig = HeroArtifactLO.get(curConfig.nextCode);
            //星星
            this._heroStarBig1.setData(curConfig.sectionLevel);
            this._heroStarBig2.setData(nextConfig.sectionLevel);

            //主属性
            let propertyList = [];
            let nextConfigArrt = JSON.parse(nextConfig.baseAttr)
            curConfigArrt.forEach((value, index) => {
                let type = value[0]
                //数值
                let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
                //名字
                let name = ATTR_CONFIG[type]?.name ? i18n(ATTR_CONFIG[type]?.name) : i18n('无配置')
                //下一星级数值
                let nextNum = GeneralConfig.getAttrValueStr(type, nextConfigArrt[index][1], 0)
                let data: ToyUpStarPropertyData = {
                    lbName: name,
                    lbCurNUm: curNum,
                    lbupNUm: nextNum,
                    showBg: index % 2 === 0
                }
                propertyList.push(data);
            })
            //专属英雄
            let exType = curConfig.exType
            if (exType != 0) {
                let hero: HeroLO = null
                HeroLO.store.foreach((key, value) => {
                    if (hero) return
                    if (value.subType == exType) hero = value
                })

                let heroIndex = propertyList.length
                let data: ToyUpStarPropertyData = {
                    lbName: i18n('属性激活限定'),
                    lbCurNUm: '',
                    lbupNUm: AvatarLO.get(hero.avatarCode).name,
                    showBg: heroIndex % 2 === 0,
                    unShowArrow: true
                }
                propertyList.push(data)
            }
            //专属属性
            let exAttr: [] = JSON.parse(curConfig.exAttr)
            let exAttrNext: [] = JSON.parse(nextConfig.exAttr)
            if (exAttr.length > 0) {
                exAttr.forEach((value) => {
                    let heroIndex = propertyList.length
                    let type = value[0];
                    let num = GeneralConfig.getAttrValueStr(type, value[1], 0);
                    let nextNum = null
                    for (let i = 0; i < exAttrNext.length; i++) {
                        let exTypeNext = exAttrNext[i]
                        if (exTypeNext[0] == type) {
                            nextNum = GeneralConfig.getAttrValueStr(type, exTypeNext[1], 0);
                            break
                        }
                    }
                    //名字
                    let name = i18n(ATTR_CONFIG[type].name)
                    let data: ToyUpStarPropertyData = {
                        lbName: name,
                        lbCurNUm: num,
                        lbupNUm: nextNum,
                        showBg: heroIndex % 2 === 0,
                    }
                    propertyList.push(data)
                })
            }
            //额外属性
            let exAttrDesc = JSON.parse(curConfig.exSkillDesc)
            let exAttrDescNext = JSON.parse(nextConfig.exSkillDesc)
            if (exAttrDesc.length > 0) {
                exAttrDesc.forEach((value, index) => {
                    let heroIndex = propertyList.length
                    let name = value[0];
                    let num = value[1]
                    let nextNum = null
                    for (let i = 0; i < exAttrDescNext.length; i++) {
                        let exTypeNext = exAttrDescNext[i]
                        if (exTypeNext[0] == name) {
                            nextNum = exTypeNext[1]
                            break
                        }
                    }
                    let data: ToyUpStarPropertyData = {
                        lbName: name,
                        lbCurNUm: num,
                        lbupNUm: nextNum,
                        showBg: heroIndex % 2 === 0,
                    }
                    propertyList.push(data)
                })
            }


            this._content.dataProvider = propertyList;

            // //属性条高度适配，1个属性不变，多一个属性，高度增加50

            let propertyHeigt = this._propertyHeigt * (propertyList.length - 1)

            //消耗     
            let cost = JSON.parse(curConfig.costs)
            let costList = [];
            let haveNumOffset = 0

            cost.forEach((value, index) => {
                if (value[1] == curConfig.code) {
                    //减去自己的本体
                    haveNumOffset = -1

                    //（以及还要减去这个code已经穿戴的）
                    let waerNum = HeroArtifactModule.Ins.getWearToyNumByCode(value[1]);
                    if (waerNum > 0) {
                        haveNumOffset -= waerNum
                        if (this._toyInfo.heroUuid || !HeroArtifactModule.Ins.isArtifactBaptizeEmpty(this._toyInfo)) {
                            //存在的话就多减了本地一次，加回来
                            haveNumOffset += this._toyInfo.num
                        }
                    }
                }
                else {
                    let waerNum = HeroArtifactModule.Ins.getWearToyNumByCode(value[1]);
                    haveNumOffset -= waerNum;
                }


                let data: ICommonIconWithNumData = {
                    typeCodeNum: value,
                    showBackground: true,
                    showHave: true,
                    haveNumOffset: haveNumOffset
                }
                costList.push(data)
            })
            this._costList.dataProvider = costList

            //技能
            let curSkillArr = JSON.parse(curConfig.exSkill);
            let nextSkillArr = JSON.parse(nextConfig.exSkill);
            let skillHeight = this._skillHeiht;
            let showCurSKill = null;
            let showNextSkill = null
            for (let i = 0; i < curSkillArr.length; i++) {
                let cur = curSkillArr[i]
                let next = nextSkillArr[i];
                if (cur != next) {
                    showCurSKill = cur;
                    showNextSkill = next;
                    break;
                }
            }
            if (showCurSKill == null || showNextSkill == null || exAttrDesc.length > 0) {
                //没有技能变化
                this._commonSkill.active = false
            }
            else {
                this._commonSkill.active = true
                skillHeight = 0;
                this._curSkill.setData({ code: showCurSKill })
                this._upSkill.setData({ code: showNextSkill })
            }
            this._CommondaTanchuKuang.height = this._viewHeight + propertyHeigt - skillHeight
            this.root.height = this._viewHeight + propertyHeigt - skillHeight


        }
        else if (curConfig.nextCode == 0) {
            //最大星级，不可以升星了
            this._maxStarView.active = true
            this._comonStar.active = false;
            this._heroStarBig.setData(curConfig.sectionLevel);
            let propertyList = [];
            //主属性
            curConfigArrt.forEach((value, index) => {
                let type = value[0]
                //数值
                let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
                //名字
                let name = ATTR_CONFIG[type]?.name ? i18n(ATTR_CONFIG[type]?.name) : i18n('无配置')
                let data: ToyUpStarPropertyData = {
                    lbName: name,
                    lbCurNUm: curNum,
                    lbupNUm: null,
                    showBg: index % 2 === 0
                }
                propertyList.push(data);
            })
            //专属英雄
            let exType = curConfig.exType
            if (exType != 0) {
                let hero: HeroLO = null
                HeroLO.store.foreach((key, value) => {
                    if (hero) return
                    if (value.subType == exType) hero = value
                })

                let heroIndex = propertyList.length
                let data: ToyUpStarPropertyData = {
                    lbName: i18n('属性激活限定'),
                    lbCurNUm: AvatarLO.get(hero.avatarCode).name,
                    lbupNUm: null,
                    showBg: heroIndex % 2 === 0,
                }
                propertyList.push(data)
            }

            //专属属性
            let exAttr: [] = JSON.parse(curConfig.exAttr)
            if (exAttr.length > 0) {
                exAttr.forEach((value) => {
                    let heroIndex = propertyList.length
                    let type = value[0];
                    let num = GeneralConfig.getAttrValueStr(type, value[1], 0);
                    //名字
                    let name = i18n(ATTR_CONFIG[type].name)
                    let data: ToyUpStarPropertyData = {
                        lbName: name,
                        lbCurNUm: num,
                        lbupNUm: num,
                        showBg: heroIndex % 2 === 0,
                    }
                    propertyList.push(data)
                })
            }
            //额外属性
            let exAttrDesc = JSON.parse(curConfig.exSkillDesc)
            if (exAttrDesc.length > 0) {
                exAttrDesc.forEach((value, index) => {
                    let heroIndex = propertyList.length
                    let name = value[0];
                    let num = value[1]
                    let data: ToyUpStarPropertyData = {
                        lbName: name,
                        lbCurNUm: num,
                        lbupNUm: num,
                        showBg: heroIndex % 2 === 0,
                    }
                    propertyList.push(data)
                })
            }





            this._maxContent.dataProvider = propertyList
            let curSkillArr = JSON.parse(curConfig.exSkill);

            let skillHeight = this._skillHeiht;

            if (curSkillArr.length == 0 || exAttrDesc.length > 0) {
                //没有技能显示
                this._maxSkillNode.active = false
            }
            else {
                skillHeight = 0;
                let skillList = []
                this._maxSkillNode.active = true;
                curSkillArr.forEach((value) => {
                    if (value == SPECIAL_SKILL.ResetBehaviorTree)
                        return
                    let data = {
                        code: value
                    }
                    skillList.push(data)

                })
                this._maxSkillNode.width = 113 * skillList.length
                this._Maxview.width = 113 * skillList.length
                this._skillContent.dataProvider = skillList



            }


            this._CommondaTanchuKuang.height = this._viewHeight + (propertyList.length - 1) * 50 - skillHeight
            this.root.height = this._viewHeight + (propertyList.length - 1) * 50 - skillHeight




        }


    }

    onBtnUpStarTap() {

        let config = HeroArtifactLO.get(this._code);
        // console.log(config.costs)

        HeroArtifactProxy.Ins.HeroArtifactNewUpStarRequest({ uuid: this._uuid, uuidInfos: null }, [this._toyInfo])
    }

    upStarCallBack() {
        //要拿到升星后的那个风物志,uuid是会变化的
        let preData = this._toyInfo;

        let curInfo = HeroArtifactModule.Ins.getToyUpStarReallyInfo(preData)

        if (curInfo) {
            //传之前的数据
            UIMgr.Ins.open(ToyUpStarSuccessView, UILayerType.View, { toyInfo: preData, mainList: this._content.dataProvider })
            this.initRunData({ toyInfo: curInfo })
        }


    }



    protected addEvents(): void {
        this._upStar.addListener(BtnEventType.OnTouchTap, this.onBtnUpStarTap, this)
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        HeroArtifactModule.Ins.addListener(HeroArtifactEventType.ToyUpStar, this.upStarCallBack, this)

    }

    protected removeEvents(): void {
        this._upStar.removeListener(BtnEventType.OnTouchTap, this.onBtnUpStarTap, this)
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)
        HeroArtifactModule.Ins.removeListener(HeroArtifactEventType.ToyUpStar, this.upStarCallBack, this)


    }


}




