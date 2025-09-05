import { NoticeImg } from "./NoticeImg";

export class NoticeVo {
    public uuid:string;
    public name:string;
    public img: NoticeImg;
    public parentTypes: number[] = [];
    public childTypes: number[] = [];
    public show: number = 0;
    public showNum:boolean = false;
    public onlyCountOne:boolean = false;
    public unlockModule?: number;
    public bindFunction?: Function;
    public bindThisObj?: any;
}