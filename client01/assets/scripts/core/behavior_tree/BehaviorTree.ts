
import { BaseComponent } from '../../extension/components/BaseComponent';
import { List } from '../../extension/basecore/List';
import { Blackboard } from './base/Blackboard';

const { ccclass, property } = cc._decorator;;
import { IBtNodeParser } from './parsers/base/IBtNodeParser';
import { BtParserStatusType } from './types/BtParserStatusType';

@ccclass
export class BehaviorTree extends BaseComponent {

    isPause: boolean = false;

    @property(cc.Node)
    blackboardNode: cc.Node = undefined;

    waittingParsers: List<IBtNodeParser> = new List<IBtNodeParser>()
    _playingParser?: IBtNodeParser;

    syncRunParsers: List<IBtNodeParser> = new List<IBtNodeParser>()

    syncCmdRunParsers: List<IBtNodeParser> = new List<IBtNodeParser>()

    isDone = false;
    isSyncDone = false;
    isCmdSyncDone = false;

    _delayStop: boolean = false;

    private blackboard: Blackboard = undefined;

    protected onLoad(): void {
        this.blackboard = this.blackboardNode.getComponent(Blackboard);
    }

    public add(parser: IBtNodeParser) {
        this.waittingParsers.push(parser)
        this.isDone = false
    }

    public addSyncRun(parser: IBtNodeParser) {
        this.syncRunParsers.push(parser)
        this.isSyncDone = false;
    }


    public addCmdRun(parser: IBtNodeParser) {
        this.syncCmdRunParsers.push(parser)
        this.isCmdSyncDone = false;
    }



    public play() {
        // this.log("播放行为树");
        if (this.isPause) {
            this.isPause = false
        }

        if (this._playingParser && this._playingParser.status != BtParserStatusType.Active) {
            this._playingParser.blackboard = this.blackboard;
            this._playingParser.play();
        }

        for (let i = 0; i < this.syncRunParsers.length; i++) {
            let root = this.syncRunParsers.get(i);
            root.play();
        }

        for (let i = 0; i < this.syncCmdRunParsers.length; i++) {
            let root = this.syncCmdRunParsers.get(i);
            root.play();
        }
    }

    public pause() {
        if (!this.isPause) {
            this.isPause = true;
            this._playingParser && this._playingParser.pause();

            for (let i = 0; i < this.syncRunParsers.length; i++) {
                let root = this.syncRunParsers.get(i);
                root.pause();
            }

            for (let i = 0; i < this.syncCmdRunParsers.length; i++) {
                let root = this.syncCmdRunParsers.get(i);
                root.pause();
            }
        }
    }

    public skip(delayStop: boolean = false) {
        if (delayStop) {
            this._delayStop = true;
        } else {
            this.clear();
        }
    }

    private _curDt: number = 0;
    private _customDt: number = 0;//1/30;

    public set customDt(v: number) {
        this._customDt = v;
    }

    public get customDt(): number {
        return this._customDt;
    }

    update(dt: number) {

        if (this.isPause) return
        dt *= this.blackboard.getTimeScale();

        if (this._customDt > 0) {
            this._curDt += dt
            if (this._curDt < this._customDt) {
                return
            }
            dt = this._curDt;
            this._curDt = 0;
        }

        if (!this.isDone) {
            if (!this._playingParser) {
                if (this.waittingParsers.length > 0) {
                    this._playingParser = this.waittingParsers.removeAt(0);
                    if (this._playingParser) {
                        this._playingParser.blackboard = this.blackboard;
                        this._playingParser.play();
                    }
                } else {
                    this.isDone = true
                }
            } else {
                this._playingParser.onUpdate(dt);
                if (this._playingParser.isComplete) {
                    this._playingParser = undefined
                }
            }
        }

        if (!this.isSyncDone) {
            for (let i = 0; i < this.syncRunParsers.length; i++) {
                let root = this.syncRunParsers.get(i);
                if (root.status == BtParserStatusType.Inactive) {
                    root.blackboard = this.blackboard;
                    root.play();
                } else if (root.status == BtParserStatusType.Active) {
                    // this.log("_timeScale", dt);
                    root.onUpdate(dt);
                }
            }

            for (let i = this.syncRunParsers.length - 1; i >= 0; i--) {
                let root = this.syncRunParsers.get(i);
                if (root.status == BtParserStatusType.Complete) {
                    this.syncRunParsers.removeAt(i);
                }
            }
            if (this.syncRunParsers.length <= 0) {
                this.isSyncDone = true;
            }
        }

        if (!this.isCmdSyncDone) {
            for (let i = 0; i < this.syncCmdRunParsers.length; i++) {
                let root = this.syncCmdRunParsers.get(i);
                if (root.status == BtParserStatusType.Inactive) {
                    root.blackboard = this.blackboard;
                    root.play();
                } else if (root.status == BtParserStatusType.Active) {
                    // this.log("_timeScale", dt);
                    root.onUpdate(dt);
                }
            }

            for (let i = this.syncCmdRunParsers.length - 1; i >= 0; i--) {
                let root = this.syncCmdRunParsers.get(i);
                if (root.status == BtParserStatusType.Complete) {
                    this.syncCmdRunParsers.removeAt(i);
                }
            }
            if (this.syncCmdRunParsers.length <= 0) {
                this.isCmdSyncDone = true;
            }
        }
    }


    private destoryParserLst(list: List<IBtNodeParser>) {

        for (let i = 0; i < list.length; i++) {
            let parser = list.get(i);
            parser.onDestory();
        }
        list.clear();
    }


    reset() {
        //因为有火炬，所以不重置
        // this.syncCmdRunParsers.clear();
        this.destoryParserLst(this.waittingParsers);
        this.destoryParserLst(this.syncRunParsers);

        if (this._playingParser) {
            this._playingParser.onDestory();
            this._playingParser = undefined;
        }
    }

    clear() {

        this.destoryParserLst(this.waittingParsers);
        this.destoryParserLst(this.syncCmdRunParsers);
        this.destoryParserLst(this.syncRunParsers);

        if (this._playingParser) {
            this._playingParser.onDestory();
            this._playingParser = undefined;
        }
    }

}
