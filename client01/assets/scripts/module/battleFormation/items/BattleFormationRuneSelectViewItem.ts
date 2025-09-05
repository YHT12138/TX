/*
 * @Author: yg
 * @Date: 2022/09/29
 * @Description: 
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { RuneLO } from "../../../config/RuneLO";
import { BTN_COLOR, HERO_RUNE_LEVEL } from "../../../core/constant/ClientEnum";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { BattleFormationModule } from "../BattleFormationModule";
import { BattleFormationModuleEventType } from "../types/BattleFormationModuleEventType";

const { ccclass, property } = cc._decorator;

export interface IBattleFormationRuneSelectViewItemData {
    runeData: Rune_GameDef_S2C;
    runeConfig: RuneLO;
    type: number;
    level: number;
    heroUuid: string;
    pos: number;
    haveWearRune: boolean;
    num: number;
    /**是否为当前穿戴护身符 */
    isWearRune: boolean;
    /**队伍id，多队伍英雄培养用 */
    teamId?: number;
}

@ccclass
export class BattleFormationRuneSelectViewItem extends BaseComponent implements IListItem {
    @property(cc.Label)
    runeName: cc.Label = undefined
    @property(cc.Label)
    haveNum: cc.Label = undefined
    @property(ListView)
    attrList: ListView = undefined
    @property(CommonButtonComponent)
    operateBtn: CommonButtonComponent = undefined
    @property(GameSprite)
    runeIcon: GameSprite = undefined
    @property(GameSprite)
    bigBg: GameSprite = undefined
    @property(GameSprite)
    nameBg: GameSprite = undefined
    @property(cc.Node)
    numGroup: cc.Node = undefined
    @property(cc.Label)
    runeLevel: cc.Label = undefined


    public index: number;
    private _data: IBattleFormationRuneSelectViewItemData;

    public get data(): IBattleFormationRuneSelectViewItemData {
        return this._data;
    }

    public set data(data: IBattleFormationRuneSelectViewItemData) {
        this.setData(data);
    }

    public setData(data: IBattleFormationRuneSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        if (data.isWearRune) {
            this.operateBtn.string = i18n('拆 卸');
            this.bigBg.source = 'resources/ui/common/common/phb_img_mcdi3';
            this.numGroup.opacity = 0;
            this.runeName.node.color = (new cc.Color()).fromHEX('ffd77d');
            this.nameBg.source = 'rune/ui/fuwen_img_chengdi';
            this.operateBtn.color = BTN_COLOR.GREEN;
        }
        else {
            this.runeName.node.color = (new cc.Color()).fromHEX('fbdf9f');
            this.bigBg.source = 'resources/ui/common/common/common_img_touxiangditu';
            this.numGroup.opacity = 255;
            this.nameBg.source = 'rank/ui/rank/phb_img_mingzik';
            if (data.haveWearRune) {
                this.operateBtn.string = i18n('替 换');
            } else {
                this.operateBtn.string = i18n('穿 戴');
            }
            this.operateBtn.color = BTN_COLOR.YELLOW;
        }
        //名字
        this.runeName.string = data.runeConfig.name;
        this.runeLevel.string = HERO_RUNE_LEVEL[data.runeConfig.level];

        //属性
        let attrs: number[][] = JSON.parse(data.runeConfig.attr);
        let attrList: IHeroAttrItemComponentData[] = [];
        attrs.forEach((attr) => {
            let type = attr[0];
            let value = attr[1];
            attrList.push({ type: type, value: value, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
        })
        data.runeData.choseAttr?.foreach?.((type, value) => {
            attrList.push({ type: type, value: value, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
        })
        this.attrList.setItemComponent(HeroAttrItemComponent);
        this.attrList.dataProvider = attrList;
        //图标
        this.runeIcon.source = ResPathUtils.getShuzhiPath(data.runeConfig.icon);
        //数量
        this.haveNum.string = data.num.toString();
    }

    public onEnable(): void {
        this.operateBtn.addListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
    }

    public onDisable(): void {
        this.operateBtn.removeListener(BtnEventType.OnTouchTap, this._onOperateBtnClick, this);
    }

    private _onOperateBtnClick() {
        if (this.data.isWearRune) {
            BattleFormationModule.Ins.teamHeroChangeRune(this.data.teamId, this.data.heroUuid, this.data.pos);
        } else {
            BattleFormationModule.Ins.teamHeroChangeRune(this.data.teamId, this.data.heroUuid, this.data.pos, this.data.runeData.uuid);
        }
        BattleFormationModule.Ins.dispatchEvent(BattleFormationModuleEventType.CloseRuneSelectView);
    }
}