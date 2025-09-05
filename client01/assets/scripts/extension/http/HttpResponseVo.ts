/**
 * @description: 
 * @author: Zeros
 */
export class HttpResponseVo
{
    public callback?:(err:Error, context:string, args?:any[])=>void;
    public args?:any[];
    public isEncode:boolean;
}