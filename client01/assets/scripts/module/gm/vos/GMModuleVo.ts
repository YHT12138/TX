/*
 * @Descripttion: 
 * @version: 
 * @Author: Jopix
 * @Date: 2021-07-15 11:10:05
 * @LastEditors: Jopix
 * @LastEditTime: 2021-09-22 11:42:51
 */
/**
 * @description: 
 * @author: Zeros
 */
const { ccclass } = cc._decorator;

@ccclass("GMModuleVo")
export class GMModuleVo
{
    //ID堆叠
    public s1: string = "";
    public s2: string = "";
    public s3: string = "";
    public s4: string = "";
    
    public commandCache  : string = "{}";
}