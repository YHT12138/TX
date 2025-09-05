import { Json } from "../../../extension/basecore/Json";
import { ActivityInfo } from "./ActivityInfo";

export class ActivityInfoImg {

    // optional uint32 code = 1;
    public id?: number;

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

    public update(s2c: ActivityInfo) {
        this.id = s2c.code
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
    }
}