/*
 * @Author: yg
 * @Date: 2023/06/19
 * @Description: 护身符合成界面
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { RuneCombineLO } from "../../../../config/RuneCombineLO";
import { RuneLO } from "../../../../config/RuneLO";
import { HERO_RUNE_LEVEL } from "../../../../core/constant/ClientEnum";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { GameSpine } from "../../../../extension/game/GameSpine";
import { GameSprite } from "../../../../extension/game/GameSprite";
import { EEntityType_Common_Enum } from "../../../../proxy/proto/CommonProto";
import { ColorCostBtnComponent } from "../../../common/component/ColorCostBtnComponent";
import { HeroAttrItemComponent, IHeroAttrItemComponentData } from "../../../common/component/HeroAttrItemComponent";
import { EntityDataLoader } from "../../../common/entites/EntityDataLoader";
import { HeroRuneDataLoader } from "../../../common/entites/loader/HeroRuneDataLoader";
import { IRuneCombineCustomAttrItemData, RuneCombineCustomAttrItem } from "../../../rune/RuneCombineCustomAttrItem";
import { RuneModule } from "../../../rune/RuneModule";
import { RuneModuleEventType } from "../../../rune/types/RuneModuleEventType";
import { ActivityModule } from "../../ActivityModule";
import { ActivityModuleEventType } from "../../types/ActivityModuleEventType";


@RefClass
export class Act338AttrSelectPanel extends BasePanel {

    private _combineItemIcon: GameSprite;
    private _combineItemLevel: GameLabel;
    private _combineItemNum: GameLabel;
    private _basicEmptyTips: GameLabel;
    private _basicAttrList: ListView;
    private _customAttrList: ScrollerListComponent<IRuneCombineCustomAttrItemData>;
    private _combineBtn: ColorCostBtnComponent;
    private _closeBtn: GameButton;
    private _combineItemEffect: GameSpine;

    private _curSelectRuneCode: number = 0;
    private _curSelectAttrId: number = -1;

    private _callCombine: boolean = false;
    /**已选择的消耗护身符数据，这里假定每个位置只消耗一个护身符
     * 选择完以后要等下次切换要合成的护身符时才清除数据，对应uuid的护身符在消耗后可能已经不存在了，所以这里也要记录code(一个code可能对应多个uuid，显示只用code显示)
     */
    private _selectCostRuneInfoDic = new Dictionary<number, { uuid: string, code: number }>();


    private _runeCode = 0
    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/338/Act338AttrSelectPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);

        this._combineItemIcon = this.ResBase.getComponent("combineItemIcon", GameSprite);
        this._combineItemLevel = this.ResBase.getComponent("combineItemLevel", GameLabel);
        this._combineItemNum = this.ResBase.getComponent("combineItemNum", GameLabel);
        this._basicEmptyTips = this.ResBase.getComponent("basicEmptyTips", GameLabel);
        this._basicAttrList = this.ResBase.getComponent("basicAttrList", ListView);
        this._basicAttrList.setItemComponent(HeroAttrItemComponent);
        this._customAttrList = this.ResBase.getComponent("customAttrList", ScrollerListComponent);
        this._customAttrList.setItemComponent(RuneCombineCustomAttrItem);
        this._combineBtn = this.ResBase.getComponent("combineBtn", ColorCostBtnComponent);
        this._closeBtn = this.ResBase.getComponent("closeBtn", GameButton);
        this._combineItemEffect = this.ResBase.getComponent("combineItemEffect", GameSpine);
    }

    public initRunData(args?: any): void {
        super.initRunData(args);

        this._curSelectAttrId = -1
        if (args && args.runeCode) {
            this._runeCode = args.runeCode
        }
        RuneModule.Ins.dispatchEvent(RuneModuleEventType.EnterRuneCombineView);
    }

    protected addEvents(): void {
        super.addEvents();
        this._closeBtn.addListener(BtnEventType.OnTouchTap, this.close, this);
        this._combineBtn.addListener(BtnEventType.OnTouchTap, this._onCombineBtnClick, this);

    }

    protected removeEvents(): void {
        super.removeEvents();
        this._closeBtn.removeListener(BtnEventType.OnTouchTap, this.close, this);
        this._combineBtn.removeListener(BtnEventType.OnTouchTap, this._onCombineBtnClick, this);
    }

    public updateView(arg): void {
        super.updateView(arg);
        this._updateCurRuneCode(this._runeCode);
    }

    private _updateCurRuneCode(code: number): void {
        this._curSelectRuneCode = code;
        this._curSelectAttrId = -1;
        this._updateCombineItems();
        this._updateBasicAttrList();
        this._updateCustomAttrList();
        this._updateCombineBtn();
    }






    private _updateCombineItems(): void {

        if (this._curSelectRuneCode) {

            let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeRune, this._curSelectRuneCode) as HeroRuneDataLoader;
            this._combineItemIcon.source = loader.icon;
            this._combineItemNum.string = `x1`;
            this._combineItemLevel.string = HERO_RUNE_LEVEL[loader.level];
            this._combineItemEffect.source = loader.effectSource;
            if (loader.effectSource) {
                this._combineItemEffect.play(loader.effectAnim, true, false);
                // 特效里有等级文本
                this._combineItemLevel.string = '';
            }
        } else {

            this._combineItemIcon.source = '';
            this._combineItemNum.string = '';
            this._combineItemLevel.string = '';
            this._combineItemEffect.source = '';
        }
    }

    private _updateBasicAttrList(): void {
        if (this._curSelectRuneCode) {
            this._basicAttrList.node.active = true;
            this._basicEmptyTips.node.active = false;

            let listData: IHeroAttrItemComponentData[] = [];
            let cfg = RuneLO.get(this._curSelectRuneCode);
            let attr: number[][] = JSON.parse(cfg.attr);
            attr.forEach((value, index) => {
                let type = value[0];
                let num = value[1];
                listData.push({ type: type, value: num, valuePrefix: '+', showAttrIcon: false, toFixed: 2 });
            })
            this._basicAttrList.dataProvider = listData;
        } else {
            this._basicAttrList.node.active = false;
            this._basicEmptyTips.node.active = true;
        }
    }

    private _updateCustomAttrList(): void {
        if (this._curSelectRuneCode) {
            let listData: IRuneCombineCustomAttrItemData[] = [];
            let cfg = RuneCombineLO.get(this._curSelectRuneCode);
            let customAttrs: number[][] = JSON.parse(cfg.attrs);
            // if (this._curSelectAttrId == -1) {
            //     this._curSelectAttrId = customAttrs[0][0];
            // }
            customAttrs.forEach((attr) => {
                let id = attr[0];
                listData.push({
                    id: id,
                    selected: this._curSelectAttrId == id,
                    attrType: attr[1],
                    attrValue: attr[2],
                    onClick: this._onCustomAttrClick.bind(this)
                })
            })
            this._customAttrList.dataProvider = listData;
        } else {
            this._customAttrList.dataProvider = [];
        }
    }

    private _updateCombineBtn(): void {
        if (this._curSelectRuneCode) {
            this._combineBtn.node.active = true;
            this._combineBtn.cost = undefined;
        } else {
            this._combineBtn.node.active = false;
        }
    }


    private _onCustomAttrClick(id: number): void {
        if (this._curSelectAttrId != id) {
            this._curSelectAttrId = id;
            this._updateCustomAttrList();
        }
    }


    private _onCombineBtnClick(): void {
        if (this._curSelectRuneCode) {
            if (this._callCombine) {
                return;
            }
            if (this._curSelectAttrId == -1) {
                PopMgr.Ins.show('尚未选择属性，无法置换');
                return;
            }

            ActivityModule.Ins.actSelectAttr = this._curSelectAttrId
            ActivityModule.Ins.actTargetRuneCode = this._runeCode

            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.DATA_UPDATE)
            RuneModule.Ins.dispatchEvent(RuneModuleEventType.CloseView);

            this.close()
        }
    }

    protected onClose(): void {
        super.onClose();
        if (this._curSelectAttrId <= 0) {
            ActivityModule.Ins.actTargetRuneCode = 0
            ActivityModule.Ins.dispatchEvent(ActivityModuleEventType.DATA_UPDATE)
            RuneModule.Ins.dispatchEvent(RuneModuleEventType.CloseView);
        }
        this._curSelectRuneCode = 0;
        this._curSelectAttrId = -1;
        this._callCombine = false;
        this._selectCostRuneInfoDic.clear();
    }
}