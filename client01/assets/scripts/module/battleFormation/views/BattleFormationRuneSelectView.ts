
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { RuneLO } from "../../../config/RuneLO";
import { RuneUnlockLO } from "../../../config/RuneUnlockLO";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { Rune_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { RuneModule } from "../../rune/RuneModule";
import { BattleFormationModule } from "../BattleFormationModule";
import { BattleFormationRuneSelectViewItem, IBattleFormationRuneSelectViewItemData } from "../items/BattleFormationRuneSelectViewItem";
import { BattleFormationModuleEventType } from "../types/BattleFormationModuleEventType";

export interface IBattleFormationRuneSelectViewData {
    /**当前护身符 */
    runeData?: Rune_GameDef_S2C,
    /**操作护身符的位置 */
    pos: number,
    /**主队英雄uuid */
    heroUuid: string;
    /**队伍id，多队伍英雄培养用 */
    teamId: number;
}

@RefClass
export class BattleFormationRuneSelectView extends BasePanel {
    private _screeningTabbar: TabBarComponent;
    private _runeScrollView: ScrollerListComponent<IBattleFormationRuneSelectViewItemData>;
    private _levelChooseNode: cc.Node;
    private _screenBtn: GameButton;
    private _fliterCloseNode: cc.Node;
    private _closeBtn: GameButton;
    private _levelBg: cc.Node;

    /**当前护身符的类型，根据点击进来的pos确定 */
    private _curType: number = 0
    private _showLevelNum: cc.Label;
    private _curLevelIndex: number = -1000;

    private _curRune: Rune_GameDef_S2C = null;
    private _curPos: number = null;
    private _curHeroUuid: string = null;
    private _teamId: number = null;;

    public constructor() {
        super();
        this.skinName = 'battleFormation/prefabs/battleFormationRuneSelectView';
    }

    protected init(root: cc.Node): void {
        super.init(root);
        this._runeScrollView = this.ResBase.getComponent("runeScrollView", ScrollerListComponent);
        this._runeScrollView.setItemComponent(BattleFormationRuneSelectViewItem);
        this._screenBtn = this.ResBase.getComponent("screenBtn", GameButton);
        this._screeningTabbar = this.ResBase.getComponent("screeningTabbarNode", TabBarComponent);
        this._levelChooseNode = this.ResBase.getNode("levelChooseNode");
        this._showLevelNum = this.ResBase.getComponent("showLevelNum", cc.Label);
        this._levelBg = this.ResBase.getNode("levelBg");
        this._fliterCloseNode = this.ResBase.getNode("fliterCloseNode");
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
    }

    protected addEvents(): void {
        this._screenBtn.addListener(BtnEventType.OnTouchTap, this._openScreeningView, this);
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._fliterCloseNode.on(cc.Node.EventType.TOUCH_END, this._openScreeningView, this);

        BattleFormationModule.Ins.addListener(BattleFormationModuleEventType.CloseRuneSelectView, this.close, this);
    }

    protected removeEvents(): void {
        this._screenBtn.removeListener(BtnEventType.OnTouchTap, this._openScreeningView, this);
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._fliterCloseNode.off(cc.Node.EventType.TOUCH_END, this._openScreeningView, this);

        BattleFormationModule.Ins.removeListener(BattleFormationModuleEventType.CloseRuneSelectView, this.close, this);
    }

    public updateView(arg?: IBattleFormationRuneSelectViewData): void {
        super.updateView(arg);
        this._curType = this._getCurTypeByPos(arg.pos);
        this._curRune = arg.runeData;
        this._curPos = arg.pos;
        this._curHeroUuid = arg.heroUuid;
        this._teamId = arg.teamId;
        this._levelChooseNode.active = false;
        this._showLevelNum.string = 'All';
        this._showLevelNum.fontSize = 20;

        this._initScreeningNode();
        this._updateRuneList();
    }

    private _getCurTypeByPos(pos: number): number {
        let a = RuneUnlockLO.get(pos);
        return a.type;
    }

    private _updateRuneList(): void {
        let wearList: IBattleFormationRuneSelectViewItemData[] = [];
        let dataList: IBattleFormationRuneSelectViewItemData[] = [];
        let runeList = RuneModule.Ins.runeList;
        let have = false;
        if (this._curRune) {
            have = true;
            let runeConfig = RuneLO.get(this._curRune.code);
            let data: IBattleFormationRuneSelectViewItemData = {
                runeData: this._curRune,
                runeConfig: runeConfig,
                level: runeConfig.level,
                type: runeConfig.type,
                heroUuid: this._curHeroUuid,
                pos: this._curPos,
                haveWearRune: have,
                num: 1,
                isWearRune: true,
                teamId: this._teamId
            }
            wearList.push(data);
        }

        //筛选条件
        let map: { [code: number]: { num: number, uuids: string[] } } = {};
        runeList.forEach((rune) => {
            let num = BattleFormationModule.Ins.getTeamRuneCanUseNum(this._teamId, rune.uuid);
            if (num > 0) {
                let runeConfig = RuneLO.get(rune.code);
                if (this._filterLevelFunc(runeConfig) && this._filterTypeFunc(runeConfig)) {
                    if (!map[rune.code]) map[rune.code] = { num: 0, uuids: [] };
                    map[rune.code].num += num;
                    map[rune.code].uuids.push(rune.uuid);
                }
            }
        })

        for (let code in map) {
            let info = map[code];
            let rune = RuneModule.Ins.getRuneByUuid(info.uuids[0]);
            let runeConfig = RuneLO.get(rune.code);
            dataList.push({
                runeData: rune,
                runeConfig: runeConfig,
                level: runeConfig.level,
                type: runeConfig.type,
                heroUuid: this._curHeroUuid,
                pos: this._curPos,
                haveWearRune: have,
                num: info.num,
                isWearRune: false,
                teamId: this._teamId
            });
        }

        //等级----品质
        dataList.sort((a: IBattleFormationRuneSelectViewItemData, b: IBattleFormationRuneSelectViewItemData) => {
            if (a.level != b.level) {
                return b.level - a.level;
            }
            return b.type - a.type;
        })

        this._runeScrollView.dataProvider = wearList.concat(dataList);
    }

    private _resetData(): void {
        this._curLevelIndex = -1000;
        this._levelChooseNode.active = false;
    }

    //等级
    private _filterLevelFunc(config: RuneLO): boolean {
        if (this._curLevelIndex < 0 || this._curLevelIndex >= this._screeningTabbar.data.length - 1) {
            return true;
        }
        let runeLevel = config.level;
        let targetLevel = this._curLevelIndex + 1;
        return runeLevel == targetLevel;
    }

    //配置
    private _filterTypeFunc(config: RuneLO): boolean {
        return this._curType == config.type;
    }

    //等级筛选
    private _initScreeningNode(): void {
        let dataList: ITabBarItemData[] = [];
        let color = RuneModule.Ins.runeColorArray;
        let cloneList = [].concat(color);
        cloneList.push('All');

        this._curLevelIndex = cloneList.length - 1;
        cloneList.forEach((value, index) => {
            dataList.push({
                icon: 'rune/ui/fuwen_icon_lbxk2',
                // iconSelect: 'rune/ui/fuwen_icon_lbxk2',
                isSelected: index == this._curLevelIndex,
                text: value.toString(),
                index: index,
                textSize: value == 'All' ? 26 : 33
            });
        })

        this._levelBg.width = 20 + 50 * cloneList.length;
        this._screeningTabbar.currentIndex = this._curLevelIndex;
        this._screeningTabbar.setData(dataList);
        this._screeningTabbar.onItemSelectCallback = this.updateTapLevel.bind(this);
    }

    //等级点击
    private updateTapLevel(index, data, ITabBarItemData): void {
        if (index == this._curLevelIndex) return;

        this._curLevelIndex = index;
        this._showLevelNum.string = data.text;
        this._showLevelNum.fontSize = data.text == 'All' ? 20 : 26;

        this._updateRuneList();
    }

    private _openScreeningView(): void {
        this._levelChooseNode.active = !this._levelChooseNode.active;
    }

    protected onClose(): void {
        super.onClose();

        this._resetData();
    }
}