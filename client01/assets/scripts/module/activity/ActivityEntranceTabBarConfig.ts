
/**
 * 处理活动子界面的tabbar子界面
 */

import { NoticeType } from "../notice/NoticeType"

export interface ActivityEntranceTabBarConfigType {
    /**名字 */
    nameArr: string[]
    /**固定字体颜色 */
    fontFixedColor: string[]
    /**活动图标 */
    icon: string[]
    iconSelect: string[]
    /**对应code界面 */
    codeIndex?: number[],
    /**红点类型 */
    notice?: number[]
    noticePos?: {
        x?: number,
        y?: number,
        scale?: number
    }

    /**特效信息 */
    spineInfo?: {
        path?: string,
        action?: string,
        isLoop?: boolean,
    }



    /**tab的坐标 */
    tabBarPos?: {
        x?: number,
        y?: number,
    }

    /**tab的锚点*/
    anchor?: {
        x?: number,
        y?: number
    }


    /**约束组件 */
    widgetObj?: {
        top?: number,
        down?: number,
        left?: number,
        right?: number,
    }
}


const obj: ActivityEntranceTabBarConfigType = {
    nameArr: ['琳琅集市', '节日使者'],
    fontFixedColor: ['#fff5b0', '#ffd8a5'],
    icon: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
    iconSelect: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
    notice: [NoticeType.ACT_122_REDPOINT, NoticeType.ACT_1122_REDPOINT],
    noticePos: {
        x: 58,
        y: 25,
        scale: 0.8
    },
    anchor: {
        x: 1,
        y: 0.5
    },
    tabBarPos: {
        x: 360,
        y: 270
    },
    widgetObj: {
        top: 347,
        right: 0,
    },
    spineInfo: {
        path: 'resources/spine/newui/ui_xiangouyouhui/ui_xiangouyouhui',
        action: 'ui_xiangouyouhui',
        isLoop: true
    },
}


export const ActivityEntranceTabBarConfig: { [key: number]: ActivityEntranceTabBarConfigType } = {
    [6]: {
        nameArr: ['日礼包', '周礼包', '月礼包'],
        fontFixedColor: ['', '', ''],
        icon: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu1'],
        iconSelect: ['activity/ui/entrance/common_btn_anniuxz', 'activity/ui/entrance/common_btn_anniuxz', 'activity/ui/entrance/common_btn_anniuxz'],
        codeIndex: [6, 8006, 9006],
        anchor: {
            x: 0,
            y: 0.5
        },
        tabBarPos: {
            x: -280,
            y: 300
        },
        widgetObj: {
            top: 310,
            left: 0,
        },
        spineInfo: {
            path: 'resources/spine/newui/ui_xiangouyouhui/ui_xiangouyouhui',
            action: 'ui_xiangouyouhui',
            isLoop: true
        }

    },
    [122]: {
        nameArr: ['琳琅集市', '节日使者'],
        fontFixedColor: ['#fff5b0', '#ffd8a5'],
        icon: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
        iconSelect: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
        notice: [NoticeType.ACT_122_REDPOINT, NoticeType.ACT_1122_REDPOINT],
        codeIndex: [122, 1122],
        noticePos: {
            x: 58,
            y: 25,
            scale: 0.8
        },
        anchor: {
            x: 1,
            y: 0.5
        },
        tabBarPos: {
            x: 360,
            y: 270
        },
        widgetObj: {
            top: 347,
            right: 0,
        },
        spineInfo: {
            path: 'resources/spine/newui/ui_xiangouyouhui/ui_xiangouyouhui',
            action: 'ui_xiangouyouhui',
            isLoop: true
        },
    },
    [4122]: {
        nameArr: ['琳琅集市', '节日使者'],
        fontFixedColor: ['#fff5b0', '#ffd8a5'],
        icon: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
        iconSelect: ['activity/ui/entrance/common_btn_anniu1', 'activity/ui/entrance/common_btn_anniu2'],
        notice: [NoticeType.ACT_122_REDPOINT, NoticeType.ACT_1122_REDPOINT],
        codeIndex: [4122, 5122],
        noticePos: {
            x: 58,
            y: 25,
            scale: 0.8
        },
        anchor: {
            x: 1,
            y: 0.5
        },
        tabBarPos: {
            x: 360,
            y: 270
        },
        widgetObj: {
            top: 347,
            right: 0,
        },
        spineInfo: {
            path: 'resources/spine/newui/ui_xiangouyouhui/ui_xiangouyouhui',
            action: 'ui_xiangouyouhui',
            isLoop: true
        },
    }




}
