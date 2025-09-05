/*
 * @Author: yg
 * @Date: 2022/04/20
 * @Description: 英雄升星子界面
 */

import { BaseItem } from "../../../component/ui/item/BaseItem";
import { ListView } from "../../../component/ui/list/ListView";
import { ConstLO } from "../../../config/ConstLO";
import { HeroAwakeLO } from "../../../config/HeroAwakeLO";
import { HeroLO } from "../../../config/HeroLO";
import { HeroUpstarCostsLO } from "../../../config/HeroUpstarCostsLO";
import { BTN_COLOR, COLOR_2_FONT_COLOR, SKILL_CODE } from "../../../core/constant/ClientEnum";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { GameLabel } from "../../../extension/game/GameLabel";
import { GameSprite } from "../../../extension/game/GameSprite";
import { TimeMgr } from "../../../extension/time/TimeMgr";
import { ClassUtils } from "../../../extension/utils/ClassUtils";
import { UIEventType } from "../../../extension/view/types/UIEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { HeroProxy } from "../../../proxy/proxy/HeroProxy";
import { BagModule } from "../../bag/BagModule";
import { BagModuleEventType } from "../../bag/types/BagModuleEventType";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { ResourceBarComponent } from "../../common/component/ResourceBarComponent";
import { SkillItemComponent } from "../../common/component/SkillItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { EntityGetWayType } from "../../common/entites/types/EntityGetWayType";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { HeroAwakeSuccessView, IHeroAwakeSuccessViewData } from "../HeroAwakeSuccessView";
import { HeroAwakeView } from "../HeroAwakeView";
import { HeroModule } from "../HeroModule";
import { HeroUpStarAttrItem, IHeroUpStarAttrItemData } from "../items/HeroUpStarAttrItem";
import { EHeroEventType } from "../types/EHeroEventType";
import { HeroUtils } from "../utils/HeroUtils";
import { HeroUpStarAutoExchangePanel } from "../views/HeroUpStarAutoExchangePanel";
import { HeroUpStarSuccessView, IHeroUpStarSuccessViewData } from "../views/HeroUpStarSuccessView";
import { HeroChipExchangePanel } from "../views/HeroChipExchangePanel";
import { HeroStarComponent } from "../HeroStarComponent";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { BaseItemType, PerformType } from "../../../core/constant/ClientEnum";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "../HeroSkillAwakeComp";

export interface IHeroUpStarSubViewData {
    /**队伍id，多队伍英雄培养用 */
    teamId?: number;
    /**英雄uuid，使用该字段标识是玩家自己的英雄，可操作 */
    myHeroUuid?: string;
}

@RefClass
export class HeroUpStarSubView extends BaseView {
    private _starDiffArrow: GameSprite;
    private _attrList: ListView;
    private _costItemBar: cc.ProgressBar;
    private _costItem: BaseItem;
    private _costItemNum: cc.Label;
    private _addBtn: CommonButtonComponent;
    private _upStarBtn: ColorCostBtnComponent;
    private _costItemName: cc.Label;
    private _maxStarTxt: cc.Label;
    private _secondAttrLineBg: GameSprite;
    private _heroAwakeBtn: GameButton;
    private _heroAwakeIcon: GameSprite;
    private _heroAwakeLb: cc.Label;
    private _oldHeroItem: BaseItem;
    private _newHeroItem: BaseItem;

    private _awake_node: cc.Node;
    private _star_node: cc.Node;
    private _skillItem: SkillItemComponent;
    private _heroSkillAwakeItem: HeroSkillAwakeComp;
    private _ColorCostBtn_awake: ColorCostBtnComponent;
    private _heroAttrs_Node: ListView;
    private _resourceBar: ResourceBarComponent;

    private _curHero: Hero_GameDef_S2C;
    private _curCost: number[][];

    private LeftStarInitPosX: number;

    private _callUpStar = false;
    private _callUpStarResetTimer: number;
    private _oldHeroStarBig: HeroStarComponent;
    private _newHeroStarBig: HeroStarComponent;

    // 碎片转换相关
    private _fullStarItemName: GameLabel;
    private _fullStarItemNum: GameLabel;
    private _fullStarCostItem: BaseItem;
    private _btnEx: CommonButtonComponent;

    private _heroSkills: ListView;


    public constructor() {
        super();
        this.skinName = "hero/prefabs/subviews/heroUpStarSubView";
    }

    public init(root: cc.Node): void {
        super.init(root, false);
        this._starDiffArrow = this.ResBase.getComponent("starDiffArrow", GameSprite);
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroUpStarAttrItem);
        this._costItemBar = this.ResBase.getComponent("costItemBar", cc.ProgressBar);
        this._costItem = this.ResBase.getComponent("costItem", BaseItem);
        this._costItem.isShowNameLabel = false;
        this._costItemNum = this.ResBase.getComponent("costItemNum", cc.Label);
        this._addBtn = this.ResBase.getComponent("addBtn", CommonButtonComponent);
        this._upStarBtn = this.ResBase.getComponent("upStarBtn", ColorCostBtnComponent);
        this._costItemName = this.ResBase.getComponent("costItemName", cc.Label);
        this._maxStarTxt = this.ResBase.getComponent("maxStarTxt", cc.Label);
        this._secondAttrLineBg = this.ResBase.getComponent("secondAttrLineBg", GameSprite);
        this._heroAwakeBtn = this.ResBase.getComponent("heroAwakeBtn", GameButton);
        this._heroAwakeIcon = this.ResBase.getComponent("heroAwakeBtn", GameSprite);
        this._heroAwakeLb = this.ResBase.getComponent("heroAwakeLb", cc.Label);
        this._oldHeroItem = this.ResBase.getComponent("oldHeroItem", BaseItem);
        this._oldHeroItem.isShowNumLabel = false;
        this._newHeroItem = this.ResBase.getComponent("newHeroItem", BaseItem);
        this._newHeroItem.isShowNumLabel = false;
        this._awake_node = this.ResBase.getNode("awake_node");
        this._star_node = this.ResBase.getNode("star_node");
        this._skillItem = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._heroSkillAwakeItem = this.ResBase.getComponent("heroSkillAwakeItem", HeroSkillAwakeComp);
        this._ColorCostBtn_awake = this.ResBase.getComponent("ColorCostBtn_awake", ColorCostBtnComponent);
        this._heroAttrs_Node = this.ResBase.getComponent("heroAttrs_Node", ListView);
        this._heroAttrs_Node.setItemComponent(HeroAttrItemComponent)
        this._resourceBar = this.ResBase.getComponent("resourceBar", ResourceBarComponent);
        this.LeftStarInitPosX = this._oldHeroItem.node.parent.x;
        this._oldHeroStarBig = this.ResBase.getComponent("oldHeroStarBig", HeroStarComponent);
        this._newHeroStarBig = this.ResBase.getComponent("newHeroStarBig", HeroStarComponent);

        this._fullStarItemName = this.ResBase.getComponent("fullStarItemName", GameLabel);
        this._fullStarItemNum = this.ResBase.getComponent("fullStarItemNum", GameLabel);
        this._fullStarCostItem = this.ResBase.getComponent("fullStarCostItem", BaseItem);
        this._btnEx = this.ResBase.getComponent("btnEx", CommonButtonComponent);
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
		this._heroSkills.setItemComponent(HeroSkillAwakeComp);
    }

    public initRunData(): void {
        super.initRunData();
    }
    
    protected addEvents(): void {
        super.addEvents();
        this._addBtn.addListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._upStarBtn.addListener(BtnEventType.OnTouchTap, this._onClickUpStarBtn, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
        // HeroModule.Ins.addListener(EHeroEventType.HeroSkillAwake, this._onHeroInfoUpdate, this);

        HeroModule.Ins.addListener(EHeroEventType.HeroAwawkSuccess, this.openAwakeSuccessView, this);

        BagModule.Ins.addListener(BagModuleEventType.Update, this._onItemUpdate, this);
        this._heroAwakeBtn.addListener(BtnEventType.OnTouchTap, this._openHeroAwakeView, this)
        this._ColorCostBtn_awake.addListener(BtnEventType.OnTouchTap, this.awakeBtntap, this)

        this._btnEx.addListener(BtnEventType.OnTouchTap, this._onClickExBtn, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._addBtn.removeListener(BtnEventType.OnTouchTap, this._onClickAddBtn, this);
        this._upStarBtn.removeListener(BtnEventType.OnTouchTap, this._onClickUpStarBtn, this);

        HeroModule.Ins.removeListener(EHeroEventType.HeroListUpdate, this._onHeroInfoUpdate, this);
        //  HeroModule.Ins.removeListener(EHeroEventType.HeroSkillAwake, this._onHeroInfoUpdate, this);
        HeroModule.Ins.removeListener(EHeroEventType.HeroAwawkSuccess, this.openAwakeSuccessView, this);

        BagModule.Ins.removeListener(BagModuleEventType.Update, this._onItemUpdate, this);

        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
        this._heroAwakeBtn.removeListener(BtnEventType.OnTouchTap, this._openHeroAwakeView, this)
        this._ColorCostBtn_awake.removeListener(BtnEventType.OnTouchTap, this.awakeBtntap, this)

        this._btnEx.removeListener(BtnEventType.OnTouchTap, this._onClickExBtn, this);
    }

    public updateView(arg?: IHeroUpStarSubViewData): void {
        super.updateView(arg);
        // 父界面会拉取英雄最新信息，接口返回时可能 HeroListUpdate 事件还没开始监听导致界面显示异常，所以这里手动拿一下最新的信息
        this._curHero = HeroModule.Ins.getHero(arg.myHeroUuid);
        this._updateInfo();
        this._updateHeroShowInfo();

    }
    private _isAwakeView() {
		return this._curHero?.awakeLevel;
	}

    private _updateHeroShowInfo(): void {
		if (!this._curHero) return;

		let heroCfg = HeroLO.get(this._curHero.code);
		// 技能
		let skillUnlock = JSON.parse(heroCfg.skillUnlock);
		let skillListData: IHeroAwakeSkillItemData[] = [];
		let reallyConfig: any = heroCfg;
		if (this._isAwakeView()) {
			let curLevel_Awake = this._curHero.awakeLevel;
			let store = HeroAwakeLO.store;
			for (let i = 0; i < store.length; i++) {
				let info = store[i];
				if (info.subType == heroCfg.subType && info.awakeLevel == curLevel_Awake) {
					reallyConfig = info;
					break;
				}
			}
		}
		let heroCurAwakedLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : 0;
		for (let i = 1; i <= 4; i++) {
			let name = SKILL_CODE[i];
			let code = reallyConfig[name];
			if (code) {
				let unlock = this._curHero?.skillList?.some((skillInfo) => skillInfo.code === code) ?? false;
				let unlockTips = "";
				if (!unlock) {
					unlockTips = i18n`升至第${skillUnlock[i]}阶可解锁该技能`;
				}
				skillListData.push({
					code: code,
					unlock: unlock,
					unlockTips: unlockTips,
					heroCurAwakedLevel: heroCurAwakedLevel,
					skillAwakeLevel: i,
				});
			}
		}
		this._heroSkills.dataProvider = skillListData;

	}

    isAwakeView() {
        let config = HeroLO.get(this._curHero.code)
        if (config.isVoidHero)
            return false
        let starLevel = this._curHero.starLevel
        let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : -1
        let skillUnlock = JSON.parse(ConstLO.get('HeroAwakenStars').constValue);

        // let nextLevel = awakeLevel + 1

        // if (skillUnlock[nextLevel] && starLevel >= skillUnlock[nextLevel]) {
        //     return true;
        // }

        for (let i = 0; i < skillUnlock.length; i++) {
            if (starLevel >= skillUnlock[i] && (i + 1) > awakeLevel) {
                // this._star_node.active = false
                // this._awake_node.active = true
                return true
            }
        }
        // this._star_node.active = true
        // this._awake_node.active = false
        return false
    }





    /**技能觉醒 */
    private _updateHeroAwake() {
        let starLevel = this._curHero.starLevel;
        let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel : 0
        if (starLevel >= 26 && awakeLevel < 4) {
            if (this.isHeroHaveAwakeSkill()) {
                this._heroAwakeBtn.node.active = true
                this._heroAwakeIcon.source = this._getHeroAwakeIcon()
            }
            else {
                this._heroAwakeBtn.node.active = false
            }
        }
        else {
            this._heroAwakeBtn.node.active = false
        }
    }


    isHeroHaveAwakeSkill() {
        let store = HeroAwakeLO.store
        //let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel + 1 : 1;
        let config = HeroLO.get(this._curHero.code)
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == config.subType) {
                return true
            }
        }

        return false
    }



    private _getHeroAwakeIcon() {

        //下一级的觉醒
        let awakeLevel = this._curHero.awakeLevel ? this._curHero.awakeLevel + 1 : 1;


        if (awakeLevel == 1) {
            return 'hero/ui/subView/jnjx'
        }
        else if (awakeLevel == 2) {
            return 'hero/ui/subView/jnjx'
        }
        else if (awakeLevel == 3) {
            return 'hero/ui/subView/jnjx'
        }
        else if (awakeLevel == 4) {
            return 'hero/ui/subView/jnjx'
        }




    }

    private _openHeroAwakeView() {
        UIMgr.Ins.open(HeroAwakeView, UILayerType.View, this._curHero)
    }


    updateAwakeView() {
        //是什么技能位置
        let curLevel_Awake = this._curHero.awakeLevel ? this._curHero.awakeLevel + 1 : 1

        let name = SKILL_CODE[curLevel_Awake]

        let starLevel = this._curHero.starLevel
        let curConfig: HeroLO = HeroLO.get(this._curHero.code)

        let nextConfig: HeroAwakeLO = null
        let store = HeroAwakeLO.store
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == curConfig.subType && info.awakeLevel == curLevel_Awake) {
                nextConfig = info
                break
            }
        }

        let curSkillCode = curConfig[name];
        let nextSkillCode = nextConfig[name]

        this._skillItem.setData({ showSkillType: false, code: curSkillCode })
        this._heroSkillAwakeItem.setData({
            code: nextSkillCode,
            showSkillType: false,
            unlock: true,
            heroCurAwakedLevel: 4,
            skillAwakeLevel: curLevel_Awake,
            isShowAwakeLb: true
        })

        this._ColorCostBtn_awake.string = i18n('觉醒')

        let cost = JSON.parse(nextConfig.cost)[0]
        this._ColorCostBtn_awake.cost = { type: cost[0], code: cost[1], num: cost[2] }
        // 根据所需道具数量情况改变按钮状态
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(cost[0], cost[1]);
        if (loader.hasNum < cost[2])
            this._ColorCostBtn_awake.color = BTN_COLOR.GRAY;
        else
            this._ColorCostBtn_awake.color = BTN_COLOR.YELLOW;



        // 属性
        let attr = JSON.parse(nextConfig.attr)
        let preConfig: HeroAwakeLO = null
        if (nextConfig.awakeLevel > 1) {
            let pre = nextConfig.awakeLevel - 1;
            for (let i = 0; i < store.length; i++) {
                let info = store[i]
                if (info.subType == curConfig.subType && info.awakeLevel == pre) {
                    preConfig = info
                    break
                }
            }
        }
        let attrListData: IHeroAttrItemComponentData[] = [];
        let preAttr = null
        if (preConfig) {
            preAttr = JSON.parse(preConfig.attr)
        }
        for (let i = 0; i < attr.length; i++) {
            let info = attr[i];
            let type = info[0];
            let value = info[1]
            if (preAttr) {
                let preInfo = preAttr[i];
                value -= preInfo[1]
            }
            let data: IHeroAttrItemComponentData = {
                type: type,
                value: value,
                valuePrefix: "+",
                toFixed: 2
            }
            attrListData.push(data)
        }
        this._heroAttrs_Node.dataProvider = attrListData

        let money = [cost]
        this._resourceBar.setData({
            data: money
        })


    }


    openAwakeSuccessView() {
        let curLevel_Awake = this._curHero.awakeLevel ? this._curHero.awakeLevel + 1 : 1

        let viewData: IHeroAwakeSuccessViewData = {
            heroUUid: this._curHero.uuid,
            oldSkill: this._skillItem.data,
            newSkill: this._heroSkillAwakeItem.data,
            curAwakeLevel: curLevel_Awake
        }
        UIMgr.Ins.open(HeroAwakeSuccessView, UILayerType.View, viewData)
    }


    private awakeBtntap() {


        if (HeroModule.Ins.isHeroInResetState(this._curHero.uuid)) {
            return;
        }

        let cost = this._ColorCostBtn_awake.cost
        let loader = EntityDataLoader.Ins.getDataLoader(cost)
        if (loader.hasNum >= cost.num) {
            let data = {
                uuid: this._curHero.uuid
            }
            HeroProxy.Ins.AwakeHeroRequest(data, [])
        }
        else {
            loader.showGetWay(EntityGetWayType.Panel)
        }

    }



    private _updateInfo(): void {
        // this._heroStarBig.data = { starLevel: config.initStar }
        if (this.isAwakeView() && this.isHeroHaveAwakeSkill()) {
            this._star_node.active = false
            this._awake_node.active = true
            this.updateAwakeView()
            this._updateHeroAwake()
            this._updateRed()

            return
        }
        this._star_node.active = true
        this._awake_node.active = false
        let starLevel = this._curHero.starLevel;
        let heroCode = this._curHero.code;
        let notMaxStar = !HeroUtils.isHeroMaxStar(heroCode);
        let curStarCfg = HeroUpstarCostsLO.get(heroCode);
        this._updateHeroAwake()
        // 星数
        this._oldHeroItem.node.active = false;
        this._newHeroItem.node.active = false;
        this._oldHeroStarBig.node.active = true;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, uuid: this._curHero.uuid }) as HeroDataLoader;
        // this._oldHeroItem.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: heroCode };
        let renderData = loader.getItemRenderData(BaseItemType.Plus);
		this._oldHeroStarBig.data = renderData.starInfo;
        if (notMaxStar) {
            this._oldHeroItem.node.parent.x = this.LeftStarInitPosX;
            this._starDiffArrow.node.active = true;
            // this._newHeroItem.node.active = true;
            this._newHeroStarBig.node.active = true;
            this._newHeroItem.data = { type: EEntityType_Common_Enum.EEntityTypeHero, code: curStarCfg.nextCode };
            let config = HeroLO.get(curStarCfg.nextCode);
            this._newHeroStarBig.data = { starLevel: config.initStar }
            this._maxStarTxt.node.active = false;
        } else {
            this._oldHeroItem.node.parent.x = 0;
            this._starDiffArrow.node.active = false;
            // this._newHeroItem.node.active = false;
            this._newHeroStarBig.node.active = false;
            this._maxStarTxt.node.active = true;
            this._updateFullStarShow();
        }

        // 属性，读下一星配置的upAttr字段
        let nextStarCfg = HeroUpstarCostsLO.get(curStarCfg?.nextCode ?? 0);
        let attrShowCfg = nextStarCfg ? nextStarCfg : curStarCfg;
        let attrs: number[][] = JSON.parse(attrShowCfg?.upAttr);
        let attrListData: IHeroUpStarAttrItemData[] = [];
        for (let i = 0; i < attrs.length; i++) {
            let upAttrType = attrs[i][0];
            let upAttrValue = attrs[i][1];
            // 600是特殊规则，这里先写死吧
            let basicType = upAttrType % 600;
            let curValue = this._curHero.attr.getValue(basicType);
            let ratio = nextStarCfg ? (100 + GeneralConfig.getAttrValue(upAttrType, upAttrValue)) : 1;
            let nextValue = Math.floor(curValue * ratio / 100);
            attrListData.push({
                type: basicType,
                curValue: curValue,
                nextValue: nextValue,
                upValuePrefix: 'x',
                upAttrType: upAttrType,
                upValue: upAttrValue + GeneralConfig.denominator,
                showUpGroup: !!nextStarCfg,
                curValueNodePosX: notMaxStar ? 40 : 70,
                curIconNodePosX: notMaxStar ? -230 : -85,
                curNameNodePosX: notMaxStar ? -200 : -55
            });
        }
        this._attrList.dataProvider = attrListData;
        // this._secondAttrLineBg.node.active = attrListData.length > 1;

        // 消耗道具
        this._updateCostItemBar();
        // 红点
        this._updateRed();
    }

    private _updateCostItemBar(): void {
        let heroCode = this._curHero.code;
        let notMaxStar = !HeroUtils.isHeroMaxStar(heroCode);
        if (notMaxStar) {
            this._costItemBar.node.active = true;
            this._upStarBtn.node.active = true;
            this._curCost = HeroUtils.getHeroUpStarCost(heroCode);
            let type = this._curCost[0][0];
            let code = this._curCost[0][1];
            let num = this._curCost[0][2];
            this._costItem.data = { type: type, code: code };
            this._costItem.setActive(false);
            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
            this._costItemNum.string = `${loader.hasNum}/${num}`;
            this._updateCostBar(loader.hasNum / num);
            this._costItemName.string = loader.name;
            //this._costItemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
            this._upStarBtn.cost = { type: this._curCost[0][0], code: this._curCost[0][1], num: this._curCost[0][2] };
            let enough = EntityDataLoader.Ins.checkEnough(this._curCost);
            this._upStarBtn.color = enough ? BTN_COLOR.YELLOW : BTN_COLOR.HERO_BLUE;
        } else {
            this._costItemBar.node.active = false;
            this._upStarBtn.node.active = false;
        }
    }

    private _updateFullStarShow() {
        let heroCode = this._curHero.code;
        let notMaxStar = !HeroUtils.isHeroMaxStar(heroCode);
        if (!notMaxStar) {
            this._maxStarTxt.node.active = true;
            let heroCfg = HeroLO.get(this._curHero.code);

            if (heroCfg.color >= 6) { // 是红色宠物
                this._btnEx.node.active = true;
                this._fullStarItemNum.node.parent.active = true;

                let chips = JSON.parse(heroCfg.chipRewards);
                let chipType = chips[0][0], chipCode = chips[0][1];
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(chipType, chipCode);
                this._fullStarCostItem.data = { type: chipType, code: chipCode };
                this._fullStarItemName.string = `${loader.name}`;
                this._fullStarItemName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
                this._fullStarItemNum.string = `${loader.hasNum}`;
                //this._fullStarItemNum.node.color = loader.hasNum == 0 ? cc.color().fromHEX("#ff666c") : cc.color().fromHEX("#ffffff");
                this._btnEx.color = loader.hasNum == 0 ? BTN_COLOR.GRAY : BTN_COLOR.YELLOW;
                this._maxStarTxt.string = ``;
            }
            else {
                this._btnEx.node.active = false;
                this._fullStarItemNum.node.parent.active = false;
                this._maxStarTxt.string = `已满星`;
            }
        }
        else this._maxStarTxt.node.active = false;
    }

    private _updateCostBar(value: number): void {
        cc.Tween.stopAllByTarget(this._costItemBar);
        cc.tween(this._costItemBar).to(0.2, { progress: value }).start();
    }

    private _updateRed(): void {
        let canUpStar = HeroModule.Ins.isHeroCanUpStar(this._curHero);
        let canAwake = false;
        if (this._awake_node.active) {
            if (HeroModule.Ins.isHeroCanAwake(this._curHero)) {
                canAwake = true;
            }
        }

        if (canAwake) {
            NoticeMgr.Ins.addNoticeImg(this._ColorCostBtn_awake.node);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._ColorCostBtn_awake.node);
        }

        if (canUpStar) {
            NoticeMgr.Ins.addNoticeImg(this._upStarBtn.node);
        } else {
            NoticeMgr.Ins.removeNoticeImg(this._upStarBtn.node);
        }

        if (this._star_node.active && !HeroUtils.isHeroMaxStar(this._curHero.code)) {
            let hasNum = this._getAutoUpStarItemNum();
            let type = this._curCost[0][0];
            let code = this._curCost[0][1];
            let needNum = this._curCost[0][2];
            let costItemloader = EntityDataLoader.Ins.getDataLoaderByTypeCode(type, code);
            if (costItemloader.hasNum < needNum && (hasNum + costItemloader.hasNum >= needNum)) {
                NoticeMgr.Ins.addNoticeImg(this._addBtn.node, undefined, 0.8);
            } else {
                NoticeMgr.Ins.removeNoticeImg(this._addBtn.node);
            }
        }
    }

    private _onHeroInfoUpdate(): void {
        let newHeroInfo = HeroModule.Ins.getHero(this._curHero.uuid);
        if (newHeroInfo) {
            this._curHero = newHeroInfo;
            this._updateInfo();
        }
        this._updateHeroShowInfo();
    }

    private _onItemUpdate(): void {
        this._updateInfo();
        this._updateCostItemBar();
        this._updateRed();
    }

    private _getAutoUpStarItemNum(): number {
        let num = 0;
        let heroCfg = HeroLO.get(this._curHero.code);
        let costItemCode = HeroModule.Ins.heroColor2UpStarItemCodeMap[heroCfg.color];
        if (costItemCode) {
            num = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeItem, costItemCode).hasNum;
        }
        return num;
    }

    private _onClickAddBtn(): void {
        let hasNum = this._getAutoUpStarItemNum();
        if (hasNum > 0) {
            UIMgr.Ins.open(HeroUpStarAutoExchangePanel, UILayerType.View, { heroCode: this._curHero.code });
        } else {
            PopMgr.Ins.show(i18n('没有对应碎片宝箱'));
        }
    }

    private _onClickUpStarBtn(): void {
        if (this._callUpStar) return;

        if (HeroModule.Ins.isHeroInResetState(this._curHero.uuid)) {
            return;
        }

        if (EntityDataLoader.Ins.checkEnough(this._curCost, true)) {
            this._callUpStar = true;
            this._callUpStarResetTimer = TimeMgr.Ins.callLater(3, () => {
                this._callUpStar = false;
                this._callUpStarResetTimer = 0;
            });
            let oldHero = this._curHero;
            HeroProxy.Ins.HeroUpStarRequest({ uuid: this._curHero.uuid, uuidInfos: undefined }, [() => {
                UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
                let param: IHeroUpStarSuccessViewData = {
                    oldHero: oldHero,
                    newHero: HeroModule.Ins.getHero(oldHero.uuid)
                }
                UIMgr.Ins.open(HeroUpStarSuccessView, UILayerType.View, param);
            }]);
        }
    }

    private _onClickExBtn(): void {
        if (this._fullStarItemNum.string == '0') return PopMgr.Ins.show(i18n`当前无碎片可进行转换`);
        UIMgr.Ins.open(HeroChipExchangePanel, UILayerType.View, {
            heroCode: this._curHero.code
        });
        return;
    }

    private _onViewOpen(target: UIMgr, args: any[]): void {
        // 领取获得奖励后关闭界面
        let name: string = args[0];
        if (name === ClassUtils.getClassName(HeroUpStarSuccessView)) {
            this._callUpStar = false;
            this._clearTimer();
            UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpen, this);
        }
    }

    private _clearTimer(): void {
        if (this._callUpStarResetTimer) {
            TimeMgr.Ins.remove(this._callUpStarResetTimer);
            this._callUpStarResetTimer = 0;
        }
    }

    protected onClose() {
        super.onClose();
        this._callUpStar = false;
        this._clearTimer();
    }
}