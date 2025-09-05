import { RefClass } from "../../extension/basecore/RefDecorator";

@RefClass
export class LoginCacheVo{
    public skipGuide: number = 0; //0初始化 // 1开启 //2 关闭
}