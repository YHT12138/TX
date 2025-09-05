/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-15 18:10:23
 * @LastEditors: yf
 * @LastEditTime: 2022-09-05 14:57:59
 */
import { ActivityImgLO } from "../../config/ActivityImgLO";
import { Dictionary } from "../../extension/basecore/Dictionary";
import { RefClass } from "../../extension/basecore/RefDecorator";
import { View } from "../../extension/view/compoment/View";
import { SActivityImg_Activity_S2C, EActivityType_Activity_Enum } from "../../proxy/proto/ActivityProto";
import { ActivityModule } from "./ActivityModule";
import { ActivityConfigInterface } from "./base/ActivityConfigInterface"
import { ActivityInfoImg } from "./base/ActivityInfoImg";

@RefClass
export class ActivityConfig {
    private static m_Ins: ActivityConfig;
    public static get Ins(): ActivityConfig {
        if (!this.m_Ins) {
            this.m_Ins = new ActivityConfig();
        }
        return this.m_Ins;
    }

    private _typeCodes: Dictionary<number, number> = new Dictionary()
    private _activityImg: Dictionary<number, ActivityImgLO | SActivityImg_Activity_S2C | ActivityInfoImg> = new Dictionary()

    //存储所有config的构造函数
    private static _registerConfigs: Dictionary<number, new () => ActivityConfigInterface> = new Dictionary()
    public static registerConfig(code: EActivityType_Activity_Enum, constructFunc: new () => ActivityConfigInterface) {
        ActivityConfig._registerConfigs.setValue(code, constructFunc)
    }

    //存储所有config实例
    private _config: Dictionary<number, ActivityConfigInterface> = new Dictionary()
    // public addConfig(code: EActivityType_Activity_Enum, config: ActivityConfigInterface) {
    //     this._config.setValue(code, config)
    // }

    /**清除所有实例内部信息，比如移除红点，清除定时器等 */
    public clearAllConfigInfo() {
        this._config.foreach((key,value)=>{
            if(value.cleaInfo){
                value.cleaInfo()
            }
        })
    }

    public getConfig(code: EActivityType_Activity_Enum): ActivityConfigInterface {
        let value = this._config.getValue(code)
        if (value) return value
        let typeCode = this._typeCodes.getValue(code)
        let constructorFunc = ActivityConfig._registerConfigs.getValue(code) ?? ActivityConfig._registerConfigs.getValue(typeCode)
        if (constructorFunc) {
            value = new constructorFunc()
            if (!value.moduleInfo && value.typeCode) {
                let typeConfig = this.getConfig(value.typeCode)
                if (typeConfig) {
                    value.moduleInfo = typeConfig.moduleInfo
                }
            }
            value.code = code
            this._config.setValue(code, value)
            return value
        }
        return undefined
    }

    public getActivityImg(code: EActivityType_Activity_Enum) {
        let vo = this._activityImg.getValue(code)
        if (vo) return vo

        let info = ActivityModule.Ins.getInfo(code)
        let img = new ActivityInfoImg();
        img.update(info)
        this._activityImg.setValue(code, img)
        return img
        // vo = ActivityImgLO.get(code)
        // if (vo) {
        //     this._activityImg.setValue(code, vo)
        //     return vo
        // }
        // return null
    }


    public getCorrespondingView(code: EActivityType_Activity_Enum): new () => View {
        let config = this.getConfig(code)
        if (config) {
            return config.view
        }
        return undefined
    }

    /**
     * @description: 添加完全复制的活动
     * @param {EActivityType_Activity_Enum} code 真实活动code
     * @param {EActivityType_Activity_Enum} typeCode 被复制的原型code
     * @return {*}
     */
    public addTypeCode(code: EActivityType_Activity_Enum, typeCode: EActivityType_Activity_Enum): any {
        this._typeCodes.setValue(code, typeCode)
    }


    /**
     * @description: 把复制的活动的配置加进去 配置从服务器接口获取
     * @param {EActivityType_Activity_Enum} code
     * @param {SActivityImg_Activity_S2C} info
     * @return {*}
     */
    public addActivityImg(code: EActivityType_Activity_Enum, info: SActivityImg_Activity_S2C): any {
        let vo = {
            id: info.id,
            img_icon: info.img_icon,
            img_title: info.img_title,
            img_bg: info.img_bg,
            img_item: info.img_item,
            des: info.des,
            priority: info.priority,
            inList: info.inList,
            entrance: info.entrance,
            des_title: info.des_title,
            rotation: info.rotation,
        }
        this._activityImg.setValue(code, vo)
    }

}