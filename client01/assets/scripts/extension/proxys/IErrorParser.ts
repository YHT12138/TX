/**
 * @description: 
 * @author: Zeros
 */
export interface IErrorParser
{
    /**
     * @description: 错误提示
     * @param module
     * @param cmd
     * @param code
     */
    error(module:number, cmd:number, code:number):void;
}