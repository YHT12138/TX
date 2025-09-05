/*
 * @Author: yg
 * @Date: 2022/08/19
 * @Description: 武器培养界面
 */

import { ITabBarItemData, TabBarComponent } from "../../../component/ui/tabbar/TabBarComponent";
import { MagicalLO } from "../../../config/MagicalLO";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { ViewStackComponent } from "../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { MODULE_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Magical_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { CommonRulerHelperView, CommonRulerHelperViewVo } from "../../common/CommonRulerHelperView";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { MagicalModule } from "../MagicalModule";
import { MagicalAwakeSubView } from "../subViews/MagicalAwakeSubView";
import { IMagicalEngraveSubViewData, MagicalEngraveSubView } from "../subViews/MagicalEngraveSubView";
import { IMagicalUpLevelSubViewData, MagicalUpLevelSubView } from "../subViews/MagicalUpLevelSubView";
import { IMagicalUpStarSubViewData, MagicalUpStarSubView } from "../subViews/MagicalUpStarSubView";
import { MagicalModuleEventType } from "../types/MagicalModuleEventType";
import { IMagicalRebornPanelData, MagicalRebornPanel } from "./MagicalRebornPanel";
import { GameButton } from "../../../extension/game/GameButton";

export interface IMagicalTrainPanelData {
    magicalInfo: Magical_GameDef_S2C;
    viewType?: MagicalTrainSubViewType;
}

export enum MagicalTrainSubViewType {
    /**升级 */
    UpLevel,
    /**升星 */
    UpStar,
    /**刻印 */
    Engrave,
    //觉醒
    Awake,
}

@RefClass
export class MagicalTrainPanel extends BasePanel {
    private _title: cc.Label;
    private _tabBar: TabBarComponent;
    private _subViewContent: ViewStackComponent;
    private _rebornBtn: CommonButtonComponent;
    private _helpBtn: CommonButtonComponent;
    private _btn_close: GameButton;

    private _param: IMagicalTrainPanelData;

    private _curViewType: MagicalTrainSubViewType;

    public constructor() {
        super();
        this.skinName = "magical/prefabs/magicalTrainView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._title = this.ResBase.getComponent("title", cc.Label);
        this._tabBar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tabBar.onItemSelectCallback = this._openSubView.bind(this);
        this._subViewContent = this.ResBase.getComponent("subViewContent", ViewStackComponent);
        this._rebornBtn = this.ResBase.getComponent("rebornBtn", CommonButtonComponent);
        this._helpBtn = this.ResBase.getComponent("helpBtn", CommonButtonComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);
    }

    private _initTabbar(): void {
        let icon = ResPathUtils.getCommonTexturePath('tab/common_yq_0');
        let listDatas: ITabBarItemData[] = [
            { index: MagicalTrainSubViewType.UpLevel, text: '升级', icon: icon },
        ];
        let magical = MagicalModule.Ins.getMagical(this._param.magicalInfo.uuid);
        let cfg = MagicalLO.get(magical.code);
        if (cfg.color >= MagicalModule.Ins.MinUpStarMagicalColoe) {
            listDatas.push({ index: MagicalTrainSubViewType.UpStar, text: '升星', icon: icon });
        }
        if (cfg.color >= MagicalModule.Ins.MinEngraveMagicalColoe) {
            listDatas.push({ index: MagicalTrainSubViewType.Engrave, text: '铭刻', icon: icon });
        }
        if (magical.extremeLevel >= 1) {
            listDatas.push({ index: MagicalTrainSubViewType.Awake, text: '觉醒', icon: icon });
        }
        this._tabBar.setData(listDatas);
    }

    protected addEvents(): void {
        super.addEvents();
        this._rebornBtn.addListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);
        this._helpBtn.addListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)

        MagicalModule.Ins.addListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdate, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._rebornBtn.removeListener(BtnEventType.OnTouchTap, this._onRebornBtnClick, this);
        this._helpBtn.removeListener(BtnEventType.OnTouchTap, this._onClickHelpBtn, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        MagicalModule.Ins.removeListener(MagicalModuleEventType.MagicalListUpdate, this._onMagicalListUpdate, this);
    }

    public updateView(arg?: IMagicalTrainPanelData): void {
        super.updateView(arg);
        this._param = arg;

        this._initTabbar();
        let trueType = this._getValidType(arg.viewType ?? MagicalTrainSubViewType.UpLevel);
        this._tabBar.setIndex(trueType);
        this._updateRed();
    }

    private _getValidType(type: MagicalTrainSubViewType): MagicalTrainSubViewType {
        let index = this._tabBar.data.findIndex((value) => value.index == type);
        return index == -1 ? MagicalTrainSubViewType.UpLevel : type;
    }

    private _updateRed(): void {
        let heroUuid = this._param.magicalInfo.heroUuid;
        let magicalUuid = this._param.magicalInfo.uuid;
        let upLevelRed = heroUuid && MagicalModule.Ins.isMagicalCanUpLevel(magicalUuid);
        this._updateNodeRed(this._tabBar.node.children[0], upLevelRed);

        let upStarRed = heroUuid && MagicalModule.Ins.isMagicalCanUpStar(magicalUuid);
        this._updateNodeRed(this._tabBar.node.children[1], upStarRed);


        let awakeRed = heroUuid && MagicalModule.Ins.isMagicCanAwakeByUuid(magicalUuid);

        this._updateNodeRed(this._tabBar.node.children[3], awakeRed);

    }

    private _openSubView(index: number, data?: ITabBarItemData): void {
        if (index == this._curViewType) return;
        this._curViewType = index;
        let showResetBtn = true;
        // 打开相应界面
        switch (this._curViewType) {
            case MagicalTrainSubViewType.UpLevel: {
                this._title.string = i18n('升 级');
                let param: IMagicalUpLevelSubViewData = {
                    magicalInfo: this._param.magicalInfo
                };
                this._subViewContent.open(MagicalUpLevelSubView, param);
                break;
            }
            case MagicalTrainSubViewType.UpStar: {
                this._title.string = i18n('升 星');
                let param: IMagicalUpStarSubViewData = {
                    magicalInfo: this._param.magicalInfo
                };
                this._subViewContent.open(MagicalUpStarSubView, param);
                break;
            }
            case MagicalTrainSubViewType.Engrave: {
                this._title.string = i18n('铭 刻');
                let param: IMagicalEngraveSubViewData = {
                    magicalInfo: this._param.magicalInfo
                };
                this._subViewContent.open(MagicalEngraveSubView, param);
                break;
            }
            case MagicalTrainSubViewType.Awake: {
                showResetBtn = false;
                this._title.string = i18n('觉 醒');
                this._subViewContent.open(MagicalAwakeSubView, this._param.magicalInfo);
                break;
            }
        }
        this._rebornBtn.node.active = showResetBtn;
    }

    private _updateNodeRed(node: cc.Node, red: boolean): void {
        if (!node) return;

        node.getChildByName('noticeNode').active = red;
    }

    private _onRebornBtnClick(): void {
        let magical = MagicalModule.Ins.getMagical(this._param.magicalInfo.uuid);
        if (!magical.isInit) {
            let param: IMagicalRebornPanelData = {
                uuid: magical.uuid
            }
            UIMgr.Ins.open(MagicalRebornPanel, UILayerType.View, param);
        } else {
            PopMgr.Ins.show(i18n('该武器已经是初始状态'));
        }
    }

    private _onClickHelpBtn(): void {
        let vo: CommonRulerHelperViewVo = {
            moduleId: MODULE_Common_Enum.Magical,
            worldPos: this._helpBtn.node.convertToWorldSpaceAR(cc.v2(0, 0)),
        }
        UIMgr.Ins.open(CommonRulerHelperView, UILayerType.Tooltip, vo);
    }

    private _onMagicalListUpdate(): void {
        this._initTabbar();
        let trueType = this._getValidType(this._curViewType);
        this._tabBar.setIndex(trueType);
        this._updateRed();
    }

    protected onClose(): void {
        super.onClose();
        this._curViewType = undefined;
    }

    public destroy(): void {
        if (this._subViewContent != null) {
            this._subViewContent.dispose();
            this._subViewContent = null;
        }

        super.destroy();
    }
}