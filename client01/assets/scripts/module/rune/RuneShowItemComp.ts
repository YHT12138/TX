import { BaseComponent } from "../../extension/components/BaseComponent";
import { ListView } from "../../component/ui/list/ListView";
import { RuneLO } from "../../config/RuneLO";
import { BTN_COLOR, HERO_RUNE_LEVEL } from "../../core/constant/ClientEnum";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../extension/game/GameSprite";
import { Rune_GameDef_S2C } from "../../proxy/proto/GameDefProto";
import { PutDownRune_Rune_C2S } from "../../proxy/proto/RuneProto";
import { RuneProxy } from "../../proxy/proxy/RuneProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GameSpine } from "../../extension/game/GameSpine";
import { EntityDataLoader } from "../common/entites/EntityDataLoader";
import { EEntityType_Common_Enum } from "../../proxy/proto/CommonProto";
import { HeroRuneDataLoader } from "../common/entites/loader/HeroRuneDataLoader";


const { ccclass, property } = cc._decorator;


export interface RuneShowItemCompData {
    runeData: Rune_GameDef_S2C,
    runeConfig: RuneLO,
    type: number,
    level: number,
    heroUUid: string,
    pos: number,
    have: boolean
}


@ccclass
export default class RuneShowItemComp extends BaseComponent {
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

    @property(GameSpine)
    runeEffect: GameSpine = undefined

    @property(GameSprite)
    bigBg: GameSprite = undefined

    @property(GameSprite)
    nameBg: GameSprite = undefined

    @property(cc.Node)
    numNode: cc.Node = undefined


    @property(cc.Label)
    runeLevel: cc.Label = undefined




    private _data: RuneShowItemCompData = null;

    set data(value: RuneShowItemCompData) {
        if (!value) return
        this._data = value;
        this.updateItem()


    }

    get data() {
        return this._data
    }

    updateItem() {
        let data = this._data
        //按钮
        if (data.heroUUid == data.runeData.heroUuid) {
            this.btn_Node.string = i18n('拆 卸')
            this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3'
            this.numNode.opacity = 0
            // this.lb_name.node.color = (new cc.Color()).fromHEX('2A2A36')
            // this.nameBg.source = 'rune/ui/fuwen_img_chengdi'
            this.btn_Node.color = BTN_COLOR.TASK_DAILY
        }
        else {
            // this.lb_name.node.color = (new cc.Color()).fromHEX('2A2A36')
            this.bigBg.source = 'resources/ui/common/common/common_img_touxiangditu'
            this.numNode.opacity = 255
            // this.nameBg.source = 'rank/ui/rank/phb_img_mingzik'
            if (data.have) {
                this.btn_Node.string = i18n('替 换')
                this.btn_Node.color = BTN_COLOR.TASK_DAILY
            }
            else {
                this.btn_Node.string = i18n('穿 戴')
                this.btn_Node.color = BTN_COLOR.TASK_DAILY
            }
        }

        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, data.runeConfig.code) as HeroRuneDataLoader;
        
        //名字
        this.lb_name.string = loader.name;
        this.runeLevel.string = HERO_RUNE_LEVEL[loader.level]
       
        //属性
        let attr = JSON.parse(data.runeConfig.attr)
        let attrList = []
        attr.forEach((value, index) => {
            let type = value[0];
            let num = value[1];
            attrList.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false,toFixed:2 });
        })
        data.runeData.choseAttr?.foreach?.((type, value) => {
            attrList.push({ type: type, value: value, valuePrefix: '+', showAttrIcon: false,toFixed:2 });
        })
        this.attrList.dataProvider = attrList;
        //图标
        this.runeIcon.source = loader.icon
        //数量
        this.lb_haveNum.string = String(data.runeData.num)
        // 特效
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
    }


    onEnable() {
        this.btn_Node.addListener(BtnEventType.OnTouchTap, this.funcBtn, this)
    }

    onDisable() {
        this.btn_Node.removeListener(BtnEventType.OnTouchTap, this.funcBtn, this)

    }

    funcBtn() {
        let data = {
            uuid: this._data.runeData.uuid,
            heroUuid: this._data.heroUUid,
            pos: this._data.pos
        }

        if (this._data.heroUUid == this.data.runeData.heroUuid) {
            //卸下
            RuneProxy.Ins.PutDownRuneRequest(data, [])
        }
        else {
            //佩戴
            RuneProxy.Ins.PutOnRuneRequest(data, [])
        }

    }



}