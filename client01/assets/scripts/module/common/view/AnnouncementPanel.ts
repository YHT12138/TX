import { HostType } from "../../../AgentConfig";
import { ListView } from "../../../component/ui/list/ListView";
import { GameHttp } from "../../../core/http/GameHttp";
import { BasePanel } from "../../../core/view/compoment/BasePanel";
import { Dictionary } from "../../../extension/basecore/Dictionary";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameLabel } from "../../../extension/game/GameLabel";
import { CommonModule } from "../CommonModule";
import { AnnouncementPanelItem, AnnouncementPanelItemData } from "../component/AnnouncementPanelItem";

export enum AnnouncementPanelType {
    Channel, //运营公告，与版本无关
    Game, //游戏公告，与版本有关
    PreReg, // 预注册公告
}


/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-08-02 10:57:41
 * @LastEditors: yf
 * @LastEditTime: 2022-08-05 20:41:58
 */
@RefClass
export class AnnouncementPanel extends BasePanel {
    private _lb_allTitle: cc.Label;
    private _lb_gb: GameLabel;
    private _list_content: ListView;

    private _type: AnnouncementPanelType
    public constructor() {
        super()
        this.skinName = `resources/prefabs/common/announcementPanel`
        this.ignoreWidgetTopAdjust = true;
        this.isClickMaskerToClose = false;
    }

    public init(root: cc.Node) {
        super.init(root)
        this._lb_allTitle = this.ResBase.getComponent("lb_allTitle", cc.Label);
        this._lb_gb = this.ResBase.getComponent("lb_gb", GameLabel);
        this._list_content = this.ResBase.getComponent("list_content", ListView);

        this._list_content.setItemComponent(AnnouncementPanelItem)
    }

    public initRunData(params) {
        this._type = params.type
        switch (params.type) {
            case AnnouncementPanelType.Channel: {
                this._updateByData(CommonModule.Ins.channelAnnouncement)
                this.isClickMaskerToClose = true;
                this._lb_allTitle.string = i18n(`运营公告`)
                break
            }
            case AnnouncementPanelType.Game: {
                this._updateByData(CommonModule.Ins.gameAnnouncement)
                this.isClickMaskerToClose = true;
                this._lb_allTitle.string = i18n(`游戏公告`)
                break
            }
            case AnnouncementPanelType.PreReg: {
                this._updatePreReg()
                this.isClickMaskerToClose = false;
                this._lb_allTitle.string = i18n(`游戏公告`)
                break
            }
        }
        this._lb_gb.node.active = !(this._type == AnnouncementPanelType.PreReg)
    }

    private _updateByData(data: {
        titles: string[],
        imgs: string[],
        contents: string[],
    }) {
        let len = data.titles.length
        let arr: AnnouncementPanelItemData[] = []
        for (let i = 0; i < len; i++) {
            let title = i18n(data.titles[i]) || ""
            let img = data.imgs[i] || ""
            let content = i18n(data.contents[i]) || ""

            arr.push({
                index: i,
                descStr: content,
                bgSrc: img,
                titleStr: title
            })
        }

        this._list_content.dataProvider = arr
    }

    private _updatePreReg() {
        let argsDic = new Dictionary<string, string>();
        argsDic.add("action", "get_pre_reg_notice");
        GameHttp.get(HostType.Center, argsDic, (error: any, jsStr: string) => {
            let arr: AnnouncementPanelItemData[] = []
            arr.push({
                index: 0,
                descStr: i18n(jsStr),
                bgSrc: "",
                titleStr: i18n(`公告`)
            })
            this._list_content.dataProvider = arr
        });
    }

    addEvents() {
    }

    removeEvents() {
    }

}