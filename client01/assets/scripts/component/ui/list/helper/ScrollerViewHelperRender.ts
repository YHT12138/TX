/*
 * @Descripttion: ScrollerView辅助组件 对超出区域的node会设置cc.RenderFlow.FLAG_DONOTHING以隐藏
 * @Usage: 可挂载在任意节点 接上scrollView content即可 可参考背包图鉴
 * @Notify: 此组件只监听一个方向上的滑动 两个方向都能滑动的scrollerView只会有纵轴生效
 * @version: 
 * @Author: yf
 * @Date: 2022-02-28 16:44:19
 * @LastEditors: yf
 * @LastEditTime: 2022-07-26 17:36:56
 */

import { BaseComponent } from "../../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator

@ccclass
export class ScrollerViewHelperRender extends BaseComponent {
    @property({ type: cc.ScrollView })
    scrollView: cc.ScrollView = undefined
    @property({ type: cc.Node })
    content: cc.Node = undefined
    @property()
    traverseAllChild = true

    private _dirty = false
    set dirty(v: boolean) {
        this._dirty = v
    }
    private _worldPosX = 0
    private _worldPosY = 0

    private _beginOffect = 0
    private _uuid2Rect = {}
    private _beginScroll = false
    private _safeArena = { min: 0, max: 0 }
    private _onScrollBegin() {
        if (this._beginScroll) return
        let sNode = this.scrollView.node
        let point = new cc.Vec2()
        let offect = this.scrollView.getScrollOffset()
        if (this.scrollView.horizontal) {
            //计算content坐标系下的安全区域
            point.x = -sNode.width * (1 - sNode.anchorX) * sNode.scaleX
            point.y = 0
            sNode.convertToWorldSpaceAR(point, point)
            this.content.convertToNodeSpaceAR(point, point)
            this._safeArena.min = point.x

            point.x = sNode.height * sNode.anchorX * sNode.scaleX
            point.y = 0
            sNode.convertToWorldSpaceAR(point, point)
            this.content.convertToNodeSpaceAR(point, point)
            this._safeArena.max = point.x
            //缓存子节点安全位置
            this.content.children.forEach(e => {
                this._uuid2Rect[e.uuid] = {
                    min: e.x - e.width * (1 - e.anchorX) * e.scaleX,
                    max: e.x + e.width * e.anchorX * e.scaleX
                }
            })
            //缓存开局偏移
            this._beginOffect = offect.x
        } else {
            //计算content坐标系下的安全区域
            point.x = 0
            point.y = -sNode.height * (1 - sNode.anchorY) * sNode.scaleY
            sNode.convertToWorldSpaceAR(point, point)
            this.content.convertToNodeSpaceAR(point, point)
            this._safeArena.min = point.y

            point.x = 0
            point.y = sNode.height * sNode.anchorY * sNode.scaleY
            sNode.convertToWorldSpaceAR(point, point)
            this.content.convertToNodeSpaceAR(point, point)
            this._safeArena.max = point.y
            //缓存子节点安全位置
            this.content.children.forEach(e => {
                this._uuid2Rect[e.uuid] = {
                    min: e.y - e.height * (1 - e.anchorY) * e.scaleY,
                    max: e.y + e.height * e.anchorY * e.scaleY
                }
            })
            //缓存开局偏移
            this._beginOffect = offect.y
        }
        this._beginScroll = true
    }

    private _onScrolling() {
        if (this._beginScroll) {
            let newOffect = this.scrollView.getScrollOffset()
            let d = 0
            if (this.scrollView.horizontal) {
                d = newOffect.x - this._beginOffect
            } else {
                d = newOffect.y - this._beginOffect
            }
            let safeMin = this._safeArena.min - d
            let safeMax = this._safeArena.max - d
            this.content.children.forEach(e => {
                if (e.activeInHierarchy) {
                    let rect = this._uuid2Rect[e.uuid]
                    if (rect) {
                        if (rect.min > safeMax || rect.max < safeMin) {
                            //@ts-ignore
                            if (!(e._renderFlag & cc.RenderFlow.FLAG_DONOTHING)) {
                                if (this.traverseAllChild) {
                                    this.traverseSetFlag(e, true)
                                } else {
                                    //@ts-ignore
                                    e._renderFlag |= cc.RenderFlow.FLAG_DONOTHING
                                }
                            }
                        } else {
                            //@ts-ignore
                            if ((e._renderFlag & cc.RenderFlow.FLAG_DONOTHING)) {
                                if (this.traverseAllChild) {
                                    this.traverseSetFlag(e, false)
                                } else {
                                    //@ts-ignore
                                    e._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
                                }
                            }
                        }
                    }
                }
            })
        }
    }

    private _onScrollEnd() {
        if (this._beginScroll) {
            this._beginScroll = false
        }
    }


    protected update(dt: number): void {
        if (this._dirty) {
            this.checkAll()
        }
    }

    public checkAll() {
        this._onScrollBegin()
        this._onScrolling()
        this._onScrollEnd()
        this._dirty = false
    }

    protected onEnable(): void {
        if (this.scrollView) {
            this.scrollView.node.on("scroll-began", this._onScrollBegin, this);
            //由世界坐标变化监听
            // this.scrollView.node.on("scrolling", this._onScrolling, this);
            this.scrollView.node.on("scroll-ended", this._onScrollEnd, this);
        }
        if (this.content) {
            this.content.on(cc.Node.EventType.CHILD_ADDED, this.onChildAdd, this)
            this.content.on(cc.Node.EventType.CHILD_REMOVED, this.onChildRemove, this)
            this.content.on(cc.Node.EventType.SIZE_CHANGED, this.onContentChange, this)
            this.content.on(cc.Node.EventType.SCALE_CHANGED, this.onContentChange, this)
            this.content.on(cc.Node.EventType.POSITION_CHANGED, this.onContentChange, this)
        }
        //世界坐标变化的传播是在render里做的 在after可以观测到变化
        cc.director.on(cc.Director.EVENT_AFTER_DRAW, this.afterDraw, this);
    }


    protected onDisable(): void {
        if (this.scrollView) {
            this.scrollView.node.off("scroll-began", this._onScrollBegin, this);
            // this.scrollView.node.off("scrolling", this._onScrolling, this);
            this.scrollView.node.off("scroll-ended", this._onScrollEnd, this);
        }
        if (this.content) {
            this.content.off(cc.Node.EventType.CHILD_ADDED, this.onChildAdd, this)
            this.content.off(cc.Node.EventType.CHILD_REMOVED, this.onChildRemove, this)
            this.content.off(cc.Node.EventType.SIZE_CHANGED, this.onContentChange, this)
            this.content.off(cc.Node.EventType.SCALE_CHANGED, this.onContentChange, this)
            this.content.off(cc.Node.EventType.POSITION_CHANGED, this.onContentChange, this)
        }
        cc.director.off(cc.Director.EVENT_AFTER_DRAW, this.afterDraw, this);

        this._dirty = false

        //还原flag
        this.traverseSetFlag(this.content, false)
    }


    private afterDraw() {
        //此处content判断不可删除
        if (this.content) {
            //@ts-ignore
            let m = this.content._worldMatrix.m
            //纵轴的多 y放前面
            let isNotEqual = this.isNotEqual(m[13], this._worldPosY) || this.isNotEqual(m[12], this._worldPosX)
            if (isNotEqual) {
                this._dirty = true
                this._worldPosX = m[12]
                this._worldPosY = m[13]
            }
        }
    }

    private onContentChange() {
        this._dirty = true
    }


    private onChildAdd(child: cc.Node) {
        child.on('active-in-hierarchy-changed', this.setDirtyTrue, this);
        this._dirty = true
    }
    private onChildRemove(child: cc.Node) {
        child.off('active-in-hierarchy-changed', this.setDirtyTrue, this);
        this._dirty = true
    }

    setDirtyTrue() {
        this._dirty = true
    }

    private isNotEqual(a: number, b: number) {
        return Math.abs(a - b) >= 0.5
    }


    traverseSetFlag(node: cc.Node, isSet: boolean) {
        let stack = [node]
        while (stack.length > 0) {
            let c = stack.pop()
            if (isSet) {
                //@ts-ignore
                c._renderFlag |= cc.RenderFlow.FLAG_DONOTHING
            } else {
                //@ts-ignore
                c._renderFlag &= ~cc.RenderFlow.FLAG_DONOTHING
            }
            c.children.forEach(e => {
                stack.push(e)
            })
        }
    }
} 