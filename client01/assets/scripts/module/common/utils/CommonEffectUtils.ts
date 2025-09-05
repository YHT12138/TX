/*
 * @Author: yg
 * @Date: 2021/10/20
 * @Description: 通用特效工具
 */

import { UIMgr } from "../../../core/manager/UIMgr";
import { ResPathUtils } from "../../../core/utils/ResPathUtils";
import { GameSpine } from "../../../extension/game/GameSpine";
import { LogMgr } from "../../../extension/log/LogMgr";
import { UILayerType } from "../../../extension/view/types/UILayerType";
import { CommonEffectView, CommonEffectViewArgTyep, ICommonEffectViewData, ICommonEffectViewEffectParam } from "../view/CommonEffectView";

export class CommonEffectUtils {
    /**连续调用时界面还未打开会导致参数丢失，所以需要先缓存参数 */
    private static _showEffectPanel(param: ICommonEffectViewData): void {
        if (!UIMgr.Ins.isOpen(CommonEffectView)) {
            UIMgr.Ins.open(CommonEffectView, UILayerType.PopTip);
        }
        let view = UIMgr.Ins.getView(CommonEffectView) as CommonEffectView;
        view.addEffectList(param);
    }

    /**在PopTip层播放特效，可指定位置和动作，传多个特效时会同时播放 */
    public static playEffect(effectList: ICommonEffectViewEffectParam[]): void {
        let arg: ICommonEffectViewData = { effectList: effectList };
        this._showEffectPanel(arg);
    }

    /**播放通用升级特效 */
    public static playLevelUpEffect(level: number): void {
        // let arg: ICommonEffectViewData = {
        //     effectList: [
        //         { type: CommonEffectViewArgTyep.prefab, source: "common/effect/levelUpEffect", param: level, pos: new cc.Vec2(0, 100) },
        //         { type: CommonEffectViewArgTyep.spine, source: ResPathUtils.getUIEffectPath("common_tyz_shengjichenggong"), pos: new cc.Vec2(0, 170) }
        //     ]
        // }
        // this._showEffectPanel(arg);
    }

    /**播放通用提升战力特效 */
    public static playFightUpEffect(add: number, total: number): void {
        let arg: ICommonEffectViewData = {
            effectList: [
                { type: CommonEffectViewArgTyep.prefab, source: "player/prefabs/effect/fightUpEffect", param: { add: add, total: total } }
            ]
        }
        this._showEffectPanel(arg);
    }

    /**
     * 设置 ui_dagongwancheng_01 动画骨骼显隐
     * @param eff 
     * @param showBoneCfg 
     * @returns 
     */
    public static setDagongwanchengShowBone(eff: GameSpine, showBoneCfg: string) {
        // 先隐藏所有变动的骨骼
        let allHide = dagongwanchengConfig.AllHide;
        eff.skeletonData.getRuntimeData().bones.forEach((boneData: sp.spine.BoneData) => {
            if (allHide.indexOf(boneData.name) != -1) {
                let bone = eff.findBone(boneData.name);
                if (bone) {
                    bone.active = false;
                }
            }
        });

        // 显示需要展示的骨骼
        let showCfg = dagongwanchengConfig[showBoneCfg];
        if (!showCfg) {
            LogMgr.logWarning("找不到 dagongwanchengConfig 配置");
            return;
        }

        showCfg.forEach((boneName: string) => {
            let bone = eff.findBone(boneName);
            if (bone) {
                bone.active = true;
            }
        })
    }
}

const dagongwanchengConfig = {
    // 隐藏所有可变骨骼
    "AllHide": ["chongwu", "gougou", "yugang", "zi", "tupochenggong", "zi_lianmengshengli", "zi_zhangjietongguan", ],
    // 配置需要显示的骨骼
    "FriendPetGetWorkRewardPanel": ["chongwu", "zi", ],
    // 配置需要显示的骨骼
    "GuildWarResultView": ["gougou", "zi_lianmengshengli", ],
    // 配置需要显示的骨骼
    "ActView348": ["gougou", "zi_zhangjietongguan", ],
    // 配置需要显示的骨骼
    "FishTankUpgradeResultView": ["yugang", "tupochenggong", ],
}