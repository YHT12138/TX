import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ItemSimpleDetailView } from "../../../common/entites/detail/ItemSimpleDetailView";

@RefClass
export class ActView343ItemSimpleDetailView extends ItemSimpleDetailView {

	public updateView(args: any): void {
		super.updateView(args);
		this._baseItem.isShowNumLabel = true;
	}

}
