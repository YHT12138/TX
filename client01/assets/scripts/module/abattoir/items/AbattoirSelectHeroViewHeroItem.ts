/*
 * @Author: yg
 * @Date: 2023/08/07
 * @Description: 角斗场英雄选择界面英雄item
 */

import { IListItem } from "../../../component/ui/list/ListView";
import { HeroLO } from "../../../config/HeroLO";
import { PROFESSION_CONFIG } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../extension/game/GameButton";
import { MODEL_QUALITY } from "../../../extension/game/GameSpine";
import { GameSprite } from "../../../extension/game/GameSprite";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroDataLoader } from "../../common/entites/loader/HeroDataLoader";
import { HeroDynamicModel } from "../../hero/HeroDynamicModel";
import { HeroUtils } from "../../hero/utils/HeroUtils";
import { AbattoirHeroDetailView, IAbattoirHeroDetailViewData } from "../views/AbattoirHeroDetailView";

const { ccclass, property } = cc._decorator;

export interface IAbattoirSelectHeroViewHeroItemData {
    code: number;
    index: number;
    onTouchNodeClick: (index: number) => any;
}

@ccclass
export class AbattoirSelectHeroViewHeroItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public heroNode: cc.Node = undefined;
    @property(GameSprite)
    heroProfession: GameSprite = undefined;
    @property(cc.Label)
    heroName: cc.Label = undefined;
    @property(GameButton)
    detailBtn: GameButton = undefined;
    @property(cc.Node)
    public touchNode: cc.Node = undefined;

    private _heroModel: HeroDynamicModel;


    public index: number;
    private _data: IAbattoirSelectHeroViewHeroItemData;

    public get data(): IAbattoirSelectHeroViewHeroItemData {
        return this._data;
    }

    public set data(data: IAbattoirSelectHeroViewHeroItemData) {
        this.setData(data);
    }

    public setData(data: IAbattoirSelectHeroViewHeroItemData): void {
        if (!data) return;
        this._data = data;

        let config = HeroLO.get(data.code);
        if (!config) return;
        
        if (!this._heroModel) {
            this._heroModel = this.heroNode.getComponent(HeroDynamicModel);
            this._heroModel.qualityLevel = MODEL_QUALITY.LOW;
        }
        let loader = EntityDataLoader.Ins.getDataLoaderByTypeCode(EEntityType_Common_Enum.EEntityTypeHero, data.code) as HeroDataLoader;
        this._heroModel.model = loader.model;
        this.heroProfession.source = PROFESSION_CONFIG[config.profession].smallIcon;
        this.heroName.string = loader.name;
        this.heroName.node.color = HeroUtils.getHeroNameColor(data.code);
    }

    public onEnable(): void {
        this.detailBtn.addListener(BtnEventType.OnTouchTap, this._onDetaileBtnClick, this);
        this.touchNode.on(cc.Node.EventType.TOUCH_END, this._onTouchNodeClick, this);
    }

    public onDisable(): void {
        this.detailBtn.removeListener(BtnEventType.OnTouchTap, this._onDetaileBtnClick, this);
        this.touchNode.off(cc.Node.EventType.TOUCH_END, this._onTouchNodeClick, this);
    }

    private _onDetaileBtnClick(): void {
        let code = this.data?.code;
        if (code) {
            let param: IAbattoirHeroDetailViewData = {
                code: code,
            }
            UIMgr.Ins.open(AbattoirHeroDetailView, UILayerType.View, param);
        }
    }

    private _onTouchNodeClick(): void {
        this.data.onTouchNodeClick(this.data.index);
    }
}