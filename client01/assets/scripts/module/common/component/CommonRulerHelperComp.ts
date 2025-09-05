import { IListItem } from "../../../component/ui/list/ListView";
import { List } from "../../../extension/basecore/List";
import { BaseComponent } from "../../../extension/components/BaseComponent";
import { GameLabel } from "../../../extension/game/GameLabel";
import { TimeMgr } from "../../../extension/time/TimeMgr";

const { ccclass, property } = cc._decorator;

export interface CommonRulerHelperData {
    content: string,
    lb_title: string,
    index: number,
}

@ccclass
export class CommonRulerHelperComp extends BaseComponent {
    @property(cc.Node)
    public gp_title: cc.Node = undefined;
    @property(GameLabel)
    public lb_index: GameLabel = undefined;
    @property(GameLabel)
    public lb_subtitle: GameLabel = undefined;
    @property(GameLabel)
    public rt_item: GameLabel = undefined;

    private _data: CommonRulerHelperData = null;
    private _dirty = false;
    public index = 0;

    // 文字容器最大高度
    private static readonly CONTENT_MAX_HEIGHT: number = 256;
    // 可视区域最多容纳字数
    private static readonly CONTENT_WORDS_LENGTH: number = 180;
    get data() {
        return this._data;
    }

    onEnable() {
    }

    onDisable() {
    }

    set data(value: CommonRulerHelperData) {
        this._data = value;
        this._dirty = true;
        this.dataChange();
    }

    private _timerList: List<number> = new List<number>();

    private dataChange() {
        let data = this.data;
        if (data) {
            this.lb_index.string = `${data.index}`;
            if(data.lb_title.length == 0){
                this.gp_title.active = false;
                this.lb_subtitle.string = "";
            }else{
                this.gp_title.active = true;
                this.lb_subtitle.string = data.lb_title;
            }
            
            this.rt_item.string = data.content;
        }
    }
}