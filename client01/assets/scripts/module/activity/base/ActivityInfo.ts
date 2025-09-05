import { Json } from "../../../extension/basecore/Json";
import { Activity_Activity_S2C } from "../../../proxy/proto/ActivityProto";

/*
 * @Descripttion: 
 * @version: 
 * @Author: yf
 * @Date: 2021-09-24 14:05:02
 * @LastEditors: yf
 * @LastEditTime: 2022-07-22 16:44:19
 */
export class ActivityInfo extends Activity_Activity_S2C {

    // optional uint32 code = 1;
    public code?: number;

    // optional int64 startDt = 2;
    public startDt?: number;

    // optional int64 endDt = 3;
    public endDt?: number;

    // optional string content = 4;
    public content?: string;

    // optional uint32 skinId = 5;
    public skinId?: number;

    // optional string productName = 6;
    public productName?: string;

    // optional uint32 typeCode = 7;
    public typeCode?: number;

    //optional string img_icon = 8;
	public img_icon?:string;

	//optional string img_title = 9;
	public img_title?:string;

	//optional string img_bg = 10;
	public img_bg?:string;

	//optional string img_item = 11;
	public img_item?:string;

	//optional string des = 12;
	public des?:string;

	//optional uint32 priority = 13;
	public priority?:number;

	//optional uint32 inList = 14;
	public inList?:number;

	//optional uint32 entrance = 15;
    public entrance?:number;

	//optional string des_title = 16;
	public des_title?:string;

    public update(s2c: Activity_Activity_S2C) {
        this.code = s2c.code
        this.startDt = s2c.startDt
        this.endDt = s2c.endDt
        this.content = s2c.content
        this.skinId = s2c.skinId
        this.productName = s2c.productName
        this.typeCode = s2c.typeCode
        // 2024年6月19日 新增
        this.img_icon = s2c.img_icon
        this.img_title = s2c.img_title
        this.img_bg = s2c.img_bg
        this.img_item = s2c.img_item
        this.des = s2c.des
        this.priority = s2c.priority
        this.inList = s2c.inList
        this.entrance = s2c.entrance
        this.des_title = s2c.des_title
        
        this._config = undefined
    }

    private _config: any
    get config() {
        if (!this._config) {
            this._config = Json.parse(this.content)
        }
        return this._config
    }
}