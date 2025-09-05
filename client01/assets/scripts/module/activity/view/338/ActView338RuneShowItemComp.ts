import { ListView } from "../../../../component/ui/list/ListView";
import { ItemLO } from "../../../../config/ItemLO";
import { RuneLO } from "../../../../config/RuneLO";
import { BTN_COLOR, HERO_RUNE_LEVEL } from "../../../../core/constant/ClientEnum";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { EPropType_Prop_Enum } from "../../../../proxy/proto/PropProto";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../../../common/entites/loader/HeroRuneDataLoader";
import { HeroModule } from "../../../hero/HeroModule";
import { RuneModule } from "../../../rune/RuneModule";
import { RuneShowItemCompData } from "../../../rune/RuneShowItemComp";
import { RuneModuleEventType } from "../../../rune/types/RuneModuleEventType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";
import { Act338AttrSelectPanel } from "./Act338AttrSelectPanel";
import { RuneSelect_Type } from "./ActView338RuneSelect";

const { ccclass, property } = cc._decorator;

export interface ActView338RuneShowItemCompData extends RuneShowItemCompData {
    drawingConfig?: {
        code: number,
        num: number
    },
    weared: number,
    runeSelectType: RuneSelect_Type
    isSelected: boolean
}

@ccclass
export default class ActView338RuneShowItemComp extends BaseComponent {
    @property(cc.Label)
    lb_name: cc.Label = undefined

    @property(cc.Label)
    lb_haveNum: cc.Label = undefined

    @property(ListView)
    attrList: ListView = undefined

    @property(CommonButtonComponent)
    btn_Node: CommonButtonComponent = undefined

    @property(GameSprite)
    runeIcon: GameSprite = undefined

    @property(GameSprite)
    bigBg: GameSprite = undefined

    @property(GameSprite)
    nameBg: GameSprite = undefined

    @property(cc.Node)
    numNode: cc.Node = undefined

    @property(cc.Label)
    runeLevel: cc.Label = undefined

    @property(cc.Label)
    belong_name: cc.Label = undefined

    @property(GameSprite)
    runeFlag: GameSprite = undefined

    @property(GameLabel)
    public level6Attr: GameLabel = undefined;

    @property(GameLabel)
    public desc: GameLabel = undefined;

    @property(GameSpine)
    public runeEffect: GameSpine = undefined;

    private _data: ActView338RuneShowItemCompData = null;

    set data(value: ActView338RuneShowItemCompData) {
        if (!value) return;
        this._data = value;
        this.updateItem();
    }

    get data() {
        return this._data;
    }

    updateItem() {
        let data = this._data;

        this.btn_Node.string = data.runeSelectType == RuneSelect_Type.Put_On ? i18n('放 入') : i18n('选 择');

        this.level6Attr.node.active = false

        this.desc.node.active = false
        if (this._data.drawingConfig) {
            this.runeEffect.node.active = false;
            this.runeFlag.node.active = false;
            this.belong_name.node.active = false;
            this.bigBg.source = 'resources/ui/common/common/common_img_touxiangditu';
            if (data.runeSelectType == RuneSelect_Type.Put_On) {
                this.numNode.opacity = 255;
                this.lb_name.node.color = (new cc.Color()).fromHEX('ffd77d');

                this.nameBg.source = 'rank/ui/rank/phb_img_mingzik';

                this.btn_Node.color = BTN_COLOR.YELLOW;

                if (data.drawingConfig.code == ActivityModule.Ins.actTargetDrawingCode) {
                    this.btn_Node.color = BTN_COLOR.GRAY;
                    this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
                    this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
                    this.btn_Node.string = i18n('已放入')
                }

            } else {
                this.numNode.opacity = 255;
                this.lb_name.node.color = (new cc.Color()).fromHEX('fbdf9f');
                this.nameBg.source = 'rank/ui/rank/phb_img_mingzik';
                this.btn_Node.color = BTN_COLOR.YELLOW;
                if (data.drawingConfig.code == ActivityModule.Ins.actTargetRuneCode) {
                    this.btn_Node.color = BTN_COLOR.GRAY;
                    this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
                    this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
                    this.btn_Node.string = i18n('已放入')
                }
                if (data.drawingConfig.code == ActivityModule.Ins.actTargetDrawingCode) {
                    this.btn_Node.color = BTN_COLOR.GRAY;
                    this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
                    this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
                    this.btn_Node.string = i18n('已选择')
                }

            }

            let config = ItemLO.get(this._data.drawingConfig.code)

            this.lb_name.string = config.name;
            this.runeLevel.string = "";

            

            this.attrList.dataProvider = [];
            let effect = JSON.parse(config.effect)
            let runeCode = effect[0]

            let runeConfig = RuneLO.get(runeCode)
            if (runeConfig) {
                let attr = JSON.parse(runeConfig.attr);
                let attrList = [];
                attr.forEach((value, index) => {
                    let type = value[0];
                    let num = value[1];
                    attrList.push({ type: type, value: num, valuePrefix: "+", showAttrIcon: false, toFixed: 2 });
                })
                this.attrList.dataProvider = attrList;
                this.level6Attr.node.active = runeConfig.level >= 6
            }
            
            if (config.type == EPropType_Prop_Enum.EPropTypeDrawing) {
                this.attrList.node.active = false;
                this.level6Attr.node.active = false;
                this.desc.node.active = true
                this.desc.string = config.desc;
            }





            this.runeIcon.source = ResPathUtils.getShuzhiPath(config.icon);


            this.lb_haveNum.node.parent.active = true;
            this.lb_haveNum.string = EntityDataLoader.Ins.getDataLoader({
                type: EEntityType_Common_Enum.EEntityTypeItem,
                code: this._data.drawingConfig.code
            }).hasNum + ""

        } else {
            this.bigBg.source = 'resources/ui/common/common/common_img_touxiangditu';
            this.attrList.node.active = true;
            if (data.runeSelectType == RuneSelect_Type.Put_On && data.runeData.heroUuid) {
                // this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
                this.numNode.opacity = 0;
                this.lb_name.node.color = (new cc.Color()).fromHEX('ffd77d');

                this.belong_name.node.active = true;
                this.belong_name.string = `(${HeroModule.Ins.getHeroNameFromCode(HeroModule.Ins.getHero(data.runeData.heroUuid).code)})`;
                // this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
                this.nameBg.source = 'rank/ui/rank/phb_img_mingzik';

                this.runeFlag.node.active = true;

                this.btn_Node.color = BTN_COLOR.GRAY;
            } else {
                // this.bigBg.source = 'resources/ui/common/common/common_img_touxiangditu';
                this.numNode.opacity = 255;
                this.lb_name.node.color = (new cc.Color()).fromHEX('fbdf9f');
                this.nameBg.source = 'rank/ui/rank/phb_img_mingzik';
                this.btn_Node.color = BTN_COLOR.YELLOW;
                this.runeFlag.node.active = false;
                this.belong_name.node.active = false;
                if ((data.runeSelectType == RuneSelect_Type.Put_On && data.runeData?.uuid == ActivityModule.Ins.actOriginRuneUuid) || (data.runeSelectType == RuneSelect_Type.Select && data.runeConfig.code == ActivityModule.Ins.actTargetRuneCode)) {
                    this.btn_Node.color = BTN_COLOR.GRAY;
                    this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
                    this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
                    this.btn_Node.string = data.runeSelectType == RuneSelect_Type.Put_On ? i18n('已放入') : i18n('已选择');
                }
            }

            this.lb_name.string = data.runeConfig.name;
            this.runeLevel.string = HERO_RUNE_LEVEL[data.runeConfig.level];

            // let config = ItemLO.get(this._data.drawingConfig.code)
            // if(config.type == EPropType_Prop_Enum.EPropTypeDrawing){
            //     this.attrList.node.active = false;
            //     this.level6Attr.node.active = false;
            //     this.desc.node.active = true
            //     this.desc.string = config.desc;
            // }
            let attr = JSON.parse(data.runeConfig.attr);
            let attrList = [];
            attr.forEach((value, index) => {
                let type = value[0];
                let num = value[1];
                attrList.push({ type: type, value: num, valuePrefix: "+", showAttrIcon: false, toFixed: 2 });
            })
            data.runeData?.choseAttr?.foreach?.((type, value) => {
                attrList.push({ type: type, value: value, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
            })
            this.attrList.dataProvider = attrList;
            this.runeIcon.source = ResPathUtils.getShuzhiPath(data.runeConfig.icon);

            if (!data.runeData) {
                this.lb_haveNum.node.parent.active = false;
            } else {
                this.lb_haveNum.node.parent.active = true;
                this.lb_haveNum.string = String(data.runeData.num);
            }

            this.level6Attr.node.active = data.runeConfig.level >= 6 && data.runeSelectType == RuneSelect_Type.Select

            if (this.runeEffect) {
                let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, data.runeConfig.code) as HeroRuneDataLoader;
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

        }

    }

    onEnable() {
        this.btn_Node.addListener(BtnEventType.OnTouchTap, this.funcBtn, this);
    }

    onDisable() {
        this.btn_Node.removeListener(BtnEventType.OnTouchTap, this.funcBtn, this);
    }

    funcBtn() {
        if (this.data.drawingConfig) {
            if (this.data.runeSelectType == RuneSelect_Type.Put_On) {
                if (this._data.drawingConfig.code == ActivityModule.Ins.actTargetDrawingCode) {
                    PopMgr.Ins.show(i18n("该图纸已选择"));
                    return;
                }
                if (!ActivityModule.Ins.actTargetDrawingCode) {
                    ActivityModule.Ins.actTargetRuneCode = 0
                }
                ActivityModule.Ins.actTargetDrawingCode = this._data.drawingConfig.code
                ActivityModule.Ins.actOriginRuneUuid = ""
            } else {
                if (this._data.drawingConfig.code == ActivityModule.Ins.actTargetRuneCode) {
                    PopMgr.Ins.show(i18n("该图纸已选择"));
                    return;
                }
                ActivityModule.Ins.actTargetRuneCode = this._data.drawingConfig.code
            }
        } else {
            let data = {
                uuid: this._data.runeData && this._data.runeData.uuid,
                heroUuid: this._data.runeData && this._data.runeData.heroUuid,
                pos: this._data.pos
            }

            if (data.heroUuid) {
                PopMgr.Ins.show(i18n("未穿戴的护身符才可放入进行置换"));
                return;
            }

            if (this.data.runeSelectType == RuneSelect_Type.Put_On) {
                if (data.uuid == ActivityModule.Ins.actOriginRuneUuid) {
                    PopMgr.Ins.show(i18n("该护身符已放入"));
                    return;
                }
                if (!ActivityModule.Ins.actOriginRuneUuid) {
                    ActivityModule.Ins.actTargetRuneCode = 0
                }
                ActivityModule.Ins.actOriginRuneUuid = data.uuid;
                ActivityModule.Ins.actTargetDrawingCode = 0
            } else {

                if (this.data.runeConfig.level >= 6) {
                    UIMgr.Ins.open(Act338AttrSelectPanel, UILayerType.View, {
                        runeCode: this._data.runeConfig.code
                    })
                } else {
                    if (this._data.runeConfig.code == ActivityModule.Ins.actTargetRuneCode) {
                        PopMgr.Ins.show(i18n("该护身符已选择"));
                        return;
                    }
                    ActivityModule.Ins.actTargetRuneCode = this._data.runeConfig.code;
                }
            }

        }

        ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.DATA_UPDATE)
        RuneModule.Ins.dispatchEvent(RuneModuleEventType.CloseView);
    }
}
