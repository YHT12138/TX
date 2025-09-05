/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 地图编辑器主界面
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { Dictionary } from "../../../../extension/basecore/Dictionary";
import { List } from "../../../../extension/basecore/List";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { EnumUtils } from "../../../../extension/utils/EnumUtils";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { EMapGridType_GuildFortress_Enum } from "../../../../proxy/proto/GuildFortressProto";
import { GuildFortressMapBaseTileBrushVo } from "../../map/base/vos/GuildFortressMapBaseTileBrushVo";
import { MapEditorModule } from "../MapEditorModule";
import { IMapEditorTileBrushItemData, MapEditorTileBrushItem } from "../items/MapEditorTileBrushItem";
import { IMapEditorTileTypeItemData, MapEditorTileTypeItem } from "../items/MapEditorTileTypeItem";
import { MapEditorEventType } from "../types/MapEditorEventType";
import { MapEditorTileType } from "../types/MapEditorModuleEnum";
import { MapEditoUtils } from "../utils/MapEditoUtils";
import { MapEditorMenuListView } from "./MapEditorMenuListView";


@RefClass
export class MapEditorView extends BaseView {
    private _menuBtn: GameButton;
    private _MapNameText: cc.Label;
    private _cubePositionText: cc.Label;
    private _BlockInfoBtn: GameButton;
    private _BlockSelected: cc.Node;
    private _tileTypeList: ListView;
    private _tileBrushList: ListView;
    private _curCrystalNumText: cc.Label;

    private _brushTypeStore = new Dictionary<MapEditorTileType, List<GuildFortressMapBaseTileBrushVo>>();
    private _curType: MapEditorTileType;

    public constructor() {
        super();
        this.skinName = "guildFortress/mapEditor/mapEditorView";
        this.isBlockInputEvents = false;
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._menuBtn = this.ResBase.getComponent("menuBtn", GameButton);
        this._MapNameText = this.ResBase.getComponent("MapNameText", cc.Label);
        this._cubePositionText = this.ResBase.getComponent("cubePositionText", cc.Label);
        this._BlockInfoBtn = this.ResBase.getComponent("BlockInfoBtn", GameButton);
        this._BlockSelected = this.ResBase.getNode("BlockSelected");
        this._tileTypeList = this.ResBase.getComponent("tileTypeList", ListView);
        this._tileTypeList.setItemComponent(MapEditorTileTypeItem);
        this._tileBrushList = this.ResBase.getComponent("tileBrushList", ListView);
        this._tileBrushList.setItemComponent(MapEditorTileBrushItem);
        this._curCrystalNumText = this.ResBase.getComponent("curCrystalNumText", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._menuBtn.addListener(BtnEventType.OnTouchTap, this._onMenuBtnClick, this);
        this._BlockInfoBtn.addListener(BtnEventType.OnTouchTap, this._onBlockInfoBtnClick, this);

        MapEditorModule.Ins.addListener(MapEditorEventType.MapLoadComplete, this._refreshView, this);
        MapEditorModule.Ins.addListener(MapEditorEventType.BlockVisibleUpdate, this._updateBlockVisible, this);
        MapEditorModule.Ins.addListener(MapEditorEventType.MapNameUpdate, this._updateMapName, this);
        MapEditorModule.Ins.addListener(MapEditorEventType.TilePositionUpdate, this._updateCubePos, this);
        MapEditorModule.Ins.addListener(MapEditorEventType.BurshUpdate, this._updateTileBrushList, this);
        MapEditorModule.Ins.addListener(MapEditorEventType.AddOrDeleteBuild, this._updateCrystalNum, this);

        cc.systemEvent.on(cc.SystemEvent.EventType.KEY_DOWN, this._onKeyDownHandler, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._menuBtn.removeListener(BtnEventType.OnTouchTap, this._onMenuBtnClick, this);
        this._BlockInfoBtn.removeListener(BtnEventType.OnTouchTap, this._onBlockInfoBtnClick, this);

        MapEditorModule.Ins.removeListener(MapEditorEventType.MapLoadComplete, this._refreshView, this);
        MapEditorModule.Ins.removeListener(MapEditorEventType.BlockVisibleUpdate, this._updateBlockVisible, this);
        MapEditorModule.Ins.removeListener(MapEditorEventType.MapNameUpdate, this._updateMapName, this);
        MapEditorModule.Ins.removeListener(MapEditorEventType.TilePositionUpdate, this._updateCubePos, this);
        MapEditorModule.Ins.removeListener(MapEditorEventType.BurshUpdate, this._updateTileBrushList, this);
        MapEditorModule.Ins.removeListener(MapEditorEventType.AddOrDeleteBuild, this._updateCrystalNum, this);

        cc.systemEvent.off(cc.SystemEvent.EventType.KEY_DOWN, this._onKeyDownHandler, this);
    }

    private _onKeyDownHandler(event: cc.Event.EventKeyboard) {
        switch (event.keyCode) {
            case cc.macro.KEY.h:
                this._onBlockInfoBtnClick();
                break;
        }
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._refreshView();
    }

    private _refreshView(): void {
        this._initBrushStore();
        this._updateMapName();
        this._updateCubePos();
        this._updateBlockVisible();
        this._updateCrystalNum();
        this._updateCurType(MapEditorTileType.Ground);
    }

    private _initBrushStore(): void {
        this._brushTypeStore.clear();
        MapEditorModule.Ins.gameMap.brushStore.foreach((brushName, brushVo) => {
            let type = MapEditoUtils.getBrushType(brushVo.brushName);
            let brushList = this._brushTypeStore.getValue(type);
            if (!brushList) {
                brushList = new List<GuildFortressMapBaseTileBrushVo>();
                this._brushTypeStore.add(type, brushList);
            }
            brushList.add(brushVo);
        })
    }

    private _updateMapName(): void {
        if (MapEditorModule.Ins.isEditing) {
            this._MapNameText.string = "地图名:" + MapEditorModule.Ins.gameMap.mapVo.mapName;
        } else {
            this._MapNameText.string = "地图名:无";
        }
    }

    private _updateCubePos(): void {
        if (MapEditorModule.Ins.isEditing) {
            this._cubePositionText.node.active = true;
            let curTileCubePos = MapEditorModule.Ins.curTileCube;
            let curIndex = MapEditorModule.Ins.curTileIndex;
            this._cubePositionText.string = `q:${curTileCubePos.x} r:${curTileCubePos.y} s:${curTileCubePos.z} index:${curIndex}`;
        } else {
            this._cubePositionText.node.active = false;
        }
    }

    private _updateBlockVisible(): void {
        if (MapEditorModule.Ins.isEditing) {
            this._BlockInfoBtn.node.active = true;
            this._BlockSelected.active = MapEditorModule.Ins.isBlockVisible;
        } else {
            this._BlockInfoBtn.node.active = false;
        }
    }

    private _updateCrystalNum(): void {
        if (MapEditorModule.Ins.isEditing) {
            this._curCrystalNumText.node.active = true;
            let mapVo = MapEditorModule.Ins.gameMap.mapVo;
            let crystalNum = 0;
            mapVo.builds.foreach((index, build) => {
                if (build.buildType == EMapGridType_GuildFortress_Enum.Crystal) crystalNum++;
            });
            this._curCrystalNumText.string = "当前魂火数量：" + crystalNum;
        } else {
            this._curCrystalNumText.node.active = false;
        }
    }

    private _updateCurType(type: MapEditorTileType): void {
        if (!MapEditorModule.Ins.isEditing) return;

        if (this._curType != type) {
            this._curType = type;
            this._updateTileTypeList();
            this._updateTileBrushList();
        }
    }

    private _updateTileTypeList(): void {
        let listData: IMapEditorTileTypeItemData[] = [];
        EnumUtils.getValues(MapEditorTileType).forEach((typeStr: string) => {
            let type = +typeStr;
            listData.push({ type: type, selected: this._curType == type, onClick: this._onTileTypeClick.bind(this) });
        });
        this._tileTypeList.dataProvider = listData;
    }

    private _onTileTypeClick(type: MapEditorTileType): void {
        this._updateCurType(type);
    }

    private _updateTileBrushList(): void {
        let listData: IMapEditorTileBrushItemData[] = [];
        let curBrush = MapEditorModule.Ins.gameMap.curBurshVo;
        this._brushTypeStore.getValue(this._curType).forEach((brushVo) => {
            listData.push({ brushVo: brushVo, selected: curBrush?.brushName == brushVo.brushName, onClick: this._onTileBrushClick.bind(this) });
        })
        this._tileBrushList.dataProvider = listData;
    }

    private _onTileBrushClick(brushVo: GuildFortressMapBaseTileBrushVo): void {
        MapEditorModule.Ins.gameMap.changeBursh(brushVo);
    }

    private _onMenuBtnClick(): void {
        UIMgr.Ins.open(MapEditorMenuListView, UILayerType.View);
    }

    private _onBlockInfoBtnClick(): void {
        MapEditorModule.Ins.isBlockVisible = !MapEditorModule.Ins.isBlockVisible;
    }

    protected onClose(): void {
        super.onClose();
        this._curType = undefined;
    }
}