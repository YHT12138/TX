/*
 * @Descripttion: 在批次渲染中 将该节点视为叶子节点，即其子节点将会按照正常渲染流程 由此节点向下渲染
 * @version: 
 * @Author: yf
 * @Date: 2022-07-22 18:00:12
 * @LastEditors: yf
 * @LastEditTime: 2022-07-25 15:14:06
 */

const { ccclass, property } = cc._decorator

@ccclass
export class CustomBatchLeaf extends cc.Component {
    protected onEnable(): void {
        //@ts-ignore
        this.node._asLeaf = true
    }

    protected onDisable(): void {
        //@ts-ignore
        this.node._asLeaf = false
    }
}