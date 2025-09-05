
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { Act363ConfigType, Act363DataType } from "../../types/ActivityClientEnum";
import { ActView2363 } from "./ActView2363";
import { TreeStage, Act363EventType } from "./ActView363";


@RefClass
export class ActView3363 extends ActView2363 {

    protected desc: string = '蝶屋成员每日均可对蛋糕增加一定次数的食材，\n亦可使用奶油不限次数的进行加料';

    protected _onRankBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act3363Rank" });
    }
    protected _getCurTreeConfig() {
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        let treeStage = this._getTreeStage(growNum);
        // 施肥，修剪， 浇水，除虫
        if (treeStage == TreeStage.Small) {
            return {
                treeImg: 'activity/ui/363/gq_img_dangao3',
                eventPos: [cc.v2(20.5, -184.5), cc.v2(-122, -6), cc.v2(111, 77), cc.v2(-10, 38)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_naiyou',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_mianfen',
                        pos: cc.v2(0, -100),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_danye',
                        pos: cc.v2(150, -100),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_shuiguo',
                        pos: cc.v2(100, -50),
                    },
                },
                upEffect: {
                    effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                    anim: 'ui_dangao_sj',
                    pos: cc.v2(10, -150),
                    scale: 1
                }
            };
        } else if (treeStage == TreeStage.Middle) {
            return {
                treeImg: 'activity/ui/363/gq_img_dangao2',
                eventPos: [cc.v2(20.5, -184.5), cc.v2(-122, -6), cc.v2(111, 77), cc.v2(-10, 38)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_naiyou',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_mianfen',
                        pos: cc.v2(0, -100),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_danye',
                        pos: cc.v2(150, -100),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_shuiguo',
                        pos: cc.v2(100, -50),
                    },
                },
                upEffect: {
                    effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                    anim: 'ui_dangao_sj',
                    pos: cc.v2(20, -100),
                    scale: 1
                }
            };
        } else {
            return {
                treeImg: 'activity/ui/363/gq_img_dangao1',
                eventPos: [cc.v2(20.5, -84.5), cc.v2(-122, 100), cc.v2(111, 177), cc.v2(-10, 138)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_naiyou',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_mianfen',
                        pos: cc.v2(0, -100),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_danye',
                        pos: cc.v2(150, -100),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/2363/ui_mianfen',
                        anim: 'ui_shuiguo',
                        pos: cc.v2(100, -50),
                    },
                },
                upEffect: {
                    effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                    anim: 'ui_dangao_sj',
                    pos: cc.v2(0, 0),
                    scale: 1
                }
            };
        }
    }

    protected _getTreeStage(growNum: number): TreeStage {
        let config: Act363ConfigType = this.info?.config;
        let stage = config?.t_const?.tree_section ?? [2500, 15000];
        if (growNum < stage[0]) {
            return TreeStage.Small;
        } else if (growNum < stage[1]) {
            return TreeStage.Middle;
        } else {
            return TreeStage.Big;
        }
    }


}
