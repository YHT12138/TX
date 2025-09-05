/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2023-06-25 14:29:36
 * @LastEditors: yf
 * @LastEditTime: 2023-06-30 14:09:25
 */
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { HeroModule } from "../../hero/HeroModule";
import { HeroEquipModule } from "../../heroEquip/HeroEquipModule";
import { HeroAltarModule } from "../HeroAltarModule";
import HeroAltarEquipItem, { HeroAltarEquipItemData } from "./HeroAltarEquipItem";


@RefClass
export class HeroAltarEquipListPanel extends BasePanel {

    public altarList: ScrollerListComponent<HeroAltarEquipItemData>;
    private btn_close: CommonButtonComponent;

    public constructor() {
        super();
        this.skinName = `heroAltar/prefabs/HeroAltarEquipListPanel`;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this.altarList = this.ResBase.getComponent("content", ScrollerListComponent);
        this.altarList.setItemComponent(HeroAltarEquipItem);
        this.btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent)

    }

    protected addEvents(): void {
        super.addEvents();
        this.btn_close.addListener(BtnEventType.OnTouchTap, this.close, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this.btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this);
    }

    public updateView(arg?: HeroAltarEquipItemData): void {
        super.updateView(arg);

        let uuids = HeroAltarModule.Ins.info.resonanceHeroList;
        let listData: HeroAltarEquipItemData[] = [];

        for (let i = 0; i < uuids.length; i++) {
            let uuid = uuids[i];
            let eqInfos = HeroEquipModule.Ins.getHeroEquips(uuid);
            for (let i = 0; i < eqInfos.length; i++) {
                let eqInfo = eqInfos[i];
                listData.push({
                    hero: HeroModule.Ins.getHero(uuid),
                    equipInfo: eqInfo
                })
            }
        }
        //排序

        this.altarList.dataProvider = listData;
    }
}