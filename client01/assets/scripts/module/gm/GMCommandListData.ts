import { BaseComponent } from "../../extension/components/BaseComponent";
import { ListView } from "../../component/ui/list/ListView";
import { GMCommandItem } from "./vos/GMCommandItem";

const { ccclass, property, executeInEditMode } = cc._decorator;

@ccclass
export class GMCommandListData extends BaseComponent {
    @property([GMCommandItem])
    items: GMCommandItem[] = []

    @property(ListView)
    listView: ListView = undefined

    @property
    viewName: string = ""

    private _dirty: boolean = true;


    start() {

    }

    onEnable() {
        // this._dirty = true;
    }


    onDisable() {
        // this._dirty = true;
    }

    change(a) {

        this.items = [];
        this.items = a

        this._dirty = true
    }

    update() {
        if (this._dirty) {
            this._dirty = false;

            for (let i = 0; i < this.items.length; i++) {
                let element = this.items[i];
                element.viewName = this.viewName
            }

            this.listView.dataProvider = this.items.concat([]);
        }
    }
}