import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { ITabBarItemData, TabBarComponent } from "../../../../component/ui/tabbar/TabBarComponent";
import { TabBarItemComponent } from "../../../../component/ui/tabbar/TabBarItemComponent";
import { ResPathUtils } from "../../../../core/utils/ResPathUtils";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { BaseView } from "../../../../core/view/compoment/BaseView";
import { ViewStackComponent } from "../../../../core/view/compoment/ViewStackComponent";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../../../extension/game/GameLabel";
import { CommonButtonComponent } from "../../../common/component/CommonButtonComponent";
import { NoticeType } from "../../../notice/NoticeType";
import { ActivityConfig } from "../../ActivityConfig";


export interface CommonTabbarEntranceData {
    codeArr: number[]
}


/**
 * 弹窗类活动入口
 */
@RefClass
export class CommonTabbarEntrance extends BasePanel {
    private _tabbar: TabBarComponent;

    private _gp_content: ViewStackComponent;
    private curActCode: number = undefined
    private _btn_close: CommonButtonComponent;
    private _tittleLb: GameLabel;

    public constructor() {
        super()
        this.skinName = 'activity/prefabs/views/dragonBoatFestival/commonTabbarEntrance'
    }

    init(root: cc.Node) {
        super.init(root)

        this._gp_content = this.ResBase.getComponent("gp_content", ViewStackComponent);
        this._btn_close = this.ResBase.getComponent("btn_close", CommonButtonComponent);
        this._tabbar = this.ResBase.getComponent("tabbar", TabBarComponent);
        this._tittleLb = this.ResBase.getComponent("tittleLb", GameLabel);

    }

    public updateView(args: CommonTabbarEntranceData): void {
        if (!args || !args.codeArr) {
            return
        }
        let datalist: ITabBarItemData[] = []
        this.curActCode = undefined
        if (args.codeArr.length > 0) {
            this.curActCode = args.codeArr[0]
            args.codeArr.forEach((value) => {
                let e = ActivityConfig.Ins.getActivityImg(value);
                let icon = ResPathUtils.getCommonTexturePath('tab/dw_btn_anniu');

                let data: ITabBarItemData = {
                    icon: icon,
                    text: JSON.parse(e.des_title)[0],
                    index: e.id,
                    isSelected: e.id == this.curActCode,
                    // backgroundSelected: 'activity/ui/entrance/huodong_img_yqdi2',
                    notice: NoticeType.ALL_ACTIVITY[e.id],
                    onClick: this.onItemTap.bind(this)
                }
                datalist.push(data)
            })
        }
        this._tabbar.currentIndex = TabBarComponent.NONE
        this._tabbar.setData(datalist)
        this._openViewByCode()


    }



    protected addEvents(): void {
        this._btn_close.addListener(BtnEventType.OnTouchEnd, this.close, this)

    }

    protected removeEvents(): void {
        this._btn_close.removeListener(BtnEventType.OnTouchEnd, this.close, this)

    }

    private onItemTap(code: number) {
        if (this.curActCode == code) return

        this.curActCode = code
        this._openViewByCode()
    }


    private _openViewByCode() {
        if (this.curActCode) {
            let config = ActivityConfig.Ins.getConfig(this.curActCode)
            this._gp_content.open(config.view, { activityCode: this.curActCode })
            console.log("打开活动界面", this.curActCode)

            let data = this._tabbar.data;
            for (let i = 0; i < data.length; i++) {
                let one = data[i];
                if (one.index == this.curActCode) {
                    this._tittleLb.string = one.text
                    return
                }
            }

        }
    }

    destroy() {
        this._gp_content.dispose();
        super.destroy()
    }

}

