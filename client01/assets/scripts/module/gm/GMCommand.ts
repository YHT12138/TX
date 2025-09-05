import { BaseComponent } from "../../extension/components/BaseComponent";
import { IListItem, ListView } from "../../component/ui/list/ListView";
import { UIMgr } from "../../core/manager/UIMgr";
import { PopMgr } from "../../core/popMessage/PopMgr";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { ResPathUtils } from "../../core/utils/ResPathUtils";
import { List } from "../../extension/basecore/List";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { GameSprite } from "../../extension/game/GameSprite";
import { MakeTestOper_Test_C2S } from "../../proxy/proto/TestProto";
import { TestProxy } from "../../proxy/proxy/TestProxy";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { GMCustomCommand } from "./GMCustomCommand";
import { GMModule } from "./GMModule";
import { GMCommandItem } from "./vos/GMCommandItem";
const { ccclass, property } = cc._decorator;

@ccclass
export class GMCommand extends BaseComponent implements IListItem {
    @property(cc.Node)
    paramsList: cc.Node = undefined;

    @property(cc.Label)
    lb_name: cc.Label = undefined

    @property(GameButton)
    btn_ok: GameButton = undefined

    @property(CommonButtonComponent)
    btn_add: CommonButtonComponent = undefined

    @property(GameSprite)
    btn_collectIcon: (GameSprite) = undefined


    private _data: GMCommandItem;

    private _start: boolean = false;
    public index: number = 0;
    private _tempNode: cc.Node = undefined;

    get data(): GMCommandItem {
        return this._data
    }

    set data(d: GMCommandItem) {
        this._data = d;
        this.updateNode();
    }

    start() {
        // [3]
        this._start = true;
        this._tempNode = this.paramsList.children[0];
        this._tempNode.parent = null;
        // this._tempNode.on("editing-did-ended", this.onTextChanged, this)
        this.updateNode();
    }

    onEnable() {
        this.btn_ok.addListener(BtnEventType.OnTouchTap, this.execute, this);
        this.btn_add.addListener(BtnEventType.OnTouchTap, this.collect, this)
    }

    onDisable() {
        this.btn_ok.removeListener(BtnEventType.OnTouchTap, this.execute, this);
        this.btn_add.removeListener(BtnEventType.OnTouchTap, this.collect, this)

    }

    onTextChanged(editbox: cc.EditBox) {
        let node = editbox.node;
        let i = node.parent.children.indexOf(node);
        let str = editbox.string;
        GMModule.Ins.setCommandCache(this.data.viewName, this.index, i, str);
    }

    updateNode() {

        if (!this._start || !this._data) return;

        this.lb_name.string = this._data.name;
        let a = (UserCacheMgr.Ins.getData("test") as List<GMCommandItem>) || new List()

        if (this._data.viewName === 'collection') {
            this.btn_collectIcon.source = ResPathUtils.getCommonTexturePath("btn/common_btn_guanbi")
        }
        else {
            this.btn_collectIcon.source = ResPathUtils.getCommonTexturePath("btn/common_btn_jiahao");
            a.forEach((value, index) => {
                if (value.name === this._data.name) {
                    this.btn_collectIcon.source = ResPathUtils.getCommonTexturePath("btn/common_btn_guanbi")
                }
            })
        }


        // console.log("数据", this._data.commandParasm)
        for (let i = 0; i < this._data.commandParasm.length; i++) {
            let parasmData = this._data.commandParasm[i];
            let node = undefined
            if (i >= this.paramsList.children.length) {
                node = cc.instantiate(this._tempNode);
                node.parent = this.paramsList
            } else {
                node = this.paramsList.children[i]
            }
            let editBox = node.getComponent(cc.EditBox) as cc.EditBox;
            node.off("editing-did-ended", this.onTextChanged, this)
            node.on("editing-did-ended", this.onTextChanged, this)

            let cacheStr = GMModule.Ins.getCommandCache(this.data.viewName, this.index, i);
            if (cacheStr != "") {
                editBox.string = cacheStr
            } else {
                editBox.string = parasmData.defaule
            }
            editBox.placeholder = parasmData.tips_name

            //单个的时候，修改下宽度
            // if (this._data.commandParasm.length == 1) {
            //     node.width = 660
            // } else {
            //     node.width = 325
            // }
        }

        for (let i = this._data.commandParasm.length; i < this.paramsList.children.length; i++) {
            let node = this.paramsList.children[i];
            node.destroy();
        }
    }

    collect() {
        if (this.btn_collectIcon.source === ResPathUtils.getCommonTexturePath("btn/common_btn_jiahao")) {
            //添加
            let a = (UserCacheMgr.Ins.getGlobalData("test") as List<GMCommandItem>) || new List()
            a.push(this._data)
            UserCacheMgr.Ins.saveGlobalData('test', a)
            this.btn_collectIcon.source = ResPathUtils.getCommonTexturePath("btn/common_btn_guanbi");
        }
        else if (this.btn_collectIcon.source === ResPathUtils.getCommonTexturePath("btn/common_btn_guanbi")) {
            //移除
            let a = (UserCacheMgr.Ins.getGlobalData("test") as List<GMCommandItem>) || new List()
            a.forEach((value, index) => {
                if (value.name === this._data.name) {
                    a.remove(value);
                }
            })
            UserCacheMgr.Ins.saveGlobalData('test', a)
            if ('collection' === this._data.viewName) {
                this.node.destroy()
            }
            else {
                this.btn_collectIcon.source = ResPathUtils.getCommonTexturePath("btn/common_btn_jiahao");
            }
        }
    }

    execute() {

        let cmd = this._data.cmd;
        if (GMCustomCommand[cmd]) {
            let parasm = []
            for (let i = 0; i < this.paramsList.children.length; i++) {
                let dditBox = this.paramsList.children[i].getComponent(cc.EditBox);
                parasm.push(dditBox.string);
            }
            GMCustomCommand[cmd](parasm);
            UIMgr.Ins.close("GMView");
        } else {
            if (this.data.expression && this.data.expression.length > 0) {
                let str = this.data.expression;
                for (let i = 0; i < this.paramsList.children.length; i++) {
                    let dditBox = this.paramsList.children[i].getComponent(cc.EditBox);
                    str = str.replace("${" + i + "}", dditBox.string);
                }
                try {
                    let parasm = JSON.parse(str);
                    let cmd = new MakeTestOper_Test_C2S();
                    cmd.cmd = this.data.cmd.toString();
                    cmd.extra = str;
                    console.log("执行外挂", parasm, cmd);
                    TestProxy.Ins.MakeTestOperRequest(cmd, []);
                    UIMgr.Ins.close("GMView");
                } catch (e) {
                    console.log("外挂执行失败", str, e);
                }
            }
        }
    }

    protected onDestroy(): void {
        if (this._tempNode) {
            this._tempNode.destroy();
            this._tempNode = undefined;
        }
    }
}
