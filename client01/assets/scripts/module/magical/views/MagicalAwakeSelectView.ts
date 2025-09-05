import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ConstLO } from "../../../config/ConstLO";
import { MagicalLO } from "../../../config/MagicalLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { EColorType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { MagicalType_Magical_Enum } from "../../../proxy/proto/MagicalProto";
import { IMagicalSelectPanelItemData, MagicalSelectPanelItem } from "../items/MagicalSelectPanelItem";
import { MagicalModule } from "../MagicalModule";

export enum MagicalAwakeChooseType {
    /**选择武器进行觉醒 */
    magicAwake,
    /**选择武器进行消耗 */
    magicCostSelect
}

export interface MagicalAwakeSelectViewData {
    curMagica?: Magical_GameDef_S2C
    chooseType: MagicalAwakeChooseType
    click(info: Magical_GameDef_S2C): void
}

@RefClass
export class MagicalAwakeSelectView extends BasePanel {
    private _magicalList: ScrollerListComponent<IMagicalSelectPanelItemData>;
    private _closeBtn: GameButton;

    private _viewData: MagicalAwakeSelectViewData = undefined;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalAwakeSelectView";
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

    public updateView(arg?: MagicalAwakeSelectViewData): void {
        this._viewData = arg;
        this._updateList();
    }

    private _select(magical: Magical_GameDef_S2C): boolean {
        let cfg = MagicalLO.get(magical.code);

        if (this._viewData.chooseType == MagicalAwakeChooseType.magicAwake) {
            let color = EColorType_Common_Enum.EColorTypeRed;
            let colorConfig = ConstLO.get('MagicalExtremeQuality');
            if (colorConfig && colorConfig.constValue) {
                color = JSON.parse(colorConfig.constValue);
            }
            if (cfg.type == MagicalType_Magical_Enum.Normal && cfg.color == color && !magical.extremeLevel) {
                return true;
            }
        }
        else if (this._viewData.chooseType == MagicalAwakeChooseType.magicCostSelect) {
            let magicalUpLevel = this._viewData.curMagica;
            let info = MagicalModule.Ins.getMagicAwakeInfo(magicalUpLevel.code, magicalUpLevel.extremeLevel + 1);
            // //限制
            let limitC: number[][] = JSON.parse(info.costs2);
            let limitStart = limitC[0][1];

            if (!magical.heroUuid
                && magical.code == magicalUpLevel.code
                && magicalUpLevel.uuid != magical.uuid
                && magical.starLevel >= limitStart
                && !magical.extremeLevel
                && magical.isInit) {
                return true;
            }
        }
        return false;
    }


    private _updateList(): void {
        let listData: IMagicalSelectPanelItemData[] = [];
        MagicalModule.Ins.uuid2MagicalMap.foreach((uuid, magical) => {
            if (this._select(magical)) {
                listData.push({
                    magicalInfo: magical,
                    onClick: this._onItemClick.bind(this)
                })
            };
        });


        listData.sort((a, b) => {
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
        if (this._viewData && this._viewData.click) {
            this._viewData.click(magicalInfo);
        }
    }
}