/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { MapEditorModule } from "../MapEditorModule";
import { IMapEditorMenuListItemData, MapEditorMenuListItem } from "../items/MapEditorMenuListItem";
import { MapEditorCreateView } from "./MapEditorCreateView";
import { MapEditorLoadView } from "./MapEditorLoadView";

@RefClass
export class MapEditorMenuListView extends BasePanel {
    private _ExBtnMenus: ListView;

    public constructor() {
        super();
        this.skinName = "guildFortress/mapEditor/mapEditorMenuListView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._ExBtnMenus = this.ResBase.getComponent("ExBtnMenus", ListView);
        this._ExBtnMenus.setItemComponent(MapEditorMenuListItem);
    }

    protected addEvents(): void {
        super.addEvents();
    }

    protected removeEvents(): void {
        super.removeEvents();
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._updateMenuList();
    }

    private _updateMenuList(): void {
        let listData: IMapEditorMenuListItemData[] = [];
        listData.push({ btnName: "创建新地图", onClick: this._onCreateNewMapBtnClick.bind(this) });
        listData.push({ btnName: "读取地图", onClick: this._onLoadMapBtnClick.bind(this) });
        if (MapEditorModule.Ins.isEditing) {
            // listData.push({ btnName: "修改地图信息", onClick: this._onChangeMapInfoBtnClick.bind(this) });
            listData.push({ btnName: "保存数据", onClick: this._onSaveMapInfoBtnClick.bind(this) });
        }
        this._ExBtnMenus.dataProvider = listData;
    }

    private _onCreateNewMapBtnClick(): void {
        UIMgr.Ins.closeByLayerType(UILayerType.View);
        UIMgr.Ins.open(MapEditorCreateView, UILayerType.View);
    }

    private _onLoadMapBtnClick(): void {
        UIMgr.Ins.closeByLayerType(UILayerType.View);
        UIMgr.Ins.open(MapEditorLoadView, UILayerType.View);
    }

    private _onChangeMapInfoBtnClick(): void {

    }

    private _onSaveMapInfoBtnClick(): void {
        MapEditorModule.Ins.uploadMapData();
    }
}