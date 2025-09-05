/*
 * @Author: yg
 * @Date: 2023/03/29
 * @Description: 英雄重置活动选择英雄面板
 */

import { ScrollerListComponent } from "../../../../../component/ui/list/ScrollerListComponent";
import { HeroLO } from "../../../../../config/HeroLO";
import { PopMgr } from "../../../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../../extension/components/GameBtn/BtnEventType";
import { EColorType_Common_Enum } from "../../../../../proxy/proto/CommonProto";
import { CommonButtonComponent } from "../../../../common/component/CommonButtonComponent";
import { HeroModule } from "../../../../hero/HeroModule";
import { ActView361ChooseHeroPanelHeroItem, IActView361ChooseHeroPanelHeroItemData } from "../components/ActView361ChooseHeroPanelHeroItem";

export interface IActView361ChooseHeroPanelData {
    curHeroUuid: string;
    confirmCB: (uuid: string) => any;
}

@RefClass
export class ActView361ChooseHeroPanel extends BasePanel {
    private _heroList: ScrollerListComponent<IActView361ChooseHeroPanelHeroItemData>;
    private _confirmBtn: CommonButtonComponent;

    private _param: IActView361ChooseHeroPanelData;
    private _curChooseUuid: string = '';

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/361/ActView361ChooseHeroPanel";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._heroList = this.ResBase.getComponent("content", ScrollerListComponent);
        this._heroList.setItemComponent(ActView361ChooseHeroPanelHeroItem);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", CommonButtonComponent);
    }

    protected addEvents(): void {
        super.addEvents();
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    public updateView(arg: IActView361ChooseHeroPanelData): void {
        super.updateView(arg);
        this._param = arg;

        this._curChooseUuid = arg?.curHeroUuid ?? '';
        this._updateHeroList();
    }

    private _updateHeroList(): void {
        let listData: IActView361ChooseHeroPanelHeroItemData[] = [];
        HeroModule.Ins.heroList.forEach((hero) => {
            if (hero.starLevel > 1) {
                let heroCfg = HeroLO.get(hero.code);
                if (heroCfg.color >= EColorType_Common_Enum.EColorTypeRed && !heroCfg.isVoidHero) {
                    listData.push({
                        heroInfo: hero,
                        gray: !!HeroModule.Ins.voidBindMap[hero.uuid],
                        choose: this._curChooseUuid == hero.uuid,
                        onClick: this._onItemClick.bind(this)
                    });
                }
            }
        })
        listData.sort((a, b) => {
            let heroA = a.heroInfo;
            let heroB = b.heroInfo;
            let cfgA = HeroLO.get(heroA.code);
            let cfgB = HeroLO.get(heroB.code);
            if (a.gray != b.gray) return a.gray ? 1 : -1;
            if (cfgA.color != cfgB.color) return cfgB.color - cfgA.color;
            if (heroA.starLevel != heroB.starLevel) return heroB.starLevel - heroA.starLevel;
            if (heroA.level != heroB.level) return heroB.level - heroA.level;
            return heroA.code - heroB.code;
        })
        this._heroList.replaceAll(listData);
    }

    private _onItemClick(uuid: string): void {
        if (HeroModule.Ins.voidBindMap[uuid]) {
            PopMgr.Ins.show(`已羁绊传说队士，无法重置，请先解除羁绊`)
            return
        }
        this._curChooseUuid = uuid;
        this._updateHeroList();
    }

    private _onConfirmBtnClick(): void {
        if (this._curChooseUuid) {
            this._param.confirmCB(this._curChooseUuid);
            this.close();
        } else {
            PopMgr.Ins.show('请先选择要重置的队士');
        }
    }

    private _clear(): void {
        this._curChooseUuid = '';
    }

    protected onClose(): void {
        super.onClose();
        this._clear();
    }
}