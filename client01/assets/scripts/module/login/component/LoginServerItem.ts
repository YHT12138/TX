import { BaseComponent } from '../../../extension/components/BaseComponent';
import { ListEvent } from '../../../component/ui/list/event/ListEvent';
import { IListItem } from '../../../component/ui/list/ListView';
import { ConstLO } from '../../../config/ConstLO';
import { AgentMgr } from '../../../core/agent/AgentMgr';
import { GameMgr } from '../../../core/manager/GameMgr';
import { UIMgr } from '../../../core/manager/UIMgr';
import { NumberUtils } from '../../../core/map/egretGeom/NumberUtils';
import { PopMgr } from '../../../core/popMessage/PopMgr';
import { MathUtils } from '../../../core/utils/MathUtils';
import { NumberFormatUtils } from '../../../core/utils/NumberFormatUtils';
import { ResPathUtils } from '../../../core/utils/ResPathUtils';
import { GameSprite } from '../../../extension/game/GameSprite';
import { PlayerHeadDataComponent } from '../../player/PlayerHeadDataComponent';
import { LoginServersPanel } from '../LoginServersPanel';
import { LoginView } from '../LoginView';

const { ccclass, property } = cc._decorator;

@ccclass
export class LoginServerItem extends BaseComponent implements IListItem {


    //'健康状况1-火爆,2-畅通,3-新服,4-维护'
    // static SERVER_STATUS = {
    //     '1': "ui/player/chuanghao_img_hongdian",
    //     '2': "ui/player/chuanghao_img_lvdian",
    //     '3': "ui/player/chuanghao_img_lvdian",
    //     '4': "ui/player/chuanghao_img_huidian",
    // }
    static SERVER_FLAG = {
        '1': "player/ui/xf_icon_baoman",
        '2': "player/ui/xf_icon_liuchang",
        '3': "player/ui/xf_icon_liuchang",
        '4': "player/ui/xf_icon_weihu",
        '6': "player/ui/xf_icon_baoman",
    }
    static SERVER_FLAG_NAME = {
        '1': "爆满",
        '2': "流畅",
        '3': "新服",
        '4': "维护",
        '6': "爆满",
    }
    static SERVER_FLAG_COLOR = {
        '1': "#ec7251",
        '2': "#44ec71",
        '3': "#44ec71",
        '4': "#7f7f7f",
        '6': "#ec7251",
    }

    @property(GameSprite)
    img_bg: GameSprite = undefined;

    @property(GameSprite)
    img_status: GameSprite = undefined;

    @property(GameSprite)
    img_flag: GameSprite = undefined;

    @property(cc.Label)
    lb_serverName: cc.Label = undefined;

    @property(cc.Label)
    lb_roleName: cc.Label = undefined;

    @property(cc.Node)
    serverInfoNode: cc.Node = undefined;

    @property(cc.Node)
    playerHeadNode: cc.Node = undefined;

    @property(cc.Label)
    playerFightCap: cc.Label = undefined;

    @property(GameSprite)
    playerAvatar: GameSprite = undefined;

    @property(cc.Label)
    lb_status: cc.Label = undefined;

    private _data?: any;

    public index: number = 0;

    private _isStart: boolean = false;

    get isSelect(): boolean {
        return this._data.isSelect;
    }

    set isSelect(value: boolean) {
        this._data.isSelect = value
        this._update();
    }

    onLoad() {
        this._isStart = false;
    }

    onEnable() {
        this.serverInfoNode.on(cc.Node.EventType.TOUCH_END, this.onClickServer, this)
        this.playerHeadNode.on(cc.Node.EventType.TOUCH_END, this.onClickPlayer, this)
    }

    onDisable() {
        this.serverInfoNode.off(cc.Node.EventType.TOUCH_END, this.onClickServer, this)
        this.playerHeadNode.off(cc.Node.EventType.TOUCH_END, this.onClickPlayer, this)
    }

    start() {
        // [3]
        this._isStart = true;
        // this.playerHeadNode.active = true;
        this._update();
    }

    public set data(data: any) {
        this._data = data;
        this._update();
    }

    public get data() {
        return this._data;
    }


    public onClickServer() {
        let info = this.data.info;
        if (info && info.playerList) {
            //需求变更 不需要点2次了 直接选
            this.onClickPlayer()
            // if (!this.playerHeadNode.active)
            //     this.playerHeadNode.active = true;

            // if (!this._data.isSelect)
            //     this.node.emit(ListEvent.ListItemTouched, this.index, !this._data.isSelect)
        } else {
            this.switchServer();
        }
    }

    public onClickPlayer() {
        this.switchServer();
    }

    private switchServer() {
        let info = this.data.info

        if (info.s_healthStatus == 4) {
            PopMgr.Ins.show(i18n("维护中"))
            return
        }

        if (info.s_healthStatus == 1) {
            if(!info.playerList || info.playerList.length <= 0){
                PopMgr.Ins.show(i18n("该服已满！"))
                return
            }
        }

        // let curServer = AgentMgr.Ins.selectServer;

        // if (curServer && info.s_id == curServer.s_id) {
        //     PopMgr.Ins.show("就在本服无需切换")
        //     return
        // }

        AgentMgr.Ins.selectServer = this.data.info;
        AgentMgr.Ins.swicthServer();
        UIMgr.Ins.close(LoginServersPanel);
        if (!UIMgr.Ins.isOpen(LoginView)) {
            GameMgr.Ins.restart()
        }
    }

    private _update() {
        if (this._data && this._isStart) {

            let info = this.data.info;
            let playerName = info.sChineseName_Alias;
            if (playerName) {
                this.lb_serverName.string = i18n(playerName) + '(' + i18n`${info.area}服` + ')';
            } else {
                this.lb_serverName.string = i18n`${this.data.showServer ? info.list_name : ""}${info.area}服`;
            }
            // this.lb_serverName.string = i18n`${this.data.showServer ? info.list_name : ""}${(info.area - 1) + 1}服`
            // let curServer = AgentMgr.Ins.selectServer;
            // if (curServer && info.s_id == curServer.s_id) {
            this.playerHeadNode.active = true;
            if (this._data.isSelect) {
                this.img_bg.source = "player/ui/xf_img_xfk1"
                // this.lb_serverName.node.color = new cc.Color().fromHEX("#764e27");
                // this.lb_roleName.node.color = new cc.Color().fromHEX("#764e27");

            } else {
                // this.lb_serverName.node.color = new cc.Color().fromHEX("#a19591");
                // this.lb_roleName.node.color = new cc.Color().fromHEX("#a19591");
                this.img_bg.source = "player/ui/xf_img_xfk2"
            }

            if (info.s_healthStatus == 3) {
                this.img_flag.node.active = true;
            } else {
                this.img_flag.node.active = false;
            }
            let path = LoginServerItem.SERVER_FLAG[info.s_healthStatus];
            this.img_status.source = path
            this.lb_status.string = i18n(LoginServerItem.SERVER_FLAG_NAME[info.s_healthStatus])
            this.lb_status.node.color = new cc.Color().fromHEX(LoginServerItem.SERVER_FLAG_COLOR[info.s_healthStatus]);

            if (info.playerList) {
                let defaultAvatar = JSON.parse(ConstLO.get("DefaultAvatar")?.constValue)[0]
                defaultAvatar = ResPathUtils.getShuzhiPath(defaultAvatar)
                this.playerFightCap.string = i18n`战力:${NumberFormatUtils.formatNumStyle1(info.playerList.power || 0)}`;
                let path = (info.playerList.head && info.playerList.head != "") ? info.playerList.head : defaultAvatar;
                if (path.indexOf("https://") >= 0) {
                    this.playerAvatar.source = path
                } else {
                    this.playerAvatar.source = ResPathUtils.getShuzhiPath(path)
                }
                this.lb_roleName.string = info.playerList.name
                this.playerHeadNode.active = true
            }
            else {
                this.playerHeadNode.active = false
            }
        }
    }
}
