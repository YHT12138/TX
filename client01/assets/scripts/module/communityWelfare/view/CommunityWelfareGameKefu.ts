/*
 * @Descripttion:
 * @version:
 * @Author: yf
 * @Date: 2022-10-08 16:52:19
 * @LastEditors: yf
 * @LastEditTime: 2023-09-21 16:34:36
 */

import { PerformType } from "../../../core/constant/ClientEnum";
import { UserCacheMgr } from "../../../core/userCache/UserCacheMgr";
import { SDKMgr } from "../../../core/utils/SDKMgr";
import { BaseView } from "../../../core/view/compoment/BaseView";
import { RefClass } from "../../../extension/basecore/RefDecorator";
import { GameSprite } from "../../../extension/game/GameSprite";
import { NoticeMgr } from "../../notice/NoticeMgr";
import { NoticeType } from "../../notice/NoticeType";

@RefClass
export class CommunityWelfareGameKefu extends BaseView {
    private _img: GameSprite;
    public constructor() {
        super()
        this.skinName = `communityWelfare/prefabs/CommunityWelfareGameKefu`
    }
    public init(root: cc.Node) {
        super.init(root)
        this._img = this.ResBase.getComponent("img", GameSprite);


        UserCacheMgr.Ins.saveTodayData('COMMUNITY_KeFu', { open: true });



        NoticeMgr.Ins.updateNotice(NoticeType.COMMUNITY_KeFu);


        let source = SDKMgr.Ins.getPerformConfig(PerformType.CommunityWelfareKefu, "")
        if (source) {
            this._img.source = `communityWelfare/ui/${source}`
        }
    }


    public initRunData(args?: any): void {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }


    updateBtn() {
        SDKMgr.Ins.sdk.cmd({
            type: "updateGameClubButton",
            visible: false
        })
    }
}