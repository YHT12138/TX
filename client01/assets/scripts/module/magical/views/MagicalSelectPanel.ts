/*
 * @Author: yg
 * @Date: 2022/08/18
 * @Description: 武器选择界面
 */

import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { MagicalLO } from "../../../config/MagicalLO";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { MagicalProxy } from "../../../proxy/proxy/MagicalProxy";
import { BattleFormationModule } from "../../battleFormation/BattleFormationModule";
import { IMagicalSelectPanelItemData, MagicalSelectPanelItem } from "../items/MagicalSelectPanelItem";
import { MagicalModule } from "../MagicalModule";

export interface IMagicalSelectPanelData {
    heroUuid: string;
    teamId?: number;
}

@RefClass
export class MagicalSelectPanel extends BasePanel {
    private _magicalList: ScrollerListComponent<IMagicalSelectPanelItemData>;
    private _closeBtn: GameButton;

    private _param: IMagicalSelectPanelData;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalSelectView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._magicalList = this.ResBase.getComponent("ScrollView", ScrollerListComponent);
        this._magicalList.setItemComponent(MagicalSelectPanelItem);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: IMagicalSelectPanelData): void {
        super.updateView(arg);
        this._param = arg;

        this._updateList();
    }

    private _updateList(): void {
        let listData: IMagicalSelectPanelItemData[] = [];
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            let add: boolean;
            if (this._param.teamId) {
                let teamMagical = BattleFormationModule.Ins.getTeamMagical(this._param.teamId, uuid);
                add = !teamMagical?.heroUuid;
            } else {
                add = !magical.heroUuid;
            }
            if (add) {
                let cfg = MagicalLO.get(magical.code);
                if (cfg.type == MagicalType_Magical_Enum.Normal) {
                    listData.push({
                        magicalInfo: magical,
                        onClick: this._onItemClick.bind(this)
                    })
                }
            }
        });
        listData.sort((a, b) => {


            let aAwakeLevel = a.magicalInfo.extremeLevel ?? 0;
            let bAwakeLevel = b.magicalInfo.extremeLevel ?? 0;
            if (aAwakeLevel != bAwakeLevel) {
                return bAwakeLevel - aAwakeLevel;
            }

            let cfgA = MagicalLO.get(a.magicalInfo.code);
            let cfgB = MagicalLO.get(b.magicalInfo.code);
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (a.magicalInfo.starLevel != b.magicalInfo.starLevel) return b.magicalInfo.starLevel - a.magicalInfo.starLevel;
            if (a.magicalInfo.level != b.magicalInfo.level) return b.magicalInfo.level - a.magicalInfo.level;
            return cfgA.code - cfgB.code;
        })
        this._magicalList.dataProvider = listData;
    }

    private _onItemClick(magicalInfo: Magical_GameDef_S2C): void {
        this.close();
        if (this._param.teamId) {
            BattleFormationModule.Ins.teamHeroChangeMaigcal(this._param.teamId, this._param.heroUuid, magicalInfo.uuid);
        } else {
            MagicalProxy.Ins.PutOnMagicalRequest({ uuid: magicalInfo.uuid, heroUuid: this._param.heroUuid }, [() => {
                PopMgr.Ins.show(i18n('穿戴成功'));
            }]);
        }
    }
}