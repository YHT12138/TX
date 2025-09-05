import { ListItemRenderComponent } from "../../component/ui/list/ListItemRenderComponent";

const { ccclass, property } = cc._decorator;


export type NoticeBoardPanelItemData = {
    text: string,
}


@ccclass
export class NoticeBoardPanelItem extends ListItemRenderComponent<NoticeBoardPanelItemData> {

    @property(cc.RichText)
    public item: cc.RichText = undefined;



    public dataChanged(): void {
        super.dataChanged()

        this.item.string = this.data.text
    }

}