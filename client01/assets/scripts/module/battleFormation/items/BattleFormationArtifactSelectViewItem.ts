/*
 * @Author: yg
 * @Date: 2022/09/27
 * @Description: 
 */

import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { COLOR_2_FONT_COLOR } from "../../../core/constant/ClientEnum";
import { UIMgr } from "../../../core/manager/UIMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { EEntityType_Common_Enum } from "../../../proxy/proto/CommonProto";
import { HeroArtifact_GameDef_S2C } from "../../../proxy/proto/GameDefProto";
import { EntityDataLoader } from "../../common/entites/EntityDataLoader";
import { HeroArtifactDataLoader } from "../../common/entites/loader/HeroArtifactDataLoader";
import { ToyDetailView } from "../../hero_artifact/toySystem/ToyDetailView";
import { ToyItemData } from "../../hero_artifact/toySystem/ToyItemComp";

const { ccclass, property } = cc._decorator;

export interface IBattleFormationArtifactSelectViewItemData {
    artifactInfo: HeroArtifact_GameDef_S2C;
    artifactNum: number;
    teamId: number;
    heroUuid: string;
}

@ccclass
export class BattleFormationArtifactSelectViewItem extends BaseComponent implements IListItem {
    @property(cc.Node)
    public baseItemNode: cc.Node = undefined;
    @property(cc.Label)
    artifactName: cc.Label = null;

    private _baseItem: BaseItem;
    private get baseItem() {
        if (!this._baseItem) {
            this._baseItem = this.baseItemNode.getComponent(BaseItem);
            this._baseItem.touchEnable = false;
            this._baseItem.isShowNameLabel = false;
        }
        return this._baseItem;
    }

    public index: number;
    private _data: IBattleFormationArtifactSelectViewItemData;

    public get data(): IBattleFormationArtifactSelectViewItemData {
        return this._data;
    }

    public set data(data: IBattleFormationArtifactSelectViewItemData) {
        this.setData(data);
    }

    public setData(data: IBattleFormationArtifactSelectViewItemData): void {
        if (!data) return;
        this._data = data;

        let artifact = data.artifactInfo;
        let loader = EntityDataLoader.Ins.getDataLoader({ type: EEntityType_Common_Enum.EEntityTypeHeroArtifact, code: artifact.code, num: data.artifactNum }) as HeroArtifactDataLoader;
        this.baseItem.loader = loader;
        this.artifactName.string = loader.name;
        this.artifactName.node.color = cc.color().fromHEX(COLOR_2_FONT_COLOR[loader.color]);
    }

    public onEnable(): void {
        this.baseItemNode.on(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    public onDisable(): void {
        this.baseItemNode.off(cc.Node.EventType.TOUCH_END, this._onClick, this);
    }

    private _onClick(): void {
        let param: ToyItemData = {
            heroUUid: this.data.heroUuid,
            toyInfo: this.data.artifactInfo,
            isShowUpStar: false,
            teamId: this.data.teamId
        }
        UIMgr.Ins.open(ToyDetailView, UILayerType.View, param);
    }
}