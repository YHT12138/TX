import { BaseComponent } from "../../extension/components/BaseComponent";
import { ListView } from "../../component/ui/list/ListView";
import { RuneLO } from "../../config/RuneLO";
import { RuneSuitLO } from "../../config/RuneSuitLO";
import { SkillBaseLO } from "../../config/SkillBaseLO";
import { HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PutDownRune_Rune_C2S } from "../../proxy/proto/RuneProto";
import { RuneProxy } from "../../proxy/proxy/RuneProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { SkillItemComponent } from "../common/component/SkillItemComponent";
import { RuneSkillStarComp } from "./RuneSkillStarComp";
import { GameSpine } from "../../extension/game/GameSpine";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";
import { GameButton } from "../../extension/game/GameButton";
import { RuneCombineLO } from "../../config/RuneCombineLO";
import { UIMgr } from "../../core/manager/UIMgr";
import { IRuneCombineCustomAttrPreviewViewData, RuneCombineCustomAttrPreviewView } from "./RuneCombineCustomAttrPreviewView";
import { UILayerType } from "../../extension/view/types/UILayerType";


const { ccclass, property } = cc._decorator;



export interface RuneHandBookItemCompData {
    itemType: number//0是技能  1是护身符
    skillData: RuneSuitLO,
    runeData: RuneLO
}

@ccclass
export class RuneHandBookItemComp extends BaseComponent {
    //总
    @property(cc.Label)
    lb_name: cc.Label = undefined

    //护身符
    @property(GameSprite)
    runeIcon: GameSprite = undefined

    @property(GameSpine)
    runeEffect: GameSpine = undefined

    @property(ListView)
    attrList: ListView = undefined

    @property(cc.Node)
    runePartNode: cc.Node = undefined

    //技能
    // @property(cc.Node)
    // SkillPartNode: cc.Node = undefined


    // @property(cc.Label)
    // lb_haveNum: cc.Label = undefined

    // @property(SkillItemComponent)
    // skillComp: SkillItemComponent = undefined;

    // @property(cc.Label)
    // skillDesc: cc.Label = undefined


    // @property(RuneSkillStarComp)
    // skillStar: RuneSkillStarComp = undefined



    @property(cc.Label)
    runeLevel: cc.Label = undefined

    @property(cc.Widget)
    runeLevelWidget: cc.Widget = undefined
    private _data: RuneHandBookItemCompData = undefined

    @property(GameButton)
    customAttrPreviewBtn: GameButton = undefined

    get data() {
        return this._data
    }

    set data(value: RuneHandBookItemCompData) {
        this._data = value

        if (value.itemType == 0) {
            this.updateSkill();
            // this.SkillPartNode.active = true
            this.runePartNode.active = false
        }
        else if (value.itemType == 1) {
            this.udpateRune()
            // this.SkillPartNode.active = false
            this.runePartNode.active = true
        }

    }


    updateSkill() {
        let skillInfo = this._data.skillData;

        let skillGroup = JSON.parse(skillInfo.suit)
        let skillCode = JSON.parse(skillInfo.skill)[0]
        let a = SkillBaseLO.get(skillCode)
        // this.skillStar.setData(skillGroup);
        this.lb_name.string = a.name
        // this.skillDesc.string = a.desc
        // this.lb_haveNum.string = String(skillInfo.level)


        // this.skillComp.setData({ code: skillCode, showSkillType: false })


    }

    udpateRune() {
        let data = this._data.runeData;
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, data.code) as HeroRuneDataLoader;

        this.lb_name.string = loader.name
        this.runeIcon.source = loader.icon
        this.runeLevel.string = HERO_RUNE_LEVEL[loader.level]
        // this.runeLevelWidget.updateAlignment()
        if (this.runeEffect) {
            if (loader.effectSource) {
                this.runeEffect.node.active = true;
                this.runeEffect.source = loader.effectSource;
                this.runeEffect.play(loader.effectAnim, true, false);
                // 特效里包含了等级文本
                this.runeLevel.string = '';
            } else {
                this.runeEffect.node.active = false;
            }
        }

        let attr = JSON.parse(data.attr)
        let dataList = []
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            dataList.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
        })

        this.attrList.dataProvider = dataList

        if (this.customAttrPreviewBtn) {
            this.customAttrPreviewBtn.node.active = !!RuneCombineLO.get(loader.code);
        }
    }

    public onEnable(): void {
        if (this.customAttrPreviewBtn) {
            this.customAttrPreviewBtn.addListener(BtnEventType.OnTouchTap, this._onCustomAttrPreviewBtnClick, this);
        }
    }

    public onDisable(): void {
        if (this.customAttrPreviewBtn) {
            this.customAttrPreviewBtn.removeListener(BtnEventType.OnTouchTap, this._onCustomAttrPreviewBtnClick, this);
        }
    }

    private _onCustomAttrPreviewBtnClick(): void {
        if (this.data?.runeData?.code) {
            let node = this.customAttrPreviewBtn.node;
            let worldPos = node.parent.convertToWorldSpaceAR(node.position);
            let param: IRuneCombineCustomAttrPreviewViewData = {
                code: this.data.runeData.code,
                posInfo: new cc.Vec4(worldPos.x, worldPos.y, node.width, node.height)
            }
            UIMgr.Ins.open(RuneCombineCustomAttrPreviewView, UILayerType.Tooltip, param);
        }
    }
}