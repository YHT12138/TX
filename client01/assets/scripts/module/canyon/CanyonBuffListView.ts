import { ListView } from "../../component/ui/list/ListView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { CanyonModule } from "./CanyonModule";
import { CanyonBuffItem } from "./components/CanyonBuffItem";
import { CanyonBuffItemVo } from "./vos/CanyonBuffItemVo";
import { CanyonBuff_Canyon_S2C } from "../../proxy/proto/CanyonProto";
import { BasePanel } from "../../core/view/compoment/BasePanel";

@RefClass
export class CanyonBuffListView extends BasePanel {
	private buff_list: ListView;

	//
	private _module: CanyonModule = CanyonModule.Ins;

	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_buff_list_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.buff_list = this.ResBase.getComponent("buff_list", ListView);
		this.buff_list.setItemComponent(CanyonBuffItem);
	}

	public initRunData() {
		super.initRunData();

		let buffData: CanyonBuffItemVo[] = [];
		this._module.buffList.forEach((buff: CanyonBuff_Canyon_S2C) => {
			let vo: CanyonBuffItemVo = {
				info: buff,
				isSelect: false,
			};
			buffData.push(vo);
		});
		this.buff_list.dataProvider = buffData;
	}
}
