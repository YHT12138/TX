import { ListView } from "../../component/ui/list/ListView";
import { HeroAwakeLO } from "../../config/HeroAwakeLO";
import { HeroLO } from "../../config/HeroLO";
import { GeneralConfig } from "../../core/constant/GeneralConfig";
import { UIMgr } from "../../core/manager/UIMgr";
import { UIUtils } from "../../core/utils/UIUtils";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { GameSpine } from "../../extension/game/GameSpine";
import { RoleSpine } from "../../extension/game/RoleSpine";
import { UIEventType } from "../../extension/view/types/UIEventType";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ISkillItemData, SkillItemComponent } from "../common/component/SkillItemComponent";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "./HeroDynamicModel";
import { HeroModule } from "./HeroModule";
import { HeroSkillAwakeComp, IHeroAwakeSkillItemData } from "./HeroSkillAwakeComp";
import { HeroUpgradeAttrItem, IHeroUpgradeAttrItemData } from "./items/HeroUpgradeAttrItem";



export interface IHeroAwakeSuccessViewData {
    heroUUid: string;
    oldSkill: ISkillItemData,
    newSkill: IHeroAwakeSkillItemData,
    /**觉醒后等级 */
    curAwakeLevel: number
}



@RefClass
export class HeroAwakeSuccessView extends BasePanel {
    private _heroDynamicModel: HeroDynamicModel;
    private _attrs: ListView;
    private _skillItem_old: SkillItemComponent;
    private _heroSkillAwakeItem: HeroSkillAwakeComp;

    private _curHero: Hero_GameDef_S2C;
    private _data: IHeroAwakeSuccessViewData = undefined


    private _tweenGroup: cc.Node;
    private _modelGroup: cc.Node;
    private _layoutGroup: cc.Node;
    private _maskNode: cc.Node;
    private _starEffect: GameSpine;
    private _closeTips: cc.Label;
    private _skills: cc.Node;


    public constructor() {
        super()
        this.skinName = 'hero/prefabs/heroAwakeSuccessView'
    }

    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._heroDynamicModel = this.ResBase.getComponent("heroDynamicModel", HeroDynamicModel);
        this._attrs = this.ResBase.getComponent("attrs", ListView);
        this._attrs.setItemComponent(HeroUpgradeAttrItem);
        this._skillItem_old = this.ResBase.getComponent("skillItem", SkillItemComponent);
        this._heroSkillAwakeItem = this.ResBase.getComponent("heroSkillAwakeItem", HeroSkillAwakeComp);


        this._tweenGroup = this.ResBase.getNode("tweenGroup");
        this._modelGroup = this.ResBase.getNode("modelGroup");
        this._layoutGroup = this.ResBase.getNode("layoutGroup");
        this._maskNode = this.ResBase.getNode("maskNode");
        this._starEffect = this.ResBase.getComponent("starEffect", GameSpine);
        this._closeTips = this.ResBase.getComponent("closeTips", cc.Label);

        this._skills = this.ResBase.getNode("skills");

    }


    updateView(args: IHeroAwakeSuccessViewData) {
        this._data = args
        this._curHero = HeroModule.Ins.getHero(args.heroUUid);
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHero, code: this._curHero.code, uuid: this._curHero.uuid }) as HeroDataLoader;
        this._heroDynamicModel.model = loader.model;
        this.updateSkill()

        let heroConfig = HeroLO.get(this._curHero.code)
        let subType = heroConfig.subType


        let curLevel_Awake = this._data.curAwakeLevel
        let store = HeroAwakeLO.store
        let preConfig: HeroAwakeLO = undefined
        let curConfig: HeroAwakeLO = undefined
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == subType && curLevel_Awake == info.awakeLevel) {
                curConfig = info
                break
            }
        }

        //前一关可以为空
        for (let i = 0; i < store.length; i++) {
            let info = store[i]
            if (info.subType == subType && curLevel_Awake - 1 == info.awakeLevel) {
                preConfig = info
                break
            }
        }
        let curAttr = JSON.parse(curConfig.attr)
        let preAttr = undefined
        if (preConfig) {
            preAttr = JSON.parse(preConfig.attr)
        }

        let dataList = []
        for (let i = 0; i < curAttr.length; i++) {
            let info = curAttr[i];
            let type = info[0]
            let name = GeneralConfig.getAttrName(type);
            let rightNum = GeneralConfig.getAttrValue(type, info[1], 2)
            let leftNum = 0
            if (preAttr) {
                let preInfo = preAttr[i];
                leftNum = GeneralConfig.getAttrValue(type, preInfo[1], 2)
            }

            let attData: IHeroUpgradeAttrItemData = {
                name: name + ':',
                leftAttr: leftNum,
                rightAttr: rightNum
            }
            dataList.push(attData)
        }

        this._attrs.dataProvider = dataList;

        this._layoutGroup.getComponent(cc.Layout).enabled = true;
        this._maskNode.getComponent(cc.Layout).enabled = true;

        this._prepareAnim()
    }

    updateSkill() {
        this._skillItem_old.data = this._data.oldSkill
        this._heroSkillAwakeItem.data = this._data.newSkill
    }

    protected addEvents(): void {
        super.addEvents();
        UIMgr.Ins.addListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        UIMgr.Ins.removeListener(UIEventType.OpenAnimationDone, this._onViewOpenAnimationDone, this);
    }

    private _prepareAnim(): void {

    }

    private _doAnim(): void {
        this._starEffect.node.getComponent(cc.Widget).updateAlignment();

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
    }




    private _onViewOpenAnimationDone(uiMgr: UIMgr, args: any[]): void {
        if (args[0] == this.name) {
            this._doAnim();
        }
    }


    protected onClose(): void {
        super.onClose();

    }




}