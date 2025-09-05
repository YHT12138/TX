/*
 * @Descripttion:
 * @version:
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:05
 * @LastEditors: yf
 * @LastEditTime: 2023-09-11 17:19:43
 */
import { BaseComponent } from "../../extension/components/BaseComponent";
import { ListView } from "../../component/ui/list/ListView";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { List } from "../../extension/basecore/List";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GMCommandListData } from "./GMCommandListData";
import { GMModule } from "./GMModule";
import { GMCommandItem } from "./vos/GMCommandItem";

const { ccclass, property } = cc._decorator;

@ccclass
export class GMMain extends BaseComponent {
    // [1]
    // dummy = '';

    @property(cc.Node)
    main_view: cc.Node = undefined;

    @property(cc.Node)
    node_content: cc.Node = undefined;

    private _curToggle: number = -1;

    start() {
        // [3]
        this.setViewByIndex(0);
    }

    setViewByIndex(index: number) {
        this.updateContentView(index);
    }

    updateContentView(index: number) {
        if (this._curToggle != index) {
            this._curToggle = index;
            for (let i = 0; i < this.node_content.children.length; i++) {
                let node = this.node_content.children[i];
                node.active = (this._curToggle == i);
                if (index === 0 && node.active) {
                    let a = (UserCacheMgr.Ins.getGlobalData("test") as List<GMCommandItem>) || new List()
                    let listData = node.getComponent(GMCommandListData);
                    listData.change(a);
                }
                // if(node.active){
                //     let listData = node.getComponent(GMCommandListData);
                //     listData.enabled = true;
                // }
            }
        }
    }

    onToggle(target: cc.Toggle, customEventData: string) {
        let a = target.node;
        let index = a.parent.children.indexOf(a);
        this.updateContentView(index);
    }
}