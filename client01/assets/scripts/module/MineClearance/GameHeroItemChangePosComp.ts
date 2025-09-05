/**地图界面英雄交换位置comp */
import { UIMgr } from "../../core/manager/UIMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { List } from "../../extension/basecore/List";
import { UILayerType } from "../../extension/view/types/UILayerType";
import { AbyssMazeHeroProxy } from "../../proxy/proxy/AbyssMazeHeroProxy";
import { CommonHeroInfoDetailView, ICommonHeroInfoDetailViewData } from "../common/view/CommonHeroInfoDetailView";
import { GameHeroItemComp } from "./GameHeroItemComp";
import { RiseView } from "./rise/riseView";


const { ccclass, property } = cc._decorator;


@ccclass
export class GameHeroItemChangePosComp extends cc.Component {

    @property(cc.Node)
    public posNodes: cc.Node[] = [];

    @property(cc.Node)
    public moveModelNode: cc.Node = undefined;

    @property(cc.Node)
    public useClickNode: cc.Node = undefined;

    private _moveModelComp: GameHeroItemComp = undefined

    //鼠标点击的初始位置和item位置的偏差
    private _spanX: number = undefined
    private _spanY: number = undefined
    private _beMove: boolean = false

    private _touchStartItemIndex: number = 0;
    //被点击item位置(用来复原)
    private _touchStartItemPosition: cc.Vec2 = undefined
    private _touchLocation: cc.Vec2 = undefined

    public onEnable(): void {
        this.useClickNode.on(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.useClickNode.on(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
        this.moveModelNode.active = false

    }

    public onDisable(): void {
        this.useClickNode.off(cc.Node.EventType.TOUCH_START, this._onTouchStart, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_MOVE, this._onTouchMove, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_END, this._onTouchEnd, this);
        this.useClickNode.off(cc.Node.EventType.TOUCH_CANCEL, this._onTouchCancel, this);
        this.moveModelNode.active = false

    }

    private _isPosOnNode(clickPos: cc.Vec2, node: cc.Node): boolean {
        // 创建rect这里前两个参数是左下角坐标
        let rect = cc.rect(node.x - node.width / 2, node.y - node.height / 2, node.width, node.height);
        return rect.contains(clickPos);
    }

    private _getMatchPos(event: cc.Event.EventTouch): number {
        // let match: number = -1;
        let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
        for (let i = this.posNodes.length - 1; i >= 0; i--) {
            let node = this.posNodes[i];
            if (this._isPosOnNode(localLocation, node)) {
                return i;
            }
        }
        return -1;
    }
    getReallyPos(pos: cc.Vec2): cc.Vec2 {
        pos.x -= this._spanX;
        pos.y -= this._spanY
        return pos
    }

    private _onTouchStart(event: cc.Event.EventTouch) {
        let matchPos = this._getMatchPos(event);
        this._beMove = false
        if (matchPos >= 0) {
            //说明点击到了item范围
            let node_choose = this.posNodes[matchPos];
            this._touchStartItemIndex = matchPos;
            this._touchStartItemPosition = node_choose.getPosition();
            let nodeComp = node_choose.getComponent(GameHeroItemComp)
            if (nodeComp.data) {
                //说明点击item不为空
                this._touchLocation = event.getLocation()
                let localLocation = this.node.convertToNodeSpaceAR(this._touchLocation);
                this.moveModelNode.active = true;
                nodeComp.hideModel();
                if (!this._moveModelComp) {
                    this._moveModelComp = this.moveModelNode.getComponent(GameHeroItemComp);
                }
                this._moveModelComp.data = nodeComp.data;
                this._spanX = localLocation.x - this._touchStartItemPosition.x;
                this._spanY = localLocation.y - this._touchStartItemPosition.y;
                this.moveModelNode.setPosition(this.getReallyPos(localLocation));

                this._beMove = true;
            }
            else {
                this._beMove = false;
            }
        }
    }

    private _onTouchMove(event: cc.Event.EventTouch) {
        if (!this._beMove) {
            return
        }
        let localLocation = this.node.convertToNodeSpaceAR(event.getLocation());
        this.moveModelNode.setPosition(this.getReallyPos(localLocation));
    }

    private _onTouchEnd(event: cc.Event.EventTouch) {
        if (!this._beMove) {
            let clickPos = this.node.convertToNodeSpaceAR(event.getLocation());
            let node = this.posNodes[this._touchStartItemIndex];
            if (this._isPosOnNode(clickPos, node)) {
                this.openSkillSelectView()
            }
        }
        else {
            //判断移动距离
            let endPos = event.getLocation();
            let dex = endPos.x - this._touchLocation.x;
            let dey = endPos.y - this._touchLocation.y;
            if (Math.abs(dex) >= 8 || Math.abs(dey) >= 8) {
                this.canItemChangePos()
            }
            else {
                this.backPos()
                this.openSkillSelectView()
            }
        }
    }

    private _onTouchCancel(event: cc.Event.EventTouch) {
        this.backPos()
    }

    canItemChangePos() {
        let curIndex = this._touchStartItemIndex;
        let changIndex = curIndex;
        this.posNodes.forEach((value, index) => {
            if (index === curIndex) {
                return
            }
            let node = value;
            let rect1 = node.getBoundingBox();
            let rect2 = this.moveModelNode.getBoundingBox();
            if (rect1.intersects(rect2)) {
                let intersection = new cc.Rect();
                rect1.intersection(intersection, rect2);
                let size1 = intersection.size.height * intersection.size.width;
                let size2 = rect2.size.height * rect2.size.width
                if (size1 >= size2 / 2) {
                    changIndex = index
                }
            }
        })

        //交换位置
        if (curIndex === changIndex) {
            //回弹
            this.backPos()
        }
        else {

            this.changePosData(curIndex, changIndex)
        }
    }


    changePosData(index1: number, index2: number) {
        let comp1 = this.posNodes[index1].getComponent(GameHeroItemComp)
        let comp2 = this.posNodes[index2].getComponent(GameHeroItemComp)
        let data1 = comp1.data;
        let data2 = comp2.data;
        //数据已经交换了，输入当前的就行
        comp1.data = data2;
        comp2.data = data1;

        //
        this.moveModelNode.active = false;
        comp1.showModule()
        comp2.showModule()

        let dic = new Dictionary<number, string>()
        this.posNodes.forEach((value, index) => {
            let comp = value.getComponent(GameHeroItemComp);
            let pos = index + 1
            let uuid = '';
            if (comp.data && comp.data.hero) {
                uuid = comp.data.hero.hero.uuid
            }
            dic.setValue(pos, uuid)
        })


        AbyssMazeHeroProxy.Ins.ChangeFormationRequest({ formation: dic }, [true])
    }

    openSkillSelectView() {
        let comp = this.posNodes[this._touchStartItemIndex].getComponent(GameHeroItemComp)
        if (!comp.data || !comp.data.hero) {
            return
        }

        if (!comp.data.hero.isAlive) {
            UIMgr.Ins.open(RiseView, UILayerType.View)
        }
        else if (comp.data) {

            let heroinfo = comp.data.hero
            let list = new List<any>()
            let viewData: ICommonHeroInfoDetailViewData = {
                hero: heroinfo.hero,
                equipList: heroinfo.equipList,
                runeList: heroinfo.runeList ?? list,
                heroArtifactList: heroinfo.heroArtifactList,
                magicalList: heroinfo.magicalList ?? list,
                fishList: heroinfo.fishList ?? list,
                fishTankLevel: heroinfo.hero?.fishTankLevel ?? 1,
                horseInfo: heroinfo?.vehicleInfo
            };

            UIMgr.Ins.open(CommonHeroInfoDetailView, UILayerType.View, viewData);
        }
    }
    backPos() {
        this.moveModelNode.setPosition(this._touchStartItemPosition)
        this.moveModelNode.active = false
        this.posNodes[this._touchStartItemIndex].getComponent(GameHeroItemComp).showModule()
    }


}