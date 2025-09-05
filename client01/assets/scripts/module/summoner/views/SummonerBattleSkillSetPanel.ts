/*
 * @Author: yg
 * @Date: 2022/09/07
 * @Description: 主公战斗技能设置界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { SkillBaseLO } from "../../../config/SkillBaseLO";
import { SummonerDestinyLO } from "../../../config/SummonerDestinyLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { SummonerProxy } from "../../../proxy/proxy/SummonerProxy";
import { SummonerSkillSetComponent } from "../components/SummonerSkillSetComponent";
import { ISummonerBattleSkillSetPanelItemData, SummonerBattleSkillSetPanelItem } from "../items/SummonerBattleSkillSetPanelItem";
import { SummonerModule } from "../SummonerModule";
import { SummonerModuleEventType } from "../types/SummonerModuleEventType";
import { SummonerProxyCallEnum } from "../types/SummonerProxyCallEnum";

export interface ISummonerBattleSkillSetPanelData {

}

@RefClass
export class SummonerBattleSkillSetPanel extends BasePanel {
    private _summonerSkillSetComponent: SummonerSkillSetComponent;
    private _skillList: ScrollerListComponent<ISummonerBattleSkillSetPanelItemData>;
    private _closeBtn: GameButton;

    private _skills: SummonerDestinyLO[];
    private get skills(): SummonerDestinyLO[] {
        if (!this._skills) {
            this._skills = [];
            let map: { [subType: number]: { level: number, cfg: SummonerDestinyLO } } = {};
            let curPassId = SummonerModule.Ins.info?.destinyLevel ?? 0;
            SummonerDestinyLO.store.foreach((id, cfg) => {
                if (curPassId >= id && cfg.desSkill) {
                    let skillId: number = JSON.parse(cfg.desSkill)[0];
                    let skillCfg = SkillBaseLO.get(skillId);
                    if (skillCfg?.subType) {
                        let subType = skillCfg.subType;
                        if (!map[subType]) {
                            map[subType] = { level: skillCfg.level, cfg: cfg };
                        } else {
                            if (skillCfg.level > map[subType].level) {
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
                let posA = SummonerModule.Ins.getSkillBattlePos(skillA);
                let posB = SummonerModule.Ins.getSkillBattlePos(skillB);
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
        this.skinName = "summoner/prefabs/summonerBattleSkillSetPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._summonerSkillSetComponent = this.ResBase.getComponent("summonerSkillSetComponent", SummonerSkillSetComponent);
        this._summonerSkillSetComponent.canSelectSkill = true;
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

        SummonerModule.Ins.addListener(SummonerModuleEventType.SummonerBattleSkillUpdate, this._updateSkillList, this);
        SummonerModule.Ins.addListener(SummonerModuleEventType.ChangeDestinyFormationRResponse, this._onChangeDestinyFormationRResponse, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        SummonerModule.Ins.removeListener(SummonerModuleEventType.SummonerBattleSkillUpdate, this._updateSkillList, this);
        SummonerModule.Ins.removeListener(SummonerModuleEventType.ChangeDestinyFormationRResponse, this._onChangeDestinyFormationRResponse, this);
    }

    public updateView(arg?: ISummonerBattleSkillSetPanelData): void {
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
                onPos: SummonerModule.Ins.getSkillBattlePos(skillCode),
                onOperateBtnClick: this._onOperateBtnClick.bind(this)
            })
        })
        this._skillList.replaceAll(listData);
    }

    private _onOperateBtnClick(skillCode: number, onPos: number, id: number): void {
        if (onPos) {
            let info = SummonerModule.Ins.destinySlot.clone();
            info.remove(onPos);
            SummonerProxy.Ins.ChangeDestinyFormationRequest({ formation: info }, [{ source: SummonerProxyCallEnum.PutDownDestinySkill }]);
        } else {
            let pos = this._getPutOnPos();
            if (pos) {
                let info = SummonerModule.Ins.destinySlot.clone();
                info.add(pos, id);
                SummonerProxy.Ins.ChangeDestinyFormationRequest({ formation: info }, [{ source: SummonerProxyCallEnum.PutOnDestinySkill }]);
            } else {
                PopMgr.Ins.show(i18n('没有空余位置'));
            }
        }
    }

    private _getPutOnPos(): number {
        if (this._summonerSkillSetComponent.curSelectPos) {
            return this._summonerSkillSetComponent.curSelectPos;
        } else {
            for (let pos = 1; pos <= SummonerModule.Ins.SummonerBattleSkillMaxNum; ++pos) {
                if (!SummonerModule.Ins.battleSkillMap.getValue(pos)) {
                    return pos;
                }
            }
            return 0;
        }
    }

    private _onChangeDestinyFormationRResponse(target: SummonerModule, args: any[]): void {
        let callInfo: { source: string } = args[1];
        if (callInfo?.source == SummonerProxyCallEnum.PutDownDestinySkill) {
            PopMgr.Ins.show(i18n('技能已卸下'));
        } else if (callInfo?.source == SummonerProxyCallEnum.PutOnDestinySkill) {
            PopMgr.Ins.show(i18n('技能已成功装备'));
        }
    }
}