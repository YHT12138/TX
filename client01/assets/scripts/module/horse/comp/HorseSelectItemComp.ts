import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem, ListView } from "../../../component/ui/list/ListView";
import { AvatarLO } from "../../../config/AvatarLO";
import { HeroLO } from "../../../config/HeroLO";
import { VehiclesLO } from "../../../config/VehiclesLO";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIUtils } from "../../../core/utils/UIUtils";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";

import { GameLabel } from "../../../extension/game/GameLabel";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { Vehicle_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { ColorCostBtnComponent } from "../../common/component/ColorCostBtnComponent";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";

import { HeroModule } from "../../hero/HeroModule";
import { HorseModule } from "../HorseModule";
import { HorseSkillItemComp, HorseSkillItemCompData } from "./HorseSkillItemComp";


const { ccclass, property } = cc._decorator;


export interface HorseSelectItemCompData {
    horseData: Vehicle_GameDef_S2C
    curHerouuid: string
    click(info: HorseSelectItemCompData): Function

    horseConfig: VehiclesLO
}

@ccclass
export class HorseSelectItemComp extends cc.Component implements IListItem {

    @property(ColorCostBtnComponent)
    public btnUse: ColorCostBtnComponent = undefined;

    @property(GameLabel)
    public horseName: GameLabel = undefined;

    @property(GameLabel)
    public heroName: GameLabel = undefined;

    @property(cc.Node)
    public itemHorse: cc.Node = undefined;

    @property(ListView)
    public skillList: ListView = undefined;



    index

    private _data: HorseSelectItemCompData = undefined
    get data() {
        return this._data
    }

    set data(value: HorseSelectItemCompData) {
        this._data = value;
        let config = this._data.horseConfig;
        let heroUUid = value?.horseData?.heroUuid;
        let aftName = '';
        if (heroUUid) {
            let heroInfo = HeroModule.Ins.getHero(heroUUid);
            if (heroInfo) {
                let heroC = HeroLO.get(heroInfo.code);
                let avC = AvatarLO.get(heroC.avatarCode);
                aftName = i18n`(${avC.name}携带中)`;
                this.heroName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[heroC.color]);
            }
        }
        this.horseName.string = config.name;
        this.heroName.string = aftName;

        let baseItemComp = this.itemHorse.getComponent(BaseItem);
        baseItemComp.icon.node.scale = 1.2;
        baseItemComp.data = ({ type: EEntityType_Common_Enum.EEntityTypeVehicle, code: config.code });


        this.skillList.setItemComponent(HorseSkillItemComp);
        this._updateSkill();
        if (value.horseData) {
            if (value.horseData.heroUuid && value.horseData.heroUuid == value.curHerouuid) {
                this.btnUse.string = i18n('解除携带');
            }
            else {
                this.btnUse.string = i18n('携带');
            }
            this.btnUse.cost = undefined;
            this._blackNode(1);
        }
        else {


            let rew = JSON.parse(this._data.horseConfig.reward);
            if (rew && rew.length > 0) {
                this.btnUse.cost = {
                    type: rew[0][0],
                    code: rew[0][1],
                    num: rew[0][2],
                }
            }
            let cost = this.btnUse.cost;
            let loaderUse = EntityDataLoader.Ins.getDataLoader(cost);
            if (loaderUse.hasNum >= cost.num) {
                this._blackNode(3);
                this.btnUse.string = i18n('可召唤');

            }
            else {
                this._blackNode(2);
                this.btnUse.string = i18n('召唤');

            }

        }

    }

    //1全亮，2全黑，3只要按钮亮
    private _blackNode(type: number) {
        let chi = this.node.children
        for (let i = 0; i < chi.length; i++) {
            let node = chi[i];
            if (node.uuid == this.skillList.node.uuid) {
                //直接处理子节点，这里不处理即可

            }
            else {
                if (type == 1) {
                    UIUtils.setGrey(node, false);
                }
                else if (type == 2) {
                    UIUtils.setGrey(node, true);
                }
                else if (type == 3) {
                    if (node.uuid == this.btnUse.node.uuid) {
                        UIUtils.setGrey(node, false);
                    }
                    else {
                        UIUtils.setGrey(node, true);
                    }
                }
            }


        }
    }

    private _updateSkill() {
        let dataList: HorseSkillItemCompData[] = [];


        let skillArr = HorseModule.Ins.getHorseSkillStateByCodeAndStar(this._data.horseConfig.code, this._data?.horseData?.starLv ?? 0);
        let codeArr = Object.keys(skillArr);

        let curLevel = HorseModule.Ins.getReallyLevel();

        codeArr.forEach((value) => {
            let lockNum = skillArr[value];

            let info: HorseSkillItemCompData = {
                skillCode: Number(value),
                isUnLock: (curLevel >= lockNum)&&!!this._data.horseData,
                lockTips: i18n`宠物达到${lockNum}级解锁`
            }
            dataList.push(info);
        })
        this.skillList.dataProvider = dataList;
    }


    protected onEnable(): void {
        this.btnUse.addListener(BtnEventType.OnTouchEnd, this._click, this);
    }

    protected onDisable(): void {
        this.btnUse.removeListener(BtnEventType.OnTouchEnd, this._click, this);

    }

    private _click() {
        if (this._data.click) {
            this._data.click(this._data);
        }
    }

}
