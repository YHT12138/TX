import { PopMgr } from "../../../core/popMessage/PopMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BasePanel } from "../../../core/view/compoment/BasePanel"
import { RefClass } from "../../../extension/basecore/RefDecorator"
import { BtnEventType } from "../../../extension/components/GameBtn/BtnEventType";
import { CommonButtonComponent } from "../../common/component/CommonButtonComponent";
import { PlayerModule } from "../../player/PlayerModule";



@RefClass
export class WelfareMall extends BasePanel {

    private _ColorBtn: CommonButtonComponent;

    public constructor() {
        super()
        this.skinName = 'communityWelfare/prefabs/WelfareMall'
    }

    protected init(root: cc.Node): void {
        super.init(root)
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

    }

    public updateView(args: any): void {
        this._url = `https://wangzheshop.bhsg.lintey.com/index/xx?player_id=${PlayerModule.Ins.playerInfo.playerId}`;
    }

    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this.btnFun, this);
    }

    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this.btnFun, this);
    }

    private _url: string = '';

    private btnFun() {
        //QQ调用复制            
        if (this._url) {
            SDKMgr.Ins.sdk.copyToClipBoard(this._url, () => {
                PopMgr.Ins.show(i18n`复制成功`)
            })
        }
        else {
            PopMgr.Ins.show(i18n`支付链接生成失败`);
        }

    }







}