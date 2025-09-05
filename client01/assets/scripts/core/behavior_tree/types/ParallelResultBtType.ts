/**
 * @description: 
 * @author: Zeros
 */
export enum ParallelResultBtType
{
    Once,//当某一个节点返回失败时返回false，并结束
    All, //当全部节点都返回失败时返回false，并结束
}