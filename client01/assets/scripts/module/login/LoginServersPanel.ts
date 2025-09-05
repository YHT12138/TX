import { ListEvent } from "../../component/ui/list/event/ListEvent";
import { ListView } from "../../component/ui/list/ListView";
import { AgentEventType } from "../../core/agent/AgentEventType";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { List } from "../../extension/basecore/List";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";
import { ScrollerListComponent } from "../../component/ui/list/ScrollerListComponent";
import { GameButton } from "../../extension/game/GameButton";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";

@RefClass
export class LoginServersPanel extends BasePanel {
    private _scl_areaList: ListView;
    private _scr_serverList: ListView;
    private _btn_close: GameButton;
    
    private array = []

    private data: any[] = [];

    private selectAreaIndex = undefined

    // 登录回调
    private _loginCallback: Function;

    public constructor() {
        super()
        this.skinName = `player/prefabs/ServersSkin`
    }

    public init(root: cc.Node) {
        super.init(root);

        this._scl_areaList = this.ResBase.getComponent("list_area", ListView);
        this._scr_serverList = this.ResBase.getComponent("scr_serverList", ListView);
        this._btn_close = this.ResBase.getComponent("btn_close", GameButton);

        this.initList()
    }

    private initList() {
    }


    public updateView(args: any) {
        super.updateView(args);

        // this.data = AgentMgr.Ins.allServerData;
        // console.log("服务器数据", this.data)
        // if (this.data.length) {
        //     if (this.selectAreaIndex == undefined) {
        //         this.selectAreaIndex = this.data[0].list.length == 0 && this.data.length > 1 ? 1 : 0
        //     }
        //     this.updateAreaList()
        //     this.onAreaItemTap(undefined, 0, undefined)
        // } else {
        AgentMgr.Ins.getServerList();
        // }
    }

    private onAreaItemTap(index: number, data: any) {
        {
            let data = this._scl_areaList.dataProvider[this.selectAreaIndex]
            if (data) {
                data.isSelect = false
                this._scl_areaList.updateOneItem(this.selectAreaIndex, data)
            }
        }
        // console.log("前面点击", index, value);
        this.selectAreaIndex = index
        {
            let data = this._scl_areaList.dataProvider[this.selectAreaIndex]
            if (data) {
                data.isSelect = true
                this._scl_areaList.updateOneItem(this.selectAreaIndex, data)
            }
        }
        this.updateServerList()
    }

    private updateAreaList() {
        let dataList: any[] = []
        let index = 0;
        this.data.forEach(info => {
            dataList.push({ name: info.name, isSelect: index == this.selectAreaIndex })
            index++;
        })
        this._scl_areaList.dataProvider = dataList
    }

    private updateServerList() {
        let dataList: any[] = []
        let curInfo = this.data[this.selectAreaIndex]
        curInfo.list.forEach(server => {
            dataList.push({ info: server, showServer: curInfo.index == 0 })
        })
        dataList.sort((dataA, dataB) => {
            return dataB.info.area - dataA.info.area
        })
        this._scr_serverList.dataProvider = dataList
    }

    // private reRangeArray() {
    //     let servers = Utils.LocalStorageUtil.getItem("ServersList")
    //     let recentServerLists = JSON.parse(servers).reverse()
    //     let recentArr = []
    //     let notRecentArr = []
    //     let has = false
    //     this.array.forEach((ret) => {
    //         if (recentServerLists.some((item) => { return item.s_id == ret.s_id })) {
    //             recentArr.push(ret)
    //         } else {
    //             notRecentArr.push(ret)
    //         }
    //     })
    //     Utils.LocalStorageUtil.setItem("ServersList", JSON.stringify(recentArr.reverse()))
    //     // this.array.splice(0)
    //     this.array = recentArr.reverse().concat(notRecentArr)
    // }

    // private compareFunc(a: any, b: any) {
    //     let id = GameMVC.loginPy.serverSelect ? GameMVC.loginPy.serverSelect.s_id.toString() : ""
    //     if (a.s_id == id && b.s_id != id) {
    //         return -1
    //     } else if (a.s_id != id && b.s_id == id) {
    //         return 1
    //     }
    // // }

    // public perClose() {
    //     this.list_areaList.removeEventListener(eui.ItemTapEvent.ITEM_TAP, this.onAreaItemTap, this)
    // }


    private _getServerListSuccessHandler() {
        this.data = AgentMgr.Ins.allServerData;
        console.log("服务器数据", this.data)
        if (this.selectAreaIndex == undefined) {
            this.selectAreaIndex = this.data[0].list.length == 0 && this.data.length > 1 ? 1 : 0
        }
        this.updateAreaList()
        this.onAreaItemTap(0, undefined)

        // this.updateView(undefined);
    }

    private _getServerFailHandler() {

    }

    protected addEvents() {
        AgentMgr.Ins.addListener(AgentEventType.GetAllServerListSuccess, this._getServerListSuccessHandler, this);
        AgentMgr.Ins.addListener(AgentEventType.GetServerListFaild, this._getServerFailHandler, this);
        this._btn_close.addListener(BtnEventType.OnTouchTap, this.close, this)
        // this._scl_areaList.tap addItemTouchEvent(this.onAreaItemTap, this)
        this._scl_areaList.node.on(ListEvent.ListItemTouched, this.onAreaItemTap, this)
    }

    protected removeEvents() {
        AgentMgr.Ins.removeListener(AgentEventType.GetAllServerListSuccess, this._getServerListSuccessHandler, this);
        AgentMgr.Ins.removeListener(AgentEventType.GetServerListFaild, this._getServerFailHandler, this);
        this._btn_close.removeListener(BtnEventType.OnTouchTap, this.close, this)

        this._scl_areaList.node.off(ListEvent.ListItemTouched, this.onAreaItemTap, this)
    }



}