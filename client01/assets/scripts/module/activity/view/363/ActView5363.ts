
import { UIMgr } from "../../../../core/manager/UIMgr";
import { RefClass } from "../../../../extension/basecore/RefDecorator";
import { UILayerType } from "../../../../extension/view/types/UILayerType";
import { CommonRankAndRewardPanel } from "../../../rank/view/CommonRankAndRewardPanel";
import { Act363ConfigType, Act363DataType } from "../../types/ActivityClientEnum";
import { Act363GiftView, IAct363GiftViewData } from "./Act363GiftView";
import { ActView1363 } from "./ActView1363";
import { TreeStage, Act363EventType } from "./ActView363";


@RefClass
export class ActView5363 extends ActView1363 {

    protected desc: string = '蝶屋成员每日可对冰雪城堡进行一定次数的建设，\n亦可进行加冰不限次数的进行建造。';

    public constructor() {
        super();
        this.skinName = "activity/prefabs/views/363/ActView5363";
    }



    protected _onRankBtnClick(): void {
        UIMgr.Ins.open(CommonRankAndRewardPanel, UILayerType.View, { configName: "Act5363Rank" });
    }
    protected _getCurTreeConfig() {
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        let treeStage = this._getTreeStage(growNum);
        // 施肥，修剪， 浇水，除虫
        if (treeStage == TreeStage.Small) {
            return {
                treeImg: 'activity/ui/363/bxcb_img_chengbao1',
                eventPos: [cc.v2(20.5, -184.5), cc.v2(-122, -6), cc.v2(111, 77), cc.v2(-10, 38)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_bk',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_zx',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_st',
                        pos: cc.v2(0, 0),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                //     anim: 'ui_dangao_sj',
                //     pos: cc.v2(30, 130),
                //     scale: 1
                // }
            };
        } else if (treeStage == TreeStage.Middle) {
            return {
                treeImg: 'activity/ui/363/bxcb_img_chengbao2',
                eventPos: [cc.v2(20.5, -184.5), cc.v2(-122, -6), cc.v2(111, 77), cc.v2(-10, 38)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_bk',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_zx',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_st',
                        pos: cc.v2(0, 0),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                //     anim: 'ui_dangao_sj',
                //     pos: cc.v2(30, 130),
                //     scale: 1
                // }
            };
        } else {
            return {
                treeImg: 'activity/ui/363/bxcb_img_chengbao3',
                eventPos: [cc.v2(-40, -185), cc.v2(-80, 280), cc.v2(150, 110), cc.v2(-240, 135)],
                eventEffectConfig: {
                    [Act363EventType.Fertilizer]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_bk',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Cut]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Water]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_zx',
                        pos: cc.v2(0, 0),
                    },
                    [Act363EventType.Pest]: {
                        effectSource: 'activity/ui/363/spine/5363/ui_bxcb',
                        anim: 'ui_sanjie_xiushan_st',
                        pos: cc.v2(0, 0),
                    },
                },
                // upEffect: {
                //     effectSource: 'activity/ui/363/spine/2363/ui_dangao_sj',
                //     anim: 'ui_dangao_sj',
                //     pos: cc.v2(30, 130),
                //     scale: 1
                // }
            };
        }
    }


    protected _updateTreeImg(): void {
        this._treeImg.source = this._getCurTreeConfig().treeImg;
        let data: Act363DataType = this.data;
        let growNum = data?.score ?? 0;
        let treeStage = this._getTreeStage(growNum);
        let str = ''
        let pos = cc.v2(0, 0)
        if (treeStage == TreeStage.Big) {
            str = 'ui_sanjie_xx'
        }
        else if (treeStage == TreeStage.Small) {
            str = 'ui_yijie_xx'
            pos.x = -20
            pos.y = -70
        }
        else if (treeStage == TreeStage.Middle) {
            str = 'ui_erjie_xx'
            pos.y = 70
        }
        this._residentSp.play(str, true, true)
        this._residentSp.node.setPosition(pos)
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

    protected _onGiftBtnClick(): void {
    
        let param: IAct363GiftViewData = {
            actCode: this.code
        }
        UIMgr.Ins.open(Act363GiftView, UILayerType.View, param);
    }

}
