




import { ListView } from "../../component/ui/list/ListView";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { GameSprite } from "../../extension/game/GameSprite";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { Vehicle_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { HeroStarComponent } from "../hero/HeroStarComponent";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "../hero/items/HeroUpgradeAttrItem";
import { HorseModule } from "./HorseModule";
import { HorseSkillItemComp, HorseSkillItemCompData } from "./comp/HorseSkillItemComp";
import { HorseSummonerItemComp } from "./comp/HorseSummonerItemComp";
export interface HorseUpStarSuccessViewData {
    preHorse: Vehicle_GameDef_S2C
    newHorse: Vehicle_GameDef_S2C
}
@RefClass
export class HorseUpStarSuccessView extends BasePanel {
    private _attrs: ListView;
    private _horseSkillItem: HorseSkillItemComp;
    private _skillList: ListView;

    private _heroStarBig: HeroStarComponent;
    private _tweenGroup: cc.Node;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _starEffect: GameSpine;
    private _titleEffect: GameSpine;
    private _closeTips: cc.Label;
    private _horseSummonerItem: HorseSummonerItemComp;
    private _skillNewNode: cc.Node;

    private _data: HorseUpStarSuccessViewData;

    private _tweenNode: cc.Node;
    private _tempPos = new cc.Vec3();

    public constructor() {
        super()
        this.skinName = 'horse/prefabs/horseUpStarSuccessView';
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(HeroUpgradeAttrItem);

        this._skillNewNode = this.ResBase.getNode("skillNewNode");
        this._horseSkillItem = this.ResBase.getComponent("horseSkillItem", HorseSkillItemComp);
        this._skillList = this.ResBase.getComponent("skillList", ListView);
        this._skillList.setItemComponent(HorseSkillItemComp);
        this._heroStarBig = this.ResBase.getComponent("heroStarBig", HeroStarComponent);
        this._tweenGroup = this.ResBase.getNode("tweenGroup");
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._starEffect = this.ResBase.getComponent("starEffect", GameSpine);
        this._titleEffect = this.ResBase.getComponent("titleEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);
        this._horseSummonerItem = this.ResBase.getComponent("horseSummonerItem", HorseSummonerItemComp);

        this._skillNewNode.active = false;
        this._titleEffect.source = 'hero/ui/spine/ui_shengxingchenggong_01/ui_shengxingchenggong_01';
    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    private _updateSkillNode() {
        let horseInfo = this._data.preHorse;
        let curStar = horseInfo.starLv;
        let horseCode = horseInfo.code;
        let curStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar);
        let curSkill: number[] = JSON.parse(curStarConfig.skill);


        let nextStarConfig = HorseModule.Ins.getHorseUpStarDataByCodeAndStar(horseCode, curStar + 1);
        let nextSkill: number[] = JSON.parse(nextStarConfig.skill);



        if (nextSkill.length != curSkill.length) {
            //激活技能
            let rightSkill = undefined;
            nextSkill.forEach((value) => {
                if (!curSkill.includes(value)) {
                    rightSkill = value;
                }
            })
            if (rightSkill) {
                this._horseSkillItem.node.active = true;
                this._horseSkillItem.data = { skillCode: rightSkill, isUnLock: true };
            }
            else {
                this._horseSkillItem.node.active = false;
            }
            this._skillNewNode.active = true;
            this._skillList.node.active = false;
        }
        else {
            this._skillNewNode.active = false;
            this._skillList.node.active = true;
            //技能升级
            let list = [];
            let span = 180;
            //满级和升级的区分
            if (nextStarConfig.costs) {
                for (let i = 0; i < 3; i++) {
                    let nOne = nextSkill[i];
                    let cOne = curSkill[i];
                    if (nOne && cOne && nOne != cOne) {
                        list.push(cOne);
                        list.push(nOne);
                        break
                    }
                }
            }
            else {
                list = nextSkill;
                span = 50;
            }
            this._skillList.getComponent(cc.Layout).spacingX = span;
            let dataList = [];
            list.forEach((value) => {
                let c: HorseSkillItemCompData = {
                    skillCode: value,
                    isUnLock: true
                }
                dataList.push(c);
            })
            this._skillList.dataProvider = dataList;
        }


    }

    public updateView(args?: HorseUpStarSuccessViewData) {
        super.updateView(args);
        if (!args) return;
        this._data = args;
        this.isClickMaskerToClose = false;

        let dataList: IHeroUpgradeAttrItemData[] = [];
        dataList.push({ name: i18n("星级："), leftAttr: this._data.preHorse.starLv, rightAttr: this._data.newHorse.starLv, showBackground: true });

        let newAtt = HorseModule.Ins.getHorseStarArrDic(this._data.newHorse.code, this._data.newHorse.starLv);
        let preAtt = HorseModule.Ins.getHorseStarArrDic(this._data.preHorse.code, this._data.preHorse.starLv);

        this._updateSkillNode();
        newAtt.foreach((key, value) => {
            let type = key;
            let preNUm = preAtt.getValue(type);
            if (preNUm != value) {
                dataList.push({
                    name: `${GeneralConfig.getAttrName(type)}：`,
                    leftAttr: GeneralConfig.getAttrValue(type, preAtt.getValue(type)),
                    leftAttrSuffix: GeneralConfig.getAttrSuffix(type),
                    rightAttr: GeneralConfig.getAttrValue(type, value),
                    rightAttrSuffix: GeneralConfig.getAttrSuffix(type),
                    formatValue: true
                });
            }
        })

        this._attrs.dataProvider = dataList;

        this._horseSummonerItem.setData(this._data.preHorse.code)

        let starLevel = this._data.newHorse.starLv;
        this._heroStarBig.data = { starLevel: starLevel };
        let starIndex = GeneralConfig.getHeroStarInfo(starLevel).num - 1;
        this._heroStarBig.stars.forEach((star, index) => {
            star.enabled = index != starIndex;
        });

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;
        this._prepareAnim();
    }



    private _prepareAnim(): void {
        // 标题动画播放完再显示模型
        UIUtils.setNodeRenderAble(this._modelGroup, false);
        UIUtils.setNodeRenderAble(this._maskNode, false);
        UIUtils.setNodeRenderAble(this._starEffect.node, false);
        UIUtils.setNodeRenderAble(this._titleEffect.node, false);
        UIUtils.setNodeRenderAble(this._closeTips.node, false);
    }

    private _doAnim(): void {
        UIUtils.setNodeRenderAble(this._titleEffect.node, true);
        this._titleEffect.node.getComponent(cc.Widget).updateAlignment();
        this._starEffect.node.getComponent(cc.Widget).updateAlignment();
        this._titleEffect.play('ui_shengxingchenggong_01', false, true);
        this._titleEffect.setCompleteListener(() => {
            UIUtils.setNodeRenderAble(this._modelGroup, true);
            UIUtils.setNodeRenderAble(this._maskNode, true);
            UIUtils.setNodeRenderAble(this._starEffect.node, true);
            // 模型动画
            cc.tween(this._modelGroup)
                .set({ opacity: 0 })
                .to(0.1, { opacity: 255 })
                .delay(0.3)
                .call(() => this._playStarTween())
                .start();
            // 遮罩动画
            let maskNode = this._maskNode;
            this._layoutGroup.getComponent(cc.Layout).enabled = false;
            maskNode.getComponent(cc.Layout).enabled = false;
            cc.Tween.stopAllByTarget(maskNode);
            let targetHeight = maskNode.height;
            cc.tween(maskNode)
                .set({ height: 0 })
                .to(0.4, { height: targetHeight })
                .call(() => {
                    UIUtils.setNodeRenderAble(this._closeTips.node, true);
                }).start();
        });
    }

    private _playStarTween(): void {
        this._clear();
        let starIndex = GeneralConfig.getHeroStarInfo(this._data.newHorse.starLv).num - 1;
        let targetStarNode = this._heroStarBig.stars[starIndex].node;
        this._tweenNode = cc.instantiate(targetStarNode);
        this._tweenGroup.addChild(this._tweenNode);
        this._tweenNode.getComponent(GameSprite).enabled = true;
        this._tweenNode.scale = 10;
        targetStarNode.parent.convertToWorldSpaceAR(targetStarNode.position, this._tempPos);
        this._tweenNode.setPosition(this._tweenNode.parent.convertToNodeSpaceAR(this._tempPos));

        cc.tween(this._tweenNode)
            .to(0.2, { scale: targetStarNode.scale * this._heroStarBig.node.parent.scale })
            .call(() => {
                this._tweenNode.getComponent(GameSprite).enabled = false;
                targetStarNode.getComponent(GameSprite).enabled = true;
                this.isClickMaskerToClose = true;
            }).start();
    }

    private _onViewOpenAnimationDone(uiMgr: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }

    private _clear(): void {
        if (this._tweenNode) {
            cc.Tween.stopAllByTarget(this._tweenNode);
            this._tweenNode.destroy();
            this._tweenNode = undefined;
        }
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }
}