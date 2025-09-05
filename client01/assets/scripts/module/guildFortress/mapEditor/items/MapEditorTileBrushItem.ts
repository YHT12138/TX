/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { IListItem } from "../../../../component/ui/list/ListView";
import { BaseComponent } from "../../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { GuildFortressMapBaseTileBrushVo } from "../../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { MapEditoUtils } from "../utils/MapEditoUtils";

const { ccclass, property } = cc._decorator;

export interface IMapEditorTileBrushItemData {
    brushVo: GuildFortressMapBaseTileBrushVo;
    selected: boolean;
    onClick: (brushVo: GuildFortressMapBaseTileBrushVo) => any;
}

@ccclass
export class MapEditorTileBrushItem extends BaseComponent implements IListItem {
    @property(cc.Sprite)
    public tileSrc: cc.Sprite = undefined;
    @property(cc.Label)
    public tileName: cc.Label = undefined;
    @property(cc.Label)
    public buildName: cc.Label = undefined;
    @property(GameButton)
    public btn: GameButton = undefined;


    public index: number;
    private _data: IMapEditorTileBrushItemData;

    public get data(): IMapEditorTileBrushItemData {
        return this._data;
    }

    public set data(data: IMapEditorTileBrushItemData) {
        this.setData(data);

        let brushVo = data.brushVo;
        this.tileSrc.spriteFrame = brushVo.spriteFrame;
        this.tileSrc.node.color = brushVo.spriteColor;
        this.tileSrc.node.opacity = brushVo.spriteOpacity;
        this.tileSrc.node.rotation = brushVo.spritRotate;
        this.tileName.string = '名字：' + MapEditoUtils.filterEditorName(data.brushVo.brushName);
        this.buildName.string = '建筑类型：' + MapEditoUtils.getBuildName(brushVo.buildType);
        if (data.selected) {
            this.node.color = new cc.Color(166, 210, 154);
        } else {
            this.node.color = new cc.Color(218, 218, 218);
        }
    }

    public setData(data: IMapEditorTileBrushItemData): void {
        if (!data) return;
        this._data = data;
    }

    public onEnable(): void {
        this.btn.addListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    public onDisable(): void {
        this.btn.removeListener(BtnEventType.OnTouchTap, this._onClick, this);
    }

    private _onClick(): void {
        this.data.onClick(this.data.brushVo);
    }
}