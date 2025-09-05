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
export class MapEditorLoadView extends BasePanel {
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

        this._ViewTitle.string = '加载地图';
        this._confirmBtnTxt.string = '加载';

        let listData: IMapEditorInputItemData[] = [];
        listData.push({ title: '地图路径：', defaultValue: 'guildFortress/maps/map_01' });
        this._InfoLayout.dataProvider = listData;
    }

    private _onConfirmBtnClick(): void {
        let pathItem = this._InfoLayout.content.node.children[0].getComponent(MapEditorInputItem);
        if (!pathItem) return;
        let mapPath = pathItem.input.string;
        if (!mapPath) {
            PopMgr.Ins.show('请输入地图名');
            return;
        }

        MapEditorModule.Ins.loadMap(mapPath);
        UIMgr.Ins.closeByLayerType(UILayerType.View);
    }
}