/*
 * @Author: yg
 * @Date: 2022/09/16
 * @Description: 主公战斗技能详情界面
 */

import { ListView } from "../../../component/ui/list/ListView";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameSprite } from "../../../extension/game/GameSprite";
import { ESkillActionType_Battle_Enum } from "../../../proxy/proto/BattleProto";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { SummonerModule } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerProxyCallEnum } from "../types/SummonerProxyCallEnum";

export interface ISummonerSkillDetailPanelData {
    id: number;
}

@RefClass
export class SummonerSkillDetailPanel extends BasePanel {
    private _skillIcon: GameSprite;
    private _skillName: cc.Label;
    private _skillType: cc.Label;
    private _AttrGroup: cc.Node;
    private _attrList: ListView;
    private _skillDesc: cc.Label;
    private _btnGroup: cc.Node;
    private _activeBtn: ColorCostBtnComponent;

    private _cfg: SummonerDestinyLO;
    private _curCost: number[][];

    public constructor() {
        super();
        this.skinName = "summoner/prefabs/summonerSkillDetailPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._skillIcon = this.ResBase.getComponent("skillIcon", GameSprite);
        this._skillName = this.ResBase.getComponent("skillName", cc.Label);
        this._skillType = this.ResBase.getComponent("skillType", cc.Label);
        this._AttrGroup = this.ResBase.getNode("AttrGroup");
        this._attrList = this.ResBase.getComponent("attrList", ListView);
        this._attrList.setItemComponent(HeroAttrItemComponent);
        this._skillDesc = this.ResBase.getComponent("skillDesc", cc.Label);
        this._btnGroup = this.ResBase.getNode("btnGroup");
        this._activeBtn = this.ResBase.getComponent("activeBtn", ColorCostBtnComponent);
    }

    protected addEvents(): void {
        super.addEvents();

        this._activeBtn.addListener(BtnEventType.OnTouchTap, this._onActivebBtnClick, this);

        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateBtnState, this);
    }

    protected removeEvents(): void {
        super.removeEvents();

        this._activeBtn.removeListener(BtnEventType.OnTouchTap, this._onActivebBtnClick, this);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerInfoUpdate, this._updateBtnState, this);
    }

    public updateView(arg?: ISummonerSkillDetailPanelData): void {
        super.updateView(arg);
        this._cfg = SummonerDestinyLO.get(arg?.id);
        if (!this._cfg?.desSkill) return;

        this._updateSkillInfo();
        this._updateAttrInfo();
        this._updateBtnState();
    }

    private _updateSkillInfo(): void {
        if (!this._cfg) return;

        let skillCode: number = JSON.parse(this._cfg.desSkill)[0];
        let skillCfg = SkillBaseLO.get(skillCode);
        if (skillCfg) {
            this._skillIcon.source = ResPathUtils.getShuzhiPath(skillCfg.iconName);
            this._skillName.string = skillCfg.name;
            this._skillType.string = skillCfg.action == ESkillActionType_Battle_Enum.Action ? i18n('主动效果') : i18n('被动效果');
            this._skillDesc.string = skillCfg.desc;
        }
    }

    private _updateAttrInfo(): void {
        if (!this._cfg) return;

        let show = !!this._cfg.baseAttr;
        this._AttrGroup.active = show;
        if (show) {
            let listData: IHeroAttrItemComponentData[] = [];
            (JSON.parse(this._cfg.baseAttr) as number[][]).forEach((attr) => {
                listData.push({ type: attr[0], value: attr[1], valuePrefix: '+', toFixed: 2 });
            });
            this._attrList.dataProvider = listData;
        }
    }

    private _updateBtnState(): void {
        if (!this._cfg) return;

        let curId = SummonerModule.Ins.info?.destinyLevel ?? 0;
        let show = this._cfg.code == (curId + 1);
        this._btnGroup.active = show;
        if (show) {
            this._curCost = JSON.parse(this._cfg.costs);
            this._activeBtn.cost = { type: this._curCost[0][0], code: this._curCost[0][1], num: this._curCost[0][2] };
        }
    }

    private _onActivebBtnClick(): void {
        if (this._cfg) {
            if (EntityDataLoader.Ins.checkEnough(this._curCost, true)) {
                let curLevel = SummonerModule.Ins.info?.destinyLevel ?? 0;
                SummonerProxy.Ins.ActivateDestinyRequest([{ source: SummonerProxyCallEnum.ActivateDestinyAnim }, curLevel + 1]);
                this.close();
            }
        }
    }
}