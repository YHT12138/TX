
import { HostType } from "../../AgentConfig";
import { ListView } from "../../component/ui/list/ListView";
import { AgentMgr } from "../../core/agent/AgentMgr";
import { PerformType } from "../../core/constant/ClientEnum";
import { GameHttp } from "../../core/http/GameHttp";
import { UserCacheMgr } from "../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BasePanel } from "../../core/view/compoment/BasePanel";
import { IChosenItemDataInfo } from "../../core/view/interfaces/IChosenItemDataInfo";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { Json } from "../../extension/basecore/Json";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameButton } from "../../extension/game/GameButton";
import { resource } from "../../extension/resources/ResourceManager";
import { UserCacheVo } from "../../extension/stream/vos/UserCacheVo";
import { SelectFilterItemDataComponent } from "../bag/view/SelectFilterItemDataComponent";
import { LoginMgr } from "./LoginMgr";
import { NoticeBoardPanelItem } from "./NoticeBoardPanelItem";
import { LoginMgrEventType } from "./types/LoginMgrEventType";


export enum NoticeContentType {
    Notice,
    UserProto,
    PrivacyProto,
    UserAndPrivacy,
    Age16,
}
@RefClass
export class NoticeBoardPanel extends BasePanel {
    private _lb_title: cc.Label;
    private _ScrollListView: cc.ScrollView;
    private _list: ListView;
    private _btn_sure: GameButton;
    private _btn_reject: GameButton;

    private _loaderId = 0
    private _type: NoticeContentType
    private _autoShowPrivacy: boolean
    private _jsonData: any
    public constructor() {
        super()
        this.skinName = `login/prefabs/view/login/notice_board`;
    }

    public init(root: cc.Node) {
        super.init(root);

        this._lb_title = this.ResBase.getComponent("lb_title", cc.Label);
        this._ScrollListView = this.ResBase.getComponent("ScrollListView", cc.ScrollView);
        this._list = this.ResBase.getComponent("list", ListView);
        this._btn_sure = this.ResBase.getComponent("btn_sure", GameButton);
        this._btn_reject = this.ResBase.getComponent("btn_reject", GameButton);


        this._list.setItemComponent(NoticeBoardPanelItem)
    }


    public initRunData(params: {
        type: NoticeContentType,
        autoShowPrivacy: boolean,
        hideBtn: boolean,
    }) {
        this._type = params.type
        this._autoShowPrivacy = params.autoShowPrivacy
        let hideBtn = params.hideBtn
        switch (params.type) {
            case NoticeContentType.Notice:
                let argsDic = new Dictionary<string, string>();
                argsDic.add("action", "game_notice");
                argsDic.add("game_notice", "0");
                argsDic.add("language", "cn");
                GameHttp.get(HostType.Center, argsDic, this.phpCallback.bind(this));

                this.isClickMaskerToClose = true
                this._ScrollListView.node.height = 550
                this._lb_title.string = i18n`公告`
                this._btn_reject.node.active = false
                this._btn_sure.node.active = false
                break
            case NoticeContentType.UserProto: {
                let channel = SDKMgr.Ins.getPerformConfig(PerformType.UserAndPrivacy, "default")
                this._loaderId = resource.ResourceManager.sInstance.load(`userProto/${channel}.json`, cc.JsonAsset, this.onJsonLoadDone.bind(this))

                this.isClickMaskerToClose = !!hideBtn
                this._ScrollListView.node.height = 450
                this._lb_title.string = i18n`用户协议`
                this._btn_reject.node.active = !hideBtn
                this._btn_sure.node.active = !hideBtn
                break
            }
            case NoticeContentType.UserAndPrivacy: {
                let channel = SDKMgr.Ins.getPerformConfig(PerformType.UserAndPrivacy, "default")
                this._loaderId = resource.ResourceManager.sInstance.load(`userProto/${channel}.json`, cc.JsonAsset, this.onJsonLoadDone.bind(this))

                this.isClickMaskerToClose = false
                this._ScrollListView.node.height = 450
                this._lb_title.string = i18n`用户协议与隐私政策`
                this._btn_reject.node.active = true
                this._btn_sure.node.active = true
                break
            }
            case NoticeContentType.PrivacyProto: {
                let channel = SDKMgr.Ins.getPerformConfig(PerformType.UserAndPrivacy, "default")
                this._loaderId = resource.ResourceManager.sInstance.load(`userProto/${channel}.json`, cc.JsonAsset, this.onJsonLoadDone.bind(this))

                this.isClickMaskerToClose = !!hideBtn
                this._ScrollListView.node.height = 450
                this._lb_title.string = i18n`隐私政策`
                this._btn_reject.node.active = !hideBtn
                this._btn_sure.node.active = !hideBtn
                break
            }
            case NoticeContentType.Age16: {
                this._loaderId = resource.ResourceManager.sInstance.load(`userProto/age16.json`, cc.JsonAsset, this.onJsonLoadDone.bind(this))

                this.isClickMaskerToClose = true
                this._ScrollListView.node.height = 550
                this._lb_title.string = i18n`适龄提示`
                this._btn_reject.node.active = false
                this._btn_sure.node.active = false
                break
            }
        }
    }

    protected addEvents() {
        this._btn_reject.addListener(BtnEventType.OnTouchTap, this._onBtnRejectTap, this)
        this._btn_sure.addListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
    }

    protected removeEvents() {
        this._btn_reject.removeListener(BtnEventType.OnTouchTap, this._onBtnRejectTap, this)
        this._btn_sure.removeListener(BtnEventType.OnTouchTap, this._onBtnSureTap, this)
        if (this._loaderId) {
            resource.ResourceManager.sInstance.stopLoad(this._loaderId)
            this._loaderId = 0
        }
    }

    private phpCallback(error: any, jsStr: string) {
        let data = JSON.parse(jsStr)
        if (!error && data['status'] == true) {
            let content = data['notice'];
            this.update(content)
        } else {
            this.update(i18n("暂无公告"));
        }
    }


    onJsonLoadDone(error: any, data: cc.JsonAsset) {
        this._loaderId = 0
        if (error) {
            this.update(i18n("获取协议失败"))
            return
        }
        this._jsonData = data.json
        this.updateByJsonData()
    }

    updateByJsonData() {
        let json = this._jsonData
        let content = ""
        if (this._type == NoticeContentType.UserProto) {
            content = json && json.user || i18n("获取用户协议失败")
        } else if (this._type == NoticeContentType.PrivacyProto) {
            content = json && json.privacy || i18n("获取隐私协议失败")
        } else if (this._type == NoticeContentType.Age16) {
            content = json && json.age16 || i18n("获取协议失败")
        } else if (this._type == NoticeContentType.UserAndPrivacy) {
            content = (json && json.user || i18n("获取用户协议失败")) + "\n" + (json && json.privacy || i18n("获取协议失败"))
        }
        this.update(content)
    }

    public update(content: string = "") {
        this._list.scrollView.stopAutoScroll()
        this._list.scrollView.scrollToTop()
        let list = content.split("\n")
        let arr: IChosenItemDataInfo[] = []
        let count = 0
        let t = 10
        list.forEach(e => {
            if (count == 0) {
                arr.push({
                    vo: undefined,
                    text: e,
                })
            } else if (count < t) {
                arr[arr.length - 1].text += "\n" + e
            }
            count++
            if (count == t)
                count = 0
        })
        this._list.dataProvider = arr
    }

    private _onBtnSureTap() {
        let cacheKey = "UserProtocol" + AgentMgr.Ins.account
        if (this._type == NoticeContentType.PrivacyProto || this._type == NoticeContentType.UserProto) {
            let cur = 0
            let cache = (UserCacheMgr.Ins.getGlobalData(cacheKey) as UserCacheVo) || new UserCacheVo()
            if (cache && cache.data) {
                cur = parseInt(cache.data)
            }
            cur |= 1 << this._type
            cache.data = Json.stringify(cur)
            cache.type = "number"
            UserCacheMgr.Ins.saveGlobalData(cacheKey, cache)
        } else if (this._type == NoticeContentType.UserAndPrivacy) {
            let cur = 0
            let cache = (UserCacheMgr.Ins.getGlobalData(cacheKey) as UserCacheVo) || new UserCacheVo()
            if (cache && cache.data) {
                cur = parseInt(cache.data)
            }
            cur |= 1 << NoticeContentType.UserProto
            cur |= 1 << NoticeContentType.PrivacyProto
            cache.data = Json.stringify(cur)
            cache.type = "number"
            UserCacheMgr.Ins.saveGlobalData(cacheKey, cache)
        }
        if (this._type == NoticeContentType.UserProto && this._autoShowPrivacy) {
            this._type = NoticeContentType.PrivacyProto
            this._lb_title.string = i18n`隐私政策`
            this.updateByJsonData()
        } else {
            this.close()
            LoginMgr.Ins.dispatchEvent(LoginMgrEventType.AgreeProtocol);
        }
    }

    private _onBtnRejectTap() {
        SDKMgr.Ins.sdk.exitGame()
    }
}