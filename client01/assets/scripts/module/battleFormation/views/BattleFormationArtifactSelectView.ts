
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { HeroArtifactLO } from "../../../config/HeroArtifactLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { HeroArtifactModule } from "../../hero_artifact/HeroArtifactModule";
import { BattleFormationModule } from "../BattleFormationModule";
import { BattleFormationArtifactSelectViewItem, IBattleFormationArtifactSelectViewItemData } from "../items/BattleFormationArtifactSelectViewItem";
import { BattleFormationModuleEventType } from "../types/BattleFormationModuleEventType";

export interface IBattleFormationArtifactSelectViewData {
    heroUuid: string;
    /**队伍id，多队伍英雄培养用 */
    teamId: number;
}

@RefClass
export class BattleFormationArtifactSelectView extends BasePanel {
    private _artifactList: ScrollerListComponent<IBattleFormationArtifactSelectViewItemData>;
    private _closeBtn: GameButton;

    private _param: IBattleFormationArtifactSelectViewData;

    public constructor() {
        super();
        this.skinName = 'battleFormation/prefabs/battleFormationArtifactSelectView';
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._artifactList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._artifactList.setItemComponent(BattleFormationArtifactSelectViewItem);
    }

    public updateView(arg?: IBattleFormationArtifactSelectViewData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateItemList();
    }

    private _updateItemList() {
        let dataList: IBattleFormationArtifactSelectViewItemData[] = [];
        let map: { [code: number]: { num: number, uuids: string[] } } = {};
        HeroArtifactModule.Ins.artifactList.forEach((artifact) => {
            let num = BattleFormationModule.Ins.getTeamArtifactCanUseNum(this._param.teamId, artifact.uuid);
            if (num > 0) {
                if (!map[artifact.code]) map[artifact.code] = { num: 0, uuids: [] };
                map[artifact.code].num += num;
                map[artifact.code].uuids.push(artifact.uuid);
            }
        })

        for (let code in map) {
            let info = map[code];
            let artifact = HeroArtifactModule.Ins.getArtifact(info.uuids[0]);
            dataList.push({
                artifactInfo: artifact,
                artifactNum: info.num,
                teamId: this._param.teamId,
                heroUuid: this._param.heroUuid
            });
        }

        dataList.sort((a, b) => {
            let cfgA = HeroArtifactLO.get(a.artifactInfo.code);
            let cfgB = HeroArtifactLO.get(b.artifactInfo.code);
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (cfgA.sectionLevel != cfgB.sectionLevel) return cfgB.sectionLevel - cfgA.sectionLevel;

        })
        this._artifactList.dataProvider = dataList;
    }

    protected addEvents(): void {
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);

        BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.CloseArtifactSelectView, this.close, this);
    }

    protected removeEvents(): void {
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);

        BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.CloseArtifactSelectView, this.close, this);
    }
}