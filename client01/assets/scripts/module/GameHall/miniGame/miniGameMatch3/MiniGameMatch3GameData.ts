import { ITEM_TYPE } from "./MiniGameMatch3ViewComponent";


export class MiniGameMatch3GameData {
    public getOutItemNum: number = 0;
    public shuffleItemNum: number = 0;
    public recallItemNum: number = 0;

    public leftRequestGetOutItemNum: number = 1;
    public leftRequestShuffleItemNum: number = 1;
    public leftRequestRecallItemNum: number = 1;

    public reset() {
        this.getOutItemNum = 0;
        this.shuffleItemNum = 0;
        this.recallItemNum = 0;

        this.leftRequestGetOutItemNum = 1;
        this.leftRequestShuffleItemNum = 1;
        this.leftRequestRecallItemNum = 1;
    }

    public getItemCountByType(itemType: ITEM_TYPE) {
        switch (itemType) {
            case ITEM_TYPE.GETOUT:
                return this.getOutItemNum;
            case ITEM_TYPE.SHUFFLE:
                return this.shuffleItemNum;
            case ITEM_TYPE.RECALL:
                return this.recallItemNum;
        }
    }

    public useItemByType(itemType: ITEM_TYPE) {
        switch (itemType) {
            case ITEM_TYPE.GETOUT:
                this.getOutItemNum = 0;
                break;
            case ITEM_TYPE.SHUFFLE:
                this.shuffleItemNum = 0;
                break;
            case ITEM_TYPE.RECALL:
                this.recallItemNum = 0;
                break;
        }
    }

    public getItemRequestCountByType(itemType: ITEM_TYPE) {
        switch (itemType) {
            case ITEM_TYPE.GETOUT:
                return this.leftRequestGetOutItemNum;
            case ITEM_TYPE.SHUFFLE:
                return this.leftRequestShuffleItemNum;
            case ITEM_TYPE.RECALL:
                return this.leftRequestRecallItemNum;
        }
    }

    public requestItemByType(itemType: ITEM_TYPE) {
        switch (itemType) {
            case ITEM_TYPE.GETOUT:
                this.leftRequestGetOutItemNum = 0;
                this.getOutItemNum = 1;
                break;
            case ITEM_TYPE.SHUFFLE:
                this.leftRequestShuffleItemNum = 0;
                this.shuffleItemNum = 1;
                break;
            case ITEM_TYPE.RECALL:
                this.leftRequestRecallItemNum = 0;
                this.recallItemNum = 1;
                break;
        }
    }
}