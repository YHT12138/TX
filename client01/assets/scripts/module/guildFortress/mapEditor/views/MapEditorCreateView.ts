/*
 * @Author: yg
 * @Date: 2023/05/22
 * @Description: 
 */

import { ListView } from "../../../../component/ui/list/ListView";
import { UIMgr } from "../../../../core/manager/UIMgr";
import { PopMgr } from "../../../../core/popMessage/PopMgr";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../../../extension/game/GameButton";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { MapEditorModule } from "../MapEditorModule";
import { IMapEditorInputItemData, MapEditorInputItem } from "../items/MapEditorInputItem";


@RefClass
export class MapEditorCreateView extends BasePanel {
    private _ViewTitle: cc.Label;
    private _InfoLayout: ListView;
    private _confirmBtn: GameButton;
    private _confirmBtnTxt: cc.Label;

    public constructor() {
        super();
        this.skinName = "guildFortress/mapEditor/mapEditorBaseInputView";
    }

    public init(root: cc.Node): void {
        super.init(root);
        this._ViewTitle = this.ResBase.getComponent("ViewTitle", cc.Label);
        this._InfoLayout = this.ResBase.getComponent("InfoLayout", ListView);
        this._InfoLayout.setItemComponent(MapEditorInputItem);
        this._confirmBtn = this.ResBase.getComponent("confirmBtn", GameButton);
        this._confirmBtnTxt = this.ResBase.getComponent("confirmBtnTxt", cc.Label);
    }

    protected addEvents(): void {
        super.addEvents();
        this._confirmBtn.addListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    protected removeEvents(): void {
        super.removeEvents();
        this._confirmBtn.removeListener(BtnEventType.OnTouchTap, this._onConfirmBtnClick, this);
    }

    public updateView(arg?: any): void {
        super.updateView(arg);

        this._ViewTitle.string = '创建新地图';
        this._confirmBtnTxt.string = '创建';

        let listData: IMapEditorInputItemData[] = [];
        listData.push({ title: '地图名：', defaultValue: 'map_01' });
        listData.push({ title: '地图宽度：', defaultValue: '10' });
        listData.push({ title: '地图高度：', defaultValue: '15' });
        this._InfoLayout.dataProvider = listData;
    }

    private _onConfirmBtnClick(): void {
        let nameItem = this._InfoLayout.content.node.children[0].getComponent(MapEditorInputItem);
        if (!nameItem) return;
        let mapName = nameItem.input.string;
        if (!mapName) {
            PopMgr.Ins.show('请输入地图名');
            return;
        }
        let widthItem = this._InfoLayout.content.node.children[1].getComponent(MapEditorInputItem);
        if (!widthItem) return;
        let mapWidth = +widthItem.input.string;
        if (!mapWidth) {
            PopMgr.Ins.show('请输入地图宽度');
            return;
        }
        let heightItem = this._InfoLayout.content.node.children[2].getComponent(MapEditorInputItem);
        if (!heightItem) return;
        let mapHeight = +heightItem.input.string;
        if (!mapHeight) {
            PopMgr.Ins.show('请输入地图高度');
            return;
        }

        MapEditorModule.Ins.createNewMap(mapName, mapWidth, mapHeight);
        UIMgr.Ins.closeByLayerType(UILayerType.View);
    }
}