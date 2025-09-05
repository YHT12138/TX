import { View } from "../../../extension/view/compoment/View";
import { EActivityType_Activity_Enum } from "../../../proxy/proto/ActivityProto";
import { IResourseBarData } from "../../common/component/ResourceBarComponent";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-15 16:50:00
 * @LastEditors: yf
 * @LastEditTime: 2022-10-21 14:52:46
 */
export interface ActivityConfigInterface {
    code: number,
    view: new () => View, //对应的界面

    moduleInfo?: {
        noticeFunc?: (code: number) => boolean,	// 红点检测逻辑，每次活动数据更新时调用							
        getEndDt?: (code: number) => number,  //获取客户端显示用的结束时间 默认返回活动的结束时间		
        cycle?: boolean,  //是否是循环

        //数据更新前会传进来 返回修改后的数据 或者执行其他操作
        onDataUpdate?: (code: EActivityType_Activity_Enum, oldData: any, newData: any) => any
        //数据更新后调用
        afterDataUpdate?: (code: EActivityType_Activity_Enum, newData: any) => any,


        /**活动客户端开启判定 */
        isOpen?: (code: EActivityType_Activity_Enum) => boolean;

        onPassDay?: (code: EActivityType_Activity_Enum) => any
    }
    setNoticeTree?: (code: EActivityType_Activity_Enum) => any, //设置红点父子关系

    typeCode?: EActivityType_Activity_Enum,  //直接用对应的moduleInfo
    /**活动顶部道具修改 */
    setActentranceTopProp?: () => IResourseBarData//活动顶部道具修改

    /**清除实例内部信息，比如移除红点，清除定时器等 */
    cleaInfo?: Function
}
