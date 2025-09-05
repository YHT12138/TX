import { AttributeDescLO } from "../../config/AttributeDescLO";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { EAttrType_Battle_Enum } from "../../proxy/proto/BattleProto";
import { Hero_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { ListView } from "../../component/ui/list/ListView";
import { ATTR_CONFIG } from "../../core/constant/ClientEnum";
import { BaseView } from "../../core/view/compoment/BaseView";
import { HandBookMagicAttrComp, HandBookMagicAttrCompData } from "./items/HandBookMagicAttrComp";
import { HandBookMagicalDetailViewData } from "./HandBookMagicDetailView";
import { ISkillItemData, SkillItemComponent } from "../common/component/SkillItemComponent";
import { MagicalLO } from "../../config/MagicalLO";
import { MagicalPoolLO } from "../../config/MagicalPoolLO";
import { MagicalUpstarLO } from "../../config/MagicalUpstarLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { GeneralConfig } from "../../core/constant/GeneralConfig";


@RefClass
export class HandBookMagicAttrDetailView extends BaseView {

    private _touchNode: cc.Node;
    private _basicAttrList: ListView;
    private _heroSkills: ListView;
    private _skillSomeNode: cc.Node;


    public constructor() {
        super()
        this.skinName = 'handBook/prefabs/view/handBookMagicAttrDetailView'
    }



    /**
     * @description: 初始化
     * @param root
     */
    public init(root: cc.Node) {
        super.init(root);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HandBookMagicAttrComp);
        this._touchNode = this.ResBase.getNode("touchNode");
        this._heroSkills = this.ResBase.getComponent("heroSkills", ListView);
        this._heroSkills.setItemComponent(SkillItemComponent)
        this._skillSomeNode = this.ResBase.getNode("skillSomeNode");

    }


    initRunData(args: HandBookMagicalDetailViewData) {

        let magicalCode = args.magicalCode;
        let magicalConfig = MagicalLO.get(magicalCode);
        let poolNum = JSON.parse(magicalConfig.initEntryNum)[0]

        let idArr = []
        MagicalPoolLO.store.foreach((key, value) => {
            if (value.poolId == poolNum) {
                idArr.push(value.id)
            }
        })
        let skill = [];
        let dictionaryAttrMax = new Dictionary<number, number>()
        let dictionaryAttrMin = new Dictionary<number, number>()

        idArr.forEach((id) => {
            MagicalUpstarLO.store.forEach((value) => {
                if (value.code == id) {
                    //技能
                    if (value.skill != 0) {
                        if (value.level == 5) {
                            skill.push(value.skill)
                        }
                        return
                    }
                    //原始数据
                    if (value.level == 0) {
                        let attr = JSON.parse(value.attr)[0]
                        let type = attr[0]
                        let num = attr[1]
                        if (dictionaryAttrMin.getValue(type)) {
                            let cur = dictionaryAttrMin.getValue(type);
                            cur += num
                            dictionaryAttrMin.setValue(type, cur)
                        }
                        else {
                            dictionaryAttrMin.setValue(type, num)
                        }
                    }
                    else if (value.level == 5) {
                        let attr = JSON.parse(value.attr)[0]
                        let type = attr[0]
                        let num = attr[1]
                        if (dictionaryAttrMax.getValue(type)) {
                            let cur = dictionaryAttrMax.getValue(type);
                            cur += num
                            dictionaryAttrMax.setValue(type, cur)

                        }
                        else {
                            dictionaryAttrMax.setValue(type, num)
                        }
                    }
                }

            })
        })

        if (skill.length > 0) {
            this._heroSkills.node.active = true;
            this._skillSomeNode.active = true
            let skillList = [];
            skill.forEach((code) => {
                let data: ISkillItemData = {
                    code: code
                }
                skillList.push(data)
            })
            this._heroSkills.dataProvider = skillList
        }
        else {
            this._heroSkills.node.active = false
            this._skillSomeNode.active = false
        }

        let attrMainList = []
        dictionaryAttrMin.foreach((key, value) => {
            let name = i18n(ATTR_CONFIG[key]?.name) ?? `${key}`
            let numMin = GeneralConfig.getAttrValueStr(key, value, 2);
            let numMax = GeneralConfig.getAttrValueStr(key, dictionaryAttrMax.getValue(key), 2);
            let data: HandBookMagicAttrCompData = {
                name: name,
                value1: numMin,
                valueMax: numMax,
                color: magicalConfig.color
            }
            attrMainList.push(data);
        })

        this._basicAttrList.dataProvider = attrMainList

    }

    addEvents() {
        super.addEvents();
        this._touchNode.on(cc.Node.EventType.TOUCH_END, this.close, this);
    }

    removeEvents() {
        super.removeEvents();
        this._touchNode.off(cc.Node.EventType.TOUCH_END, this.close, this);
    }

}