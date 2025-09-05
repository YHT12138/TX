/*
 * @Author: yg
 * @Date: 2023/08/08
 * @Description: 角斗场出战技能设置界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { AbattoirProxy } from "../../../proxy/proxy/AbattoirProxy";
import { ISummonerBattleSkillSetPanelItemData, SummonerBattleSkillSetPanelItem } from "../../summoner/items/SummonerBattleSkillSetPanelItem";
import { AbattoirModule } from "../AbattoirModule";
import { AbattoirSkillSetComponent } from "../items/AbattoirSkillSetComponent";
import { AbattoirProxyCallEnum } from "../types/AbattoirEnum";
import { AbattoirModuleEventType } from "../types/AbattoirModuleEventType";

export interface IAbattoirSetBattleSkillViewData {
    
}

@RefClass
export class AbattoirSetBattleSkillView extends BasePanel {
    private _summonerSkillSetComponent: AbattoirSkillSetComponent;
    private _skillList: ScrollerListComponent<ISummonerBattleSkillSetPanelItemData>;
    private _closeBtn: GameButton;

    // 显示最低等级的技能
    private _skills: SummonerDestinyLO[];
    private get skills(): SummonerDestinyLO[] {
        if (!this._skills) {
            this._skills = [];
            let map: { [subType: number]: { level: number, cfg: SummonerDestinyLO } } = {};
            SummonerDestinyLO.store.foreach((id, cfg) => {
                if (cfg.desSkill) {
                    let skillId: number = JSON.parse(cfg.desSkill)[0];
                    let skillCfg = SkillBaseLO.get(skillId);
                    if (skillCfg?.subType) {
                        let subType = skillCfg.subType;
                        if (!map[subType]) {
                            map[subType] = { level: skillCfg.level, cfg: cfg };
                        } else {
                            if (skillCfg.level < map[subType].level) {
                                map[subType].level = skillCfg.level;
                                map[subType].cfg = cfg;
                            }
                        }
                    }
                }
            })
            for (let subType in map) {
                this._skills.push(map[subType].cfg);
            }
            this._skills.sort((a, b) => {
                let skillA: number = JSON.parse(a.desSkill)[0];
                let skillB: number = JSON.parse(b.desSkill)[0];
                let posA = AbattoirModule.Ins.getSkillBattlePos(skillA);
                let posB = AbattoirModule.Ins.getSkillBattlePos(skillB);
                if (posA && posB) {
                    return posA - posB;
                } else if (posA || posB) {
                    return posB - posA;
                } else {
                    let skillCfgA = SkillBaseLO.get(skillA);
                    let skillCfgB = SkillBaseLO.get(skillB);
                    if (skillCfgA.level != skillCfgB.level) return skillCfgB.level - skillCfgA.level;
                    return a.code - b.code;
                }
            })
        }
        return this._skills;
    }

    public constructor() {
        super();
        this.skinName = "abattoir/prefabs/abattoirSetBattleSkillView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._summonerSkillSetComponent = this.ResBase.getComponent("summonerSkillSetComponent", AbattoirSkillSetComponent);
        this._skillList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._skillList.setItemComponent(SummonerBattleSkillSetPanelItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    public initRunData(): void {
        super.initRunData();
        this._summonerSkillSetComponent.resetSelectPos();
        this._skills = undefined;
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        AbattoirModule.Ins.addListener(AbattoirModuleEventType.SlefInfoUpdate, this._updateSkillList, this);
        AbattoirModule.Ins.addListener(AbattoirModuleEventType.ChangeDestinyListRResponse, this._onChangeDestinyListRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.SlefInfoUpdate, this._updateSkillList, this);
        AbattoirModule.Ins.removeListener(AbattoirModuleEventType.ChangeDestinyListRResponse, this._onChangeDestinyListRResponse, this);
    }

    public updateView(arg?: IAbattoirSetBattleSkillViewData): void {
        super.updateView(arg);

        this._summonerSkillSetComponent.refresh();
        this._updateSkillList();
    }

    private _updateSkillList(): void {
        let listData: ISummonerBattleSkillSetPanelItemData[] = [];
        this.skills.forEach((cfg) => {
            let skillCode = JSON.parse(cfg.desSkill)[0];
            listData.push({
                id: cfg.code,
                skillCode: skillCode,
                onPos: AbattoirModule.Ins.getSkillBattlePos(skillCode),
                onOperateBtnClick: this._onOperateBtnClick.bind(this)
            })
        })
        this._skillList.replaceAll(listData);
    }

    private _onOperateBtnClick(skillCode: number, onPos: number, id: number): void {
        if (onPos) {
            let info = AbattoirModule.Ins.destinySlot.clone();
            info.remove(onPos);
            AbattoirProxy.Ins.ChangeDestinyListRequest({ code: AbattoirModule.Ins.AbattoirActCode, list: info }, [{ source: AbattoirProxyCallEnum.PutDownDestinySkill }]);
        } else {
            let pos = this._getPutOnPos();
            if (pos) {
                let info = AbattoirModule.Ins.destinySlot.clone();
                info.add(pos, id);
                AbattoirProxy.Ins.ChangeDestinyListRequest({ code: AbattoirModule.Ins.AbattoirActCode, list: info }, [{ source: AbattoirProxyCallEnum.PutOnDestinySkill }]);
            } else {
                PopMgr.Ins.show(i18n('没有空余位置'));
            }
        }
    }

    private _getPutOnPos(): number {
        if (this._summonerSkillSetComponent.curSelectPos) {
            return this._summonerSkillSetComponent.curSelectPos;
        } else {
            for (let pos = 1; pos <= AbattoirModule.Ins.BattleSkillMaxNum; ++pos) {
                if (!AbattoirModule.Ins.battleSkillMap.getValue(pos)) {
                    return pos;
                }
            }
            return 0;
        }
    }

    private _onChangeDestinyListRResponse(target: AbattoirModule, args: any[]): void {
        let callInfo: { source: string } = args[1];
        if (callInfo?.source == AbattoirProxyCallEnum.PutDownDestinySkill) {
            PopMgr.Ins.show(i18n('技能已卸下'));
        } else if (callInfo?.source == AbattoirProxyCallEnum.PutOnDestinySkill) {
            PopMgr.Ins.show(i18n('技能已成功装备'));
        }
    }
}