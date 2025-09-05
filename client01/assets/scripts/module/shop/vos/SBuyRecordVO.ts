export class SBuyRecordVO  {
    public id: number; //商品id
    public num: number; //已兑换次数
    public name: string; //玩家名
    public grid: number; //格子id

    public constructor(params?) {
        params && this.update(params)
    }

    public update(params) {
        this.id = params.id
        this.num = params.num
        this.name = params.name
        this.grid = params.grid
    }
}