import { ScrollerListComponent } from "../../../../component/ui/list/ScrollerListComponent";
import { NewMagpieEventLO } from "../../../../config/NewMagpieEventLO";
import { NewMagpieLayerLO } from "../../../../config/NewMagpieLayerLO";
import { BasePanel } from "../../../../core/view/compoment/BasePanel";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { ENewMagpieEventType_Activity_Enum } from "../../../../proxy/proto/ActivityProto";
import { IEntityData } from "../../../common/entites/base/IEntityData";
import { ActivityModule } from "../../ActivityModule";
import { ActView348Info } from "./ActView348";
import { ActView348RewItemComp, ActView348RewItemCompData } from "./ActView348RewItemComp";





@RefClass
export class ActView348RewardView extends BasePanel {
    private _content: ScrollerListComponent<ActView348RewItemCompData>;

    private _top_title_lb: cc.Label;

    public constructor() {
        super();
        this.skinName = 'activity/prefabs/views/348/ActView348RewardView'
    }

    public init(root: cc.Node) {
        super.init(root);
        this._content = this.ResBase.getComponent("content", ScrollerListComponent);
        this._content.setItemComponent(ActView348RewItemComp)
        this._top_title_lb = this.ResBase.getComponent("top_title_lb", cc.Label);


    }




    public updateView(code: number) {
        this._top_title_lb.string = i18n('章节奖励')
        this.onCommonRankDataGet(code)
    }

    public onCommonRankDataGet(code: number) {
        let info = ActivityModule.Ins.getInfo(code);
        let useInfo = info.config[7];
        let statrId = useInfo[0];
        let addNum = useInfo[1]
        let data: ActView348Info = ActivityModule.Ins.getData(code)
        let curID = data.chapter;


        let maxlayer = 0
        NewMagpieLayerLO.store.foreach((key, value, index) => {
            if (value.chapterId == curID) {
                if (value.layerId > maxlayer) {
                    maxlayer = value.layerId
                }
            }
        })

        if (data.layer < maxlayer) {
            curID--
        }

        let max = 0
        let min = 0


        if (curID < statrId) {
            max = statrId
        }
        else {
            let more = curID - statrId;
            let a = Math.floor(more / addNum)
            min = statrId + a * addNum;
            max = min + addNum
            min = 0
        }


        let dataList: ActView348RewItemCompData[] = [];
        NewMagpieEventLO.store.foreach((key, value, index) => {
            if (value.type == ENewMagpieEventType_Activity_Enum.Chapter) {
                if (value.chapterId > max) return
                if (value.chapterId < min) return
                let rewards = [];
                let rank = value.chapterId
                value.rewards.forEach((some) => {
                    let aaa: IEntityData = {
                        type: some[0],
                        code: some[1],
                        num: some[2],
                    }
                    let use_rew = {
                        itemRew: aaa,
                        get: rank <= curID
                    }
                    rewards.push(use_rew)
                })

                let data: ActView348RewItemCompData = {
                    rank: value.chapterId,
                    curId: curID,
                    rew: rewards,
                    suffix: i18n('章')
                };
                dataList.push(data)
            }
        })

        dataList.sort((itemA, itemB) => {
            return itemA.rank - itemB.rank;
        });



        this._content.dataProvider = dataList;

        this._content.scrollToIndex(curID)
    }




}
