export class PurchaseVO {

    public itemId: string;
    public itemSDKId: string;
    public itemName: string;
    public itemPrice: number;
    public gold: number;
    public goldEx: number;
    public count: number;
    public orderID: string;
    public orderDt: number;
    public playerName: string;
    public playerId: number;
    public serverId: string;
    public serverName: string;
    public userID: string;
    public type: number;
    public price_currency_code : string;
    public isMonthCard: Boolean;
    public code: string;
    public modulePayExt: any;
    public action:string; //订阅操作
    public sdkExt:string; //sdk透传字段 const给啥用啥
    public prepare_id: string;

    //支付回调
    public purchaseCB: Function|undefined;
    
    public constructor() {
        this.itemId = "";
        this.itemSDKId = "";
        this.itemName = "";
        this.itemPrice = 0;
        this.count = 0;
        this.gold = 0;
        this.goldEx = 0;
        this.orderID = "";
        this.playerName = "";
        this.playerId = 0;
        this.serverId = "";
        this.prepare_id = "";
        this.serverName = "";
        this.type = 0;
        this.userID = "";
        this.orderDt = 0;
        this.isMonthCard = false;
        this.code = "";
        this.modulePayExt = {}
        this.sdkExt = "";
    }
}