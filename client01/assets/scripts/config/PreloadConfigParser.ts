// PreloadConfigParser.ts
// 此代码自动生成,不要手动修改.

import { BinaryReader } from "../extension/stream/buffer/BinaryReader";
import { Dictionary } from "../extension/basecore/Dictionary";
import { ILateUpdate } from "../extension/update/ILateUpdate";
import { UpdateMgr } from "../extension/update/UpdateMgr";
import { LogMgr } from "../extension/log/LogMgr";
import { ConfigParserOutVo } from "../core/config/ConfigParserOutVo";
import { ConifgParserEventType } from "../extension/eventListener/types/ConifgParserEventType";
import { Listener } from "../extension/eventListener/Listener";
import { CodeLanguageTranslationLO } from "./CodeLanguageTranslationLO";
import { ConstLO } from "./ConstLO";
import { ErrorCodeLO } from "./ErrorCodeLO";

export class PreloadConfigParser extends Listener<ConifgParserEventType, PreloadConfigParser>  implements ILateUpdate{
    public static version:number = 0;
    public static branch:string;
    private _dic:Dictionary<string, (buffer:BinaryReader, row:number, count:number, out?:ConfigParserOutVo)=>number>;
    private _doneHandler:()=>void;
    private _speed:number;
    private _minSpeed:number;
    private _buffer:BinaryReader;
    private _end:number;
    private _count:number;
    private _out:ConfigParserOutVo = new ConfigParserOutVo();
    private _fms:number = 0;
    private _maxDeltaTime:number = 0;

    private createLoDic(isDelay:boolean) {
        this._dic = new Dictionary<string, (buffer:BinaryReader, row:number, count:number, out:ConfigParserOutVo)=>number>();
		this._dic.add("CodeLanguageTranslationLO", isDelay ? CodeLanguageTranslationLO.init.bind(CodeLanguageTranslationLO) :CodeLanguageTranslationLO.parse.bind(CodeLanguageTranslationLO));
		this._dic.add("ConstLO", isDelay ? ConstLO.init.bind(ConstLO) :ConstLO.parse.bind(ConstLO));
		this._dic.add("ErrorCodeLO", isDelay ? ErrorCodeLO.init.bind(ErrorCodeLO) :ErrorCodeLO.parse.bind(ErrorCodeLO));

    }

    /**
     * @description: 写入数据，但是在使用时才解析
     * @param {BinaryReader} buffer
     */
    public writeBinaryDataWhenRead(buffer:BinaryReader):boolean {
        this.createLoDic(true);
        this.dispatchEvent(ConifgParserEventType.Start);
        PreloadConfigParser.version = buffer.readInt();
        PreloadConfigParser.branch = buffer.readString();

        while (this._dic.length > 0) {
            let name = this._dic.getKeyByIndex(0);
            let fun = this._dic.getValueByIndex(0);
            try {
                let len = buffer.readInt();
                let count = buffer.readInt();
                let end = buffer.offset + len;
                fun(buffer, len, count);
                this._dic.removeAt(0);

                //读完一张表
                if (buffer.offset != end) {
                    LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                    this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                    this.clearListeners();
                    return false;
                }
            } catch {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this.clearListeners();
                return false;
            }
        }

        //全部解析完
        this.dispatchEvent(ConifgParserEventType.Complete);
        this.clearListeners();
        return true;
    }

    /**
     * @description: 写入并立即解析所有数据
     * @param {BinaryReader} buffer
     */
    public writeBinaryDataImmediately(buffer:BinaryReader):boolean {
        this.createLoDic(false);
        this.dispatchEvent(ConifgParserEventType.Start);
        PreloadConfigParser.version = buffer.readInt();
        PreloadConfigParser.branch = buffer.readString();

        while (this._dic.length > 0) {
            let name = this._dic.getKeyByIndex(0);
            let fun = this._dic.getValueByIndex(0);
            try {
                let len = buffer.readInt();
                let count = buffer.readInt();
                let end = buffer.offset + len;
                fun(buffer, Number.MAX_SAFE_INTEGER, count, this._out);
                this._dic.removeAt(0);

                //读完一张表
                if (buffer.offset != end) {
                    LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                    this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                    this.clearListeners();
                    return false;
                }
            } catch {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this.clearListeners();
                return false;
            }
        }

        //全部解析完
        this.dispatchEvent(ConifgParserEventType.Complete);
        this.clearListeners();
        return true;
    }

    /**
     * @description: 写入数据，根据设备性能适配解析时长
     * @param {BinaryReader} buffer
     * @param {function} doneHandler
     * @param {number} speed
     * @param {number} minSpeed
     */
    public writeBinaryData(buffer:BinaryReader, doneHandler:()=>void, speed:number = 300000, minSpeed:number = 30000) {
        this.createLoDic(false);
        this._buffer = buffer;
        this._doneHandler = doneHandler;
        this._speed = speed;
        this._minSpeed = minSpeed;
        PreloadConfigParser.version = buffer.readInt();
        PreloadConfigParser.branch = buffer.readString();
        this.dispatchEvent(ConifgParserEventType.Start);
        let len = this._buffer.readInt();
        this._count = this._buffer.readInt();
        this._end = this._buffer.offset + len;
        this._fms = 1 / cc.game.getFrameRate() * 1.2;
        this._maxDeltaTime = 1 / cc.game.getFrameRate() * 5;
        UpdateMgr.Ins.addLateUpdateHandler(this);
    }

    public onLateUpdate(deltaTime:number, redo?:boolean) {
        if (this._dic.length <= 0) {
            //全部解析完;
            this.finish();
            return;
        }
        if (this._buffer.isReadEnd()) {
            LogMgr.logError("读取数据发生错误，配置表和ts不同步。");
            this.dispatchEvent(ConifgParserEventType.TsNotMatch);
            UpdateMgr.Ins.removeLateUpdateHandler(this);
            return;
        }

        deltaTime = Math.min(this._maxDeltaTime, deltaTime);

        if (!redo) {
            if (deltaTime > this._fms) {
                //处理变慢了，减少处理量以适应性能
                this._speed = Math.max(Math.floor(this._speed / 1.2), this._minSpeed);
            } else {
                //试探性的增加处理量
                this._speed = Math.max(Math.floor(this._speed * 1.2), this._minSpeed);
            }
        }

        //每次处理文件的数量
        let row = Math.max(1, Math.floor(deltaTime * this._speed));
        let name = this._dic.getKeyByIndex(0);
        let fun = this._dic.getValueByIndex(0);
        fun(this._buffer, row, this._count, this._out);
        this._count -= this._out.doCount;
        if (this._count <= 0) {
            //读完一张表
            if (this._buffer.offset != this._end) {
                LogMgr.logError(`读取【${name}时发生错误，请检查配置！！】`);
                this.dispatchEvent(ConifgParserEventType.ReadTabelError);
                this._buffer.offset = this._end;
            }
            this._dic.removeAt(0);
            if (this._buffer.offset < this._buffer.length) {
                //读下一个数据
                let len = this._buffer.readInt();
                this._count = this._buffer.readInt();
                this._end = this._buffer.offset + len;
            }
        }

        if (this._out.doRow < row) {
            //还能处理更多数据
            let addRow = row - this._out.doRow;
            deltaTime = addRow * (1 / this._speed);
            this.onLateUpdate(deltaTime, true);
        }
    }

    private finish() {
        this.dispatchEvent(ConifgParserEventType.Complete);
        UpdateMgr.Ins.removeLateUpdateHandler(this);
        if (this._doneHandler != null) {
            this._doneHandler();
        }
        this.clearListeners();
    }
}
