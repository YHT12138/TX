import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CanyonSelectBuffViewVo } from "./vos/CanyonSelectBuffViewVo";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ListView } from "../../component/ui/list/ListView";
import { CanyonBuffItem } from "./components/CanyonBuffItem";
import { CanyonBuffItemVo } from "./vos/CanyonBuffItemVo";
import { CanyonModule } from "./CanyonModule";
import { CanyonBuff_Canyon_S2C } from "../../proxy/proto/CanyonProto";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";

@RefClass
export class CanyonBuffRewardView extends BasePanel {
	private buff_list: ListView;
	private comfirm_btn: CommonButtonComponent;

	private _module: CanyonModule = CanyonModule.Ins;

	constructor() {
		super();
		this.skinName = "canyon/prefabs/view/canyon_buff_reward_view";
	}

	public init(root: cc.Node) {
		super.init(root);
		this.buff_list = this.ResBase.getComponent("buff_list", ListView);
		this.buff_list.setItemComponent(CanyonBuffItem);
		this.comfirm_btn = this.ResBase.getComponent("comfirm_btn", CommonButtonComponent);
	}

	public initRunData(params: CanyonSelectBuffViewVo) {
		super.initRunData(params);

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

	protected addEvents() {
		super.addEvents();
		this.comfirm_btn.addListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
	}

	protected removeEvents() {
		super.removeEvents();
		this.comfirm_btn.removeListener(BtnEventType.OnTouchEnd, this._onComfirmBtnTouchEndHandler, this);
	}

	private _onComfirmBtnTouchEndHandler() {
		this.close(true);
	}

	protected onClose() {
		super.onClose();
	}
}
