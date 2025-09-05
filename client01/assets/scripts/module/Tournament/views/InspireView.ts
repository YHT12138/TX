import { publicDecrypt } from "crypto";
import { ListView } from "../../../component/ui/list/ListView";
import { HangUpCompetitionInspireLO } from "../../../config/HangUpCompetitionInspireLO";
import { GeneralConfig } from "../../../core/constant/GeneralConfig";
import { TimerManager } from "../../../core/manager/TimerManager";
import { UIMgr } from "../../../core/manager/UIMgr";
import { PopMgr } from "../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Json } from "../../../extension/basecore/Json";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { TournamentModule } from "../TournamentModule";
import { TournamentModuleEventType } from "../TournamentModuleEventType";
import { InsprieSuccessViewItem, InsprieSuccessViewItemData } from "../items/InsprieSuccessViewItem";
import { InsprieViewItem, InsprieViewItemData } from "../items/InsprieViewItem";
import { InsprieSuccessView } from "./InsprieSuccessView";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";


@RefClass
export class InspireView extends BasePanel {

    private _btn_up: ColorCostBtnComponent;
    private _gp_rewards: ListView;

    private _canUpLevel = 1;

    public constructor() {
        super();
        this.skinName = "Tournament/prefabs/views/InspireView";
    }


    public init(root: cc.Node): void {
        super.init(root);

        this._btn_up = this.ResBase.getComponent("btn_up", ColorCostBtnComponent);
        this._gp_rewards = this.ResBase.getComponent("gp_rewards", ListView);
        this._gp_rewards.setItemComponent(InsprieViewItem);
    }

    protected addEvents(): void {

        this._btn_up.addListener(BtnEventType.OnTouchTap, this.upgradeInspire, this);
        TournamentModule.Ins.addListener(TournamentModuleEventType.updateInspireView, this.respView, this);
    }

    protected removeEvents(): void {
        this._btn_up.removeListener(BtnEventType.OnTouchTap, this.upgradeInspire, this);
        TournamentModule.Ins.removeListener(TournamentModuleEventType.updateInspireView, this.respView, this);
    }

    public initRunData(args?: any): void {
        super.initRunData();
    }

    public updateView(): void {
        let info = TournamentModule.Ins.InspireInfo;
        if (!info) return;
        let Level = info.level;
        let next = HangUpCompetitionInspireLO.get(Level + 1);
        if (!next) { this.close(); return; };
        this._getCanUpLevelNum();
    }

    private _getCanUpLevelNum() {
        let info = TournamentModule.Ins.InspireInfo;
        if (!info) return;
        let Level = info.level;
        let config = JSON.parse(HangUpCompetitionInspireLO.get(1).costs)
        let loader = EntityDataLoader.Ins.getDataLoader({ type: config[0][0], code: config[0][1], num: config[0][2] });
        let haveCostNUm = loader.hasNum;
        this._canUpLevel = 0;
        for (let i = 0; i < 5; i++) {
            let next = Level + i + 1;
            let nextConfig = HangUpCompetitionInspireLO.get(next);
            if (!nextConfig) {
                break
            }
            let needNum = (JSON.parse(nextConfig.costs))[0][2];
            if (haveCostNUm >= needNum) {
                this._canUpLevel++;
                haveCostNUm -= needNum;
            }
            else {
                break;
            }
        }
        this._btn_up.fixStyle = true;
        if (this._canUpLevel <= 1) {
            this._canUpLevel = 1;
            //只有一级;
            let useNext1 = JSON.parse(HangUpCompetitionInspireLO.get(Level + 1).costs)
            this._btn_up.cost = { type: loader.type, code: loader.code, num: useNext1[0][2] };
        }
        else {
            this._btn_up.cost = { type: loader.type, code: loader.code, num: loader.hasNum - haveCostNUm };
        }


        ///////
        let dataList: InsprieViewItemData[] = [];
        dataList.push({
            costname: i18n`鼓舞等级:`,
            value: `${info.level}`,
            cahValue: `${info.level + this._canUpLevel}`,
            indexU: 0
        });


        let nextUse = HangUpCompetitionInspireLO.get(this._canUpLevel + info.level);
        let nextattrConfig = Json.parse(nextUse.attr);



        let curUse = HangUpCompetitionInspireLO.get(Level);
        let attrConfig = undefined;
        if (curUse) {
            attrConfig = Json.parse(curUse.attr);
        }


        for (let i = 0; i < nextattrConfig.length; i++) {
            let attrValue = 0;
            let attrValueStr = "";
            if (attrConfig) {
                attrValue = GeneralConfig.getAttrValue(attrConfig[i][0], attrConfig[i][1]);
                attrValueStr = `${attrValue}%`;
            } else {
                attrValue = 0;
                attrValueStr = "0";
            }
            let nextattr = nextattrConfig[i];
            let attrName = GeneralConfig.getAttrName(nextattr[0]);

            let nextattrValue = GeneralConfig.getAttrValue(nextattr[0], nextattr[1]);
            let nextattrValueStr = `${nextattrValue}%`;

            let data: InsprieViewItemData = {
                costname: attrName + ":",
                value: attrValueStr,
                cahValue: nextattrValueStr,
                indexU: 0
            }
            dataList.push(data);

        }

        dataList.forEach((value, index) => {
            value.indexU = index;
        })
        this._gp_rewards.dataProvider = dataList;


        this._btn_up.string = `鼓舞${this._canUpLevel}次`


    }



    private _btnTranslateTouchTime;
    public upgradeInspire() {
        let cur = TimerManager.Ins.getServerTime()
        if (cur - this._btnTranslateTouchTime <= 0.5) {
            PopMgr.Ins.show(i18n`操作频繁`);
            return
        }
        this._btnTranslateTouchTime = cur

        let curLev = 0;
        if (TournamentModule.Ins.InspireInfo) {
            curLev = TournamentModule.Ins.InspireInfo.level;
        }
        let maxLev = HangUpCompetitionInspireLO.store.length;
        if (curLev + 1 >= maxLev) {
            PopMgr.Ins.addMidMsg(i18n`已到达最高等级`);
            this.close();
        }
        //升级
        TournamentModule.Ins.InspireRequest(this._canUpLevel);
    }

    public respView() {

        let info = TournamentModule.Ins.InspireInfo;
        if (!info) return;
        let Level = info.level;

        let cur = HangUpCompetitionInspireLO.get(Level);
        let bef = HangUpCompetitionInspireLO.get(Level - this._canUpLevel);
        let befattrConfig = undefined;
        if (bef) {
            befattrConfig = Json.parse(bef.attr);
        }

        let attrConfig = Json.parse(cur.attr);
        let dataList02: InsprieSuccessViewItemData[] = [];

        for (let i = 0; i < attrConfig.length; i++) {
            let attrValue = 0;
            let Suffix = "%";
            if (befattrConfig) {
                attrValue = GeneralConfig.getAttrValue(befattrConfig[i][0], befattrConfig[i][1]);
            } else {
                attrValue = 0;
                Suffix = "";
            }
            let nextattr = attrConfig[i];
            let attrName = GeneralConfig.getAttrName(nextattr[0]);
            let nextattrValue = GeneralConfig.getAttrValue(nextattr[0], nextattr[1]);

            let data02: InsprieSuccessViewItemData = {
                name: attrName + ":",
                leftAttr: attrValue,
                leftAttrSuffix: Suffix,
                rightAttr: nextattrValue,
                rightAttrSuffix: "%"
            }
            dataList02.push(data02);
        }

        UIMgr.Ins.open(InsprieSuccessView, UILayerType.View, dataList02)

        this.updateView();
    }
}

