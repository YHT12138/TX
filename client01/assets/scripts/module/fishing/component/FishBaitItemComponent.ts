
import { BaseItem } from "../../../component/ui/item/BaseItem";
import { IListItem } from "../../../component/ui/list/ListView";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { IEntityDataLoader } from "../../common/entites/loader/IEntityDataLoader";

const { ccclass, property, executeInEditMode, requireComponent } = cc._decorator;

@ccclass
export class FishBaitItemComponent extends BaseComponent implements IListItem{
	index: number;

	@property(cc.Node)
	baseItemNode: cc.Node = undefined;

	@property(GameLabel)
	lb_name: GameLabel = undefined;
	
	@property(GameLabel)
	lb_desc: GameLabel = undefined;

	@property(GameLabel)
	lb_num2: GameLabel = undefined;

	@property(CommonButtonComponent)
	btn_changed ?: CommonButtonComponent = undefined;

	private baseItem: BaseItem;

	private _data: { loader: IEntityDataLoader, isDefault: boolean, cb: (index:number)=>void } = undefined;

    private _nodeEnable: boolean = false;

	onLoad(){
		this.baseItem = this.baseItemNode.getComponent(BaseItem);
	}

    protected onEnable(): void {
        this._nodeEnable = true;
		this.updateData();
		if(this.btn_changed){
			this.btn_changed.addListener(BtnEventType.OnTouchTap, this.onClick, this);
		}
		
    }

    protected onDisable(): void {
        this._nodeEnable = false;
		if(this.btn_changed){
			this.btn_changed.removeListener(BtnEventType.OnTouchTap, this.onClick, this);
		}
    }


	set data(data: { loader: IEntityDataLoader, isDefault: boolean, cb: (index:number)=>void }) {
		this._data = data;
		this.updateData();
	}

	get data(): { loader: IEntityDataLoader, isDefault: boolean, cb: (index:number)=>void } {
		return this._data;
	}

	private onClick(){
		if(this._data && this._data.cb){
			this._data.cb(this._data.loader.code)
		}
	}

	private updateData(){

		if(this._data && this._nodeEnable){
			if (this.baseItem && this._data.loader) {
				this.baseItem.isShowNumLabel = !this._data.isDefault
				this.baseItem.loader = this._data.loader
			}

			this.lb_num2.node.active = this._data.isDefault;
			
	
			this.lb_name.string = this._data.loader.name;
			this.lb_desc.string = this._data.loader.desc;
	
			this.baseItem.frame.node.active = this.baseItem.iconFrame.node.active = !!this._data.loader
			this.baseItem.touchEnable = false
		}


	}
}
