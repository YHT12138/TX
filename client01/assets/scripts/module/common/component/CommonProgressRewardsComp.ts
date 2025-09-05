/*
 * @Author: yg
 * @Date: 2023/04/21
 * @Description: 进度条分段奖励列表组件
 */

import { ListView } from "../../../component/ui/list/ListView";
import { UnequalProgressBar } from "../../../component/ui/progressBar/UnequalProgressBar";
import { BaseComponent } from "../../../extension/components/BaseComponent";

const { ccclass, property } = cc._decorator;

@ccclass
export class CommonProgressRewardsComp extends BaseComponent {
    @property(cc.ScrollView)
    public scroll: cc.ScrollView = undefined;
    @property(UnequalProgressBar)
    public progressBar: UnequalProgressBar = undefined;
    @property(ListView)
    public rewardsList: ListView = undefined;

    public setListData(dataProvider: any[]): void {
        this.rewardsList.dataProvider = dataProvider;

        // 简化计算，这里认为item宽度为0，paddingLeft为首段占用的长度，后续每段长度均分
        let layout = this.rewardsList.content;
        this.progressBar.node.width = (dataProvider.length - 1) * layout.spacingX + layout.paddingLeft;
		this.progressBar.progress.totalLength = this.progressBar.node.width;
        // paddingLeft会导致进度条不均匀，这里处理下
        this.progressBar.firstSectionRate = layout.paddingLeft / this.progressBar.node.width;

        this.scroll.content.width = this.progressBar.node.width + layout.paddingRight + 50;
    }

    public setSections(sections: number[]): void {
        this.progressBar.sections = sections;
		this.progressBar.maxValue = sections[sections.length - 1];
    }

    public setProgress(process: number): void {
        this.progressBar.curValue = process;
        //this.progressBar.curValue = 110;
    }

    /**滚动对应进度位置到左侧 */
    public scrollToProgress(progress: number, offsetX = 0): void {
        // @ts-ignore
        let rate = this.progressBar.getRate(progress);
        let targetPosX = this.progressBar.node.width * rate;
        this.scroll.scrollToOffset(cc.v2(targetPosX + offsetX, 0));
    }
}