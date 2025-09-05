import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { ATTR_CONFIG, COLOR_2_FONT_COLOR, ITEM_COLOR_2_FRAME_PLUS } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameSpine } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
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
import { ToyUpStarViewData } from "./ToyUpStarView";


export interface ToyUpStarSuccessViewData {
    toyInfo: HeroArtifact_GameDef_S2C,
    mainList: any
}

@RefClass
export class ToyUpStarSuccessView extends BasePanel {
    private _colorIcon: GameSprite;
    private _toyName: cc.Label;
    private _toyIcon: GameSprite;
    private _curSkill: SkillItemComponent;
    private _upSkill: SkillItemComponent;
    private _heroStarBig1: HeroStarComponent;
    private _heroStarBig2: HeroStarComponent;

    private _closeNode: cc.Node;
    private _content: ScrollerListComponent<ToyUpStarPropertyData>;
    private _gp_skillNode: cc.Node;
    private _bg1: cc.Node

    private _spShow1: GameSpine;
    private _spShow2: GameSpine;
    private _spShow3: GameSpine;
    private _propertyList: cc.Node;

    //没有技能减掉180
    private _skillHeiht = 180
    //属性适配(一个属性40高度)
    private _propertyHeigt = 40
    //可拉伸背景
    private _bgHeight = 600


    private _toyInfo: HeroArtifact_GameDef_S2C = null
    protected init(root: cc.Node): void {
        super.init(root)
        this._colorIcon = this.ResBase.getComponent("colorIcon", GameSprite);
        this._toyName = this.ResBase.getComponent("toyName", cc.Label);
        this._toyIcon = this.ResBase.getComponent("toyIcon", GameSprite);

        this._curSkill = this.ResBase.getComponent("curSkill", SkillItemComponent);
        this._upSkill = this.ResBase.getComponent("upSkill", SkillItemComponent);


        this._heroStarBig1 = this.ResBase.getComponent("heroStarBig1", HeroStarComponent);
        this._heroStarBig2 = this.ResBase.getComponent("heroStarBig2", HeroStarComponent);

        this._gp_skillNode = this.ResBase.getNode("gp_skillNode");
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._bg1 = this.ResBase.getNode("bg1");
        this._closeNode = this.ResBase.getNode("closeNode");
        this._spShow1 = this.ResBase.getComponent("spShow1", GameSpine);
        this._spShow2 = this.ResBase.getComponent("spShow2", GameSpine);
        this._spShow3 = this.ResBase.getComponent("spShow3", GameSpine);
        this._propertyList = this.ResBase.getNode("propertyList");

    }
    public constructor() {
        super();
        this.skinName = 'toyMain/prefabs/view/toyUpStarSuccessView'
    }

    updateBaseInfo(config: HeroArtifactLO) {
        this._toyName.string = config.name;
        this._toyIcon.source = ResPathUtils.getShuzhiPath(config.iconBig)
        let colorName = {
            3: 'resources/ui/new_reward/wj_icon_putong.png',
            4: 'resources/ui/new_reward/hdxwj_img_xiyou',
            5: 'resources/ui/new_reward/hdxwj_img_jingying',
            6: 'resources/ui/new_reward/hdxwj_img_chuanshuo',
            7: 'resources/ui/new_reward/wj_icon_chuanqi'
        }
        this._colorIcon.source = colorName[config.color]

    }


    public initRunData(args: ToyUpStarSuccessViewData): void {
        //当前星级配置
        this._toyInfo = args.toyInfo
        let curCode = args.toyInfo.code
        // this._spShow1.clearTracks()
        // this._spShow1.play('ui_shengxingchenggong_01', false)
        if (this._spShow1.isLoaded) {
            //this._spShow1.setAnimation(0, 'ui_shengxingchenggong_01', false)
        } else {
            this._spShow1.setLoadCompletedHandle(() => {
                this._spShow1.setLoadCompletedHandle(null);
                //this._spShow1.setAnimation(0, 'ui_shengxingchenggong_01', false)
            });
        }
        //this._spShow2.play('ui_shengxingchenggong_02', true)

        //this._spShow3.play('ui_shengxingchenggong_03', true)


        let curConfig = HeroArtifactLO.get(curCode);
        this.updateBaseInfo(curConfig)

        let curConfigArrt = JSON.parse(curConfig.baseAttr);
        if (curConfig.nextCode != 0) {


            let nextConfig = HeroArtifactLO.get(curConfig.nextCode);
            //星星
            this._heroStarBig1.setData(curConfig.sectionLevel);
            this._heroStarBig2.setData(nextConfig.sectionLevel);
            // //属性
            let propertyList = args.mainList
            // let nextConfigArrt = JSON.parse(nextConfig.baseAttr)
            // curConfigArrt.forEach((value, index) => {
            //     let type = value[0]
            //     let curNum = GeneralConfig.getAttrValueStr(type, value[1], 0);
            //     if (!ATTR_CONFIG[type]) return
            //     let name = ATTR_CONFIG[type].name

            //     //下一星级数值
            //     let nextNum = GeneralConfig.getAttrValue(type, nextConfigArrt[index][1], 0)
            //     //  //下一星级数值
            //     //  let nextNum = GeneralConfig.getAttrValueStr(type, nextConfigArrt[index][1], 0)
            //     let data: ToyUpStarPropertyData = {
            //         lbName: name,
            //         lbCurNUm: curNum,
            //         lbupNUm: nextNum,
            //     }
            //     propertyList.push(data);

            // })
            this._content.dataProvider = propertyList;
            let propertyHeigt = this._propertyHeigt * (propertyList.length - 2)
            this._propertyList.height = 40 * propertyList.length


            //技能
            let exAttrDesc = curConfig.exSkillDesc != null && curConfig.exSkillDesc.length > 0? curConfig.exSkillDesc.split(";") : [];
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
                this._gp_skillNode.opacity = 0
            }
            else {
                this._gp_skillNode.opacity = 255
                skillHeight = 0;
                this._curSkill.setData({ code: showCurSKill })
                this._upSkill.setData({ code: showNextSkill })
            }

            //背景适配高度
            this._bg1.height = this._bgHeight - skillHeight + propertyHeigt



        }



    }


    protected addEvents(): void {
        super.addEvents()
        this._closeNode.on(cc.Node.EventType.TOUCH_END, this.close, this)
    }

    protected removeEvents(): void {
        super.removeEvents()
        this._closeNode.off(cc.Node.EventType.TOUCH_END, this.close, this)

    }
}