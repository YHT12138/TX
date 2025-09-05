import { BaseComponent } from "../../../extension/components/BaseComponent";
import { ScrollerListComponent } from "../../../component/ui/list/ScrollerListComponent";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { PlayerModule } from "../../player/PlayerModule";
import { PlayerModuleEventType } from "../../player/types/PlayerModuleEventType";
import { ActivityModule } from "../ActivityModule";
import { ActivityModuleEventType } from "../types/ActivityModuleEventType";


const { ccclass, property } = cc._decorator;

@ccclass
export class ActEntrance_RedPointComp extends BaseComponent {


    @property(cc.Node)
    redPoint: cc.Node = undefined;


    @property(cc.ScrollView)
    scrollerView: cc.ScrollView = undefined;


    @property(ScrollerListComponent)
    ScrollerListComponent: ScrollerListComponent<any> = undefined;


    
    private _showLastNum: number = undefined
    get showLastNum() {
        return this._showLastNum
    }
    /***初始化后，能看见的item数量 */
    set showLastNum(num: number) {
        if (num > 0) {
            this._showLastNum = num
            this.updateRedpoint()
        }
    }


    updateRedpoint() {
        this.redPoint.opacity = 0
        let dataList = this.ScrollerListComponent.dataProvider
        if (this._showLastNum && this._showLastNum > 0 && dataList.length > this._showLastNum) {
            let a = this.ScrollerListComponent.endShowIndex
            let last = a > 0 ? a : this._showLastNum

            //let last = this.ScrollerListComponent._endShowIndex > 0 ? this.ScrollerListComponent._endShowIndex - 1 : this._showLastNum
            for (let i = last; i < dataList.length; i++) {
                let info = dataList[i];
                let notice = info?.notice
                if (notice && NoticeMgr.Ins.isNoticeShow(notice)) {
                    this.redPoint.opacity = 255
                    break
                }
            }
        }
    }



    protected onEnable(): void {
        this.scrollerView.node.on('scrolling', this.updateRedpoint, this)
        ActivityModule.Ins.addListener(ActivityModuleEventType.DATA_UPDATE, this.updateRedpoint, this)

        PlayerModule.Ins.addListener(PlayerModuleEventType.VipExpUpdate, this.updateRedpoint, this)

    }

    protected onDisable(): void {
        this.scrollerView.node.off('scrolling', this.updateRedpoint, this)
        ActivityModule.Ins.removeListener(ActivityModuleEventType.DATA_UPDATE, this.updateRedpoint, this)
        PlayerModule.Ins.removeListener(PlayerModuleEventType.VipExpUpdate, this.updateRedpoint, this)

        this.redPoint.opacity = 0
        this._showLastNum = undefined
    }




}