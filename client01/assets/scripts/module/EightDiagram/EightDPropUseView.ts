import { EightDiagramItemLO } from "../../config/EightDiagramItemLO";
import { BaseView } from "../../core/view/compoment/BaseView";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { BtnEventType } from "../../extension/components/GameBtn/BtnEventType";
import { GameLabel } from "../../extension/game/GameLabel";
import { GameSprite } from "../../extension/game/GameSprite";
import { CommonButtonComponent } from "../common/component/CommonButtonComponent";



export interface EightDPropUseViewData {
    //坐标和宽高，还有点击的回调函数
    HollowOutPos: { x: number, y: number, w: number, h: number, creepIndex: number, fun?(uuid: string, creepIndex: number, clickPos: cc.Vec2): Function }[]
    //道具
    code: number
    codeuuid: string
    //道具的类型
    target: number
    //道具直接函数
    codeUseFun(uuid: string): Function
}


/**道具栏目使用界面*/
@RefClass
export class EightDPropUseView extends BaseView {
    private _bg_shell: GameSprite;
    private _lbuse1: GameLabel;
    private _propName: GameLabel;
    private _ColorBtn: CommonButtonComponent;


    private _propDesc: GameLabel;

    private _viewData: EightDPropUseViewData = undefined;

    protected init(root: cc.Node): void {
        super.init(root)
        this._bg_shell = this.ResBase.getComponent("bg_shell", GameSprite);
        this._lbuse1 = this.ResBase.getComponent("lbuse1", GameLabel);
        this._propDesc = this.ResBase.getComponent("propDesc", GameLabel);
        this._propName = this.ResBase.getComponent("propName", GameLabel);
        this._ColorBtn = this.ResBase.getComponent("ColorBtn", CommonButtonComponent);

    }

    constructor() {
        super()
        this.skinName = 'EightDiagram/prefab/eightDPropUseView';
    }


    public updateView(args: EightDPropUseViewData): void {
        this._viewData = args;
        let code = args.code;
        let info = EightDiagramItemLO.get(code);

        this._propDesc.string = info.desc;
        this._propName.string = info.name;

        if (args.target == 0 || args.target == 7) {
            //点击怪兽，选中目标
            this._lbuse1.string = '选择使用对象';
            this._ColorBtn.node.active = false;
        }
        else {
            //直接使用，生效
            this._lbuse1.string = '对自己使用';
            this._ColorBtn.node.active = true;
        }
        this._updatePos()
    }


    private _updatePos() {
        //坐标x，坐标y，宽度，高度（四个为一个单位）;
        let maxLength = 10;
        let arr = [];
        for (let i = 0; i < maxLength; i++) {
            for (let i = 0; i < 4; i++) arr.push(0);
        };

        let temp = [];
        let index = 0;
        for (let i = 0; i < maxLength; i++) {
            let oneInfo = this._viewData.HollowOutPos[i];
            if (oneInfo) {
                let left = i * 4;
                let right = left + 3;
                temp = [];
                let changePos = this._changePosToPercentage(oneInfo.x, oneInfo.y);
                temp.push(changePos.x);
                temp.push(changePos.y);
                temp.push(oneInfo.w);
                temp.push(oneInfo.h);
                index = 0;
                for (let j = left; j <= right; j++) {
                    arr[j] = temp[index];
                    index++;
                }
            }
        }
        temp = [];
        index = 0;
        this._bg_shell.getMaterial(0).setProperty('center1', new Float32Array(arr));
    }

    private _changePosToPercentage(x: number, y: number) {
        //世界坐标；
        let pos = this._bg_shell.node.convertToNodeSpaceAR(cc.v2(x, y));
        let width = this._bg_shell.node.width;
        let height = this._bg_shell.node.height;
        let xP = 0;
        let yP = 0;
        xP = (pos.x + width / 2) / width;
        yP = (height / 2 - pos.y) / height;
        return { x: xP, y: yP };
    }

    private _TouchClick(event: cc.Event.EventTouch) {
        //如果点击范围内没有事件就直接关闭
        if (!this._ColorBtn.node.active) {
            //世界坐标
            let clickPos = event.getLocation();
            for (let i = 0; i < this._viewData.HollowOutPos.length; i++) {
                let one = this._viewData.HollowOutPos[i];
                if (one?.fun) {
                    //点击到了怪兽，触发
                    let minX = one.x - one.w / 2;
                    let maxX = one.x + one.w / 2;
                    let minY = one.y - one.h / 2;
                    let maxY = one.y + one.h / 2;
                    if (clickPos.x >= minX && clickPos.x <= maxX && clickPos.y >= minY && clickPos.y <= maxY) {
                        one.fun(this._viewData.codeuuid, one.creepIndex, clickPos);
                        this.close();
                        return;
                    }
                }
            }
        }
        this.close();
    }

    private _btnClick() {
        ///直接使用
        this._viewData.codeUseFun(this._viewData.codeuuid);
        this.close();
    }

    protected addEvents(): void {
        this._ColorBtn.addListener(BtnEventType.OnTouchEnd, this._btnClick, this);
        this._bg_shell.node.on(cc.Node.EventType.TOUCH_END, this._TouchClick, this);
    }

    protected removeEvents(): void {
        this._ColorBtn.removeListener(BtnEventType.OnTouchEnd, this._btnClick, this);
        this._bg_shell.node.off(cc.Node.EventType.TOUCH_END, this._TouchClick, this);
    }





}