import { AgentConfig } from "../../AgentConfig";
import { PerformType } from "../../core/constant/ClientEnum";
import { SDKMgr } from "../../core/utils/SDKMgr";
import { BaseSDK } from "../../core/utils/sdks/BaseSDK";
import { H5Sdk } from "../../core/utils/sdks/H5Sdk";
import { HANDUP_BTN_GROUP_CONFIG } from "../hangup/HangUpToolsBtnConfig";
import { BTN_ID } from "../main/MainBtnConfig";


export class ShenHeMgr {
    private static _ins: ShenHeMgr;
    public static get Ins(): ShenHeMgr {
        if (!ShenHeMgr._ins) {
            ShenHeMgr._ins = new ShenHeMgr();
        }
        return ShenHeMgr._ins;
    }

    public init() {
        //审核服配置 活动
        if (!SDKMgr.Ins.getPerformConfig(PerformType.isShenhe, false)) {
            return;
        }
        this.initMainBtnConfig();
        SDKMgr.Ins.sdk = new H5Sdk();
        AgentConfig.Ins.useThirdSystem = false;
    }


    private initMainBtnConfig() {
        HANDUP_BTN_GROUP_CONFIG["TOP"] = [];
        HANDUP_BTN_GROUP_CONFIG["RIGHT"] = [];
        HANDUP_BTN_GROUP_CONFIG["RIGHT2"] = [];
        HANDUP_BTN_GROUP_CONFIG["RIGHT_NEW"] = [];
        HANDUP_BTN_GROUP_CONFIG["LEFT_FIX"] = [];
        HANDUP_BTN_GROUP_CONFIG["LEFT_TOP"] = [];
        HANDUP_BTN_GROUP_CONFIG["LEFT"] = [];
        HANDUP_BTN_GROUP_CONFIG["LEFT_BOTTOM"] = [[BTN_ID.Gacha]];
        HANDUP_BTN_GROUP_CONFIG["CENTER_BOTTOM"] = [];
        HANDUP_BTN_GROUP_CONFIG["RIGHT_BOTTOM"] = [];
    }
}
