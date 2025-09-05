/**
 * @description:
 * @author: Zeros
 */
import { UnlockMgr } from "../../core/utils/UnlockMgr";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { GameSprite } from "../../extension/game/GameSprite";
import { LogMgr } from "../../extension/log/LogMgr";
import { PoolMgr } from "../../extension/pool/PoolMgr";
import { MODULE_Common_Enum } from "../../proxy/proto/CommonProto";
import { NoticeImg } from "./NoticeImg";
import { NoticeImgTypes } from "./NoticeImgTypes";
import { NoticeOrder } from "./NoticeOrder";
import { NoticeType } from "./NoticeType";
import { NoticeVo } from "./NoticeVo";

/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2021-10-26 11:53:21
 * @LastEditors: yf
 * @LastEditTime: 2022-07-07 11:24:46
 */
export interface NoticeParams {
    x?: number,
    y?: number,
    scale?: number,
    showNum?: boolean,
    onlyCountOne?: boolean,
}

export class NoticeMgr {

    private static _ins: NoticeMgr;
    public static get Ins(): NoticeMgr {
        if (this._ins == null) {
            this._ins = new NoticeMgr();
        }
        return this._ins;
    }

    //存放所有noticeMap实例
    private _noticeMap: Dictionary<number, NoticeVo> = new Dictionary<number, NoticeVo>();

    public addNoticeListenerFromCustom(noticeType: number, img: GameSprite, label?: cc.Label, params?: NoticeParams) {
        if (noticeType == null || img == null) {
            LogMgr.logError("添加红点失败", noticeType, img);
            return;
        }

        let data = this.getNoticeData(noticeType, img.node.uuid, params?.showNum, params?.onlyCountOne)
        if (data.img) {
            if (data.uuid != img.node.uuid) {
                LogMgr.logError("绑定红点失败，该红点已绑定其他节点 ", noticeType)
            }
            return;
        }

        let notice = PoolMgr.Ins.impl(NoticeImg);
        notice.initFromCustom(img, label);
        data.img = notice;
        this.updateNotiecComponent(noticeType)
    }

    public addNoticeListener(noticeType: number, parent: cc.Node, params?: NoticeParams) {
        if (!noticeType || !parent) {
            LogMgr.logError("添加红点失败", noticeType, parent);
            return
        }
        let data = this.getNoticeData(noticeType, parent.uuid, params?.showNum, params?.onlyCountOne);
        if (data.img) {
            if (data.uuid != parent.uuid) {
                LogMgr.logError("绑定红点失败，该红点已绑定其他节点 ", noticeType)
            }
            return
        }
        let notice = PoolMgr.Ins.impl(NoticeImg);

        if (params != null) {
            if (params.showNum) {
                notice.initFromType(NoticeImgTypes.HasNum);
            } else {
                notice.initFromType(NoticeImgTypes.Simple);
            }

            if (params.x === undefined) {
                notice.root.x = parent.width / 2;
            } else {
                notice.root.x = params.x;
            }
            if (params.y === undefined) {
                notice.root.y = parent.height / 2;
            } else {
                notice.root.y = params.y;
            }
            if (params.scale === undefined) {
                notice.root.scale = 1;
            } else {
                notice.root.scale = params.scale;
            }
        } else {
            notice.initFromType(NoticeImgTypes.Simple);

            notice.root.x = parent.width / 2;
            notice.root.y = parent.height / 2;
            notice.root.scale = 1;
        }

        data.img = notice;
        notice.setParent(parent);
        //如果在添加到舞台之前节点就是隐藏的 且之后也没有显示  那么在移除的时候便不会调用component的 onDisable函数
        this.updateNotiecComponent(noticeType)
    }

    public hasNotice(noticeType: number, parent: cc.Node): boolean {
        if (!noticeType || !parent) {
            return false;
        }

        let data = this.getNoticeData(noticeType);
        return data.uuid != null;
    }


    /**
    * 设置子节点
    */
    public setChildType(noticeType: number, childType: Array<number> | number) {
        let data = this.getNoticeData(noticeType)
        if (!Array.isArray(childType)) {
            childType = [childType]
        }
        childType.forEach((value, index, array) => {
            if (value) {
                if (!this.checkCircel(noticeType, value)) {
                    if (data.childTypes.indexOf(value) < 0) {
                        data.childTypes.push(value)
                    }
                    let childData = this.getNoticeData(value)
                    if (childData.parentTypes.indexOf(noticeType) < 0) {
                        childData.parentTypes.push(noticeType)
                    }
                } else {
                    console.error("红点存在环型结构", NoticeType.getName(noticeType), NoticeType.getName(value))
                }
            }
        })
    }

    private checkCircel(noticeType: number, childType: number): boolean {
        if (noticeType == childType) {
            return true;
        } else {
            let data = this.getNoticeData(noticeType);
            for (let i = 0; i < data.parentTypes.length; i++) {
                let pType = data.parentTypes[i];
                if (this.checkCircel(pType, childType)) {
                    return true;
                }
            }
        }
        return false;
    }


    private getNoticeData(noticeType: number, uuid?: string, showNum?: boolean, onlyCountOne?: boolean): NoticeVo {
        let data = this._noticeMap[noticeType]
        if (data == null) {
            data = new NoticeVo();
            data.name = NoticeType.getName(noticeType);
            this._noticeMap.add(noticeType, data);
        }

        data.uuid = uuid != null ? uuid : data.uuid;
        data.showNum = showNum != null ? showNum : data.showNum;
        data.onlyCountOne = onlyCountOne != null ? onlyCountOne : data.onlyCountOne;

        return data;
    }

    /**
     * 是否显示红点
     */
    public isNoticeShow(noticeType: number): boolean {
        let data = this.getNoticeData(noticeType)
        return data.show > 0
    }

    /**
     * @description:  移除红点 一般来说都是在界面关闭时 所以要去掉对notic的引用
     * @param {number} noticeType 红点类型
     * @param {boolean} autoRecover 是否自动将红点资源回收
     * @return {*}
     */
    public removeNoticeListener(noticeType: number, autoRecover: boolean = true) {
        let data = this.getNoticeData(noticeType)
        if (data.img != null) {
            // PoolMgr.Ins.recover(data.img);

            if (!data.img.isInStage()) {
                LogMgr.logError("红点未在界面销毁前移除", noticeType, NoticeType.getName(noticeType));
            } else {
                PoolMgr.Ins.recover(data.img);
            }

            data.img = null;
            data.uuid = null;
            // return true
        }
        // return false
    }

    /**
     * @description: 注册红点关联的函数
     * @param {number} notice
     * @param {Function} cb 关联的函数 返回bool
     * @param {any} thisObj 函数作用域
     * @param {MODULE_Common_Enum} unlockModule 红点的解锁模块 未解锁则红点隐藏 不调用函数
     * @return {*}
     */
    public registerCB(notice: number, cb: Function, thisObj: any, unlockModule?: MODULE_Common_Enum): void {
        let data = this.getNoticeData(notice)
        data.bindFunction = cb
        data.bindThisObj = thisObj
        data.unlockModule = unlockModule
    }

    public removeCB(notice: number) {
        let data = this.getNoticeData(notice)
        data.bindFunction = undefined
        data.bindThisObj = undefined
    }

    public isNoticeRegist(notice: number) {
        let data = this.getNoticeData(notice)
        return !!data.bindFunction
    }

    /**
     * @description:
     * @param {number} type
     * @param {any} params 会传递给本身的函数  不会传递给子节点
     * @return {*}
     */
    public updateNotice(type: number | number, params?: any) {
        if (!type) return;

        this.updateNoticeDown(type, params);
        this.updateNotiecComponent(type);
        this.updateNoticeUp(type);
    }


    private _imgStore: Dictionary<string, NoticeImg> = new Dictionary<string, NoticeImg>();
    public addNoticeImg(node: cc.Node, pos?: cc.Vec3, scale: number = 1.0) {
        let img = this._imgStore.getValue(node.uuid);
        if (img == null) {
            img = PoolMgr.Ins.impl(NoticeImg);
            img.initFromType(NoticeImgTypes.Simple);
            img.setParent(node);
            img.active = true;

            this._imgStore.add(node.uuid, img);
        }

        img.root.scale = scale;
        img.root.position = pos || cc.v3(node.width * 0.5 - 10, node.height * 0.5 - 10);
    }

    public removeNoticeImg(node: cc.Node) {
        let img = this._imgStore.remove(node.uuid);
        if (img != null) {
            PoolMgr.Ins.recover(img);
        }
    }

    private updateNotiecComponent(noticeType: number) {
        let data = this.getNoticeData(noticeType)
        if (data.img) {
            data.img.active = data.show > 0;
            if (data.img.active && data.showNum) {
                if (data.show >= 100) {
                    data.img.valueStr = '99+'
                }
                else {
                    data.img.valueStr = data.show + ""
                }
            }
        }
    }

    //只根据子节点的状态更新父节点 不调用函数
    private updateNoticeByChildren(noticeType: number) {
        let data = this.getNoticeData(noticeType)
        let childrenTypes = data.childTypes
        let show = 0;
        for (let i = 0; i < childrenTypes.length; i++) {
            let childData = this.getNoticeData(childrenTypes[i]);
            if (childData.show > 0) {
                if (childData.bindFunction != null) {
                    show += childData.show;
                } else {
                    show++;
                }
            }
        }
        data.show = show;
        // LogMgr.logWarning(`更新父节点的 子 节点计数 ==> ${data.name}  ${noticeType}  ${show}`);
    }

    /**
     * @description:
     * @param {number} type 节点id
     * @param {any} params 参数
     * @param {number} stackCount 迭代次数，小于2时，将计数累加到自身
     * @return {*}
     */
    private updateNoticeDown(type: number, params?: any): number {

        let data = this.getNoticeData(type);
        if (!this.isUnlock(data)) {
            data.show = 0;
            return 0;
        }

        let selfCount = this.getSelfNoticeCount(data, params);
        if (data.childTypes != null && data.childTypes.length > 0) {
            for (let i = 0; i < data.childTypes.length; i++) {
                let childData = this.getNoticeData(data.childTypes[i]);
                if (childData.bindFunction != null) {
                    //子节点是直接的处理类型，将计数累计到自身
                    selfCount += this.getSelfNoticeCount(childData);
                } else {
                    //子节点是其他类型，迭代链条
                    let subCount = this.updateNoticeDown(data.childTypes[i]);
                    if (subCount > 0) {
                        //子节点链条上的技术只归算为1
                        selfCount++;
                    }
                }
            }
        }

        //将本次迭代的数据缓存
        data.show = selfCount;
        return selfCount;
    }

    public isUnlock(data: NoticeVo): boolean {
        if (data != null && data.unlockModule != null && !UnlockMgr.Ins.checkPass(data.unlockModule, false).allow) {
            return false;
        }

        return true;
    }

    private getSelfNoticeCount(data: NoticeVo, params?: any): number {
        if (data.bindFunction == null)
            return 0;

        let count = 0;
        let show: boolean | number = data.bindFunction.call(data.bindThisObj, params)
        if (typeof show == "boolean") {
            count = show ? 1 : 0;
        } else {
            count = Math.max(0, show);
        }

        return count;
    }


    //递归向上更新红点 不会调用函数 只是简单的红点的或关系的整理
    private updateNoticeUp(noticeType: number) {
        let data = this.getNoticeData(noticeType)
        // LogMgr.logWarning(`更新 父 节点 ==> ${data.name}  ${noticeType}`);
        let parentTypes = data.parentTypes;
        for (let i = 0; i < parentTypes.length; i++) {
            let type = parentTypes[i];
            this.updateNoticeByChildren(type)
            this.updateNotiecComponent(type)
            this.updateNoticeUp(type)
        }
    }

    recycleAllNotice() {
        for (let notice in this._noticeMap) {
            let item = this._noticeMap[notice]
            if (item.img) {
                this.removeNoticeListener(parseInt(notice))
            }
        }
    }

    clearAllNoticeData() {
        for (let index in this._noticeMap) {
            let item = this._noticeMap[index]
            if (item.img) {
                LogMgr.logWarning("红点未在重登时移除", index, item.bindThisObj, item.bindFunction)
                this.removeNoticeListener(parseInt(index))
            }
        }
        this._noticeMap.clear();
    }


    private _orderConfig: { [key: number]: NoticeOrder[] } = {}
    /**
     * @desc 某一个ope完成了 如果所有的ope都完成了 就更新对应红点
     * @param order
     */
    public orderDone(order: NoticeOrder) {
        for (let notice in this._orderConfig) {
            let config = this._orderConfig[notice]
            if (config) {
                let index = config.indexOf(order)
                if (index >= 0) {
                    config.splice(index, 1)
                }
                if (config.length == 0) {
                    this.updateNotice(parseInt(notice))
                    delete this._orderConfig[notice]
                }
            }
        }
    }
    /**
     * @description: 增加对应红点的配置 改配置只会生效一次
     */
    public addOrderUpdateConfig(orders: NoticeOrder[], notices: number[]) {
        notices.forEach(notice => {
            this._orderConfig[notice] = [].concat(orders)
        })
    }

}

