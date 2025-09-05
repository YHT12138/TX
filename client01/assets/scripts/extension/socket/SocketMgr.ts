/**
 * @description:
 * @author: Zeros
 */
import { Dictionary } from "../basecore/Dictionary";
import { List } from "../basecore/List";
import { Mathf } from "../basecore/Mathf";
import { RefClass } from "../basecore/RefDecorator";
import { SortType } from "../basecore/SortType";
import { Listener } from "../eventListener/Listener";
import { PoolMgr } from "../pool/PoolMgr";
import { IErrorParser } from "../proxys/IErrorParser";
import { IProxyLauncher } from "../proxys/IProxyLauncher";
import { IC2S } from "../proxys/protocol/IC2S";
import { IProtoDefine } from "../proxys/protocol/IProtoDefine";
import { IS2C } from "../proxys/protocol/IS2C";
import { BinaryReader } from "../stream/buffer/BinaryReader";
import { BinaryWriter } from "../stream/buffer/BinaryWriter";
import { BufferUtils } from "../stream/buffer/BufferUtils";
import { TimeMgr } from "../time/TimeMgr";
import { QuickLZ } from "../zlib/QuickLZ";
import { SocketEventType } from "./types/SocketEventType";
import { ProtoCache } from "./vos/ProtoCache";
import { ProtoInfo } from "./vos/ProtoInfo";
import { ProtoReceiveCache } from "./vos/ProtoReceiveCache";

/**
 * @description:
 * @author: Zeros
 */
@RefClass
export class SocketMgr extends Listener<SocketEventType, SocketMgr>
{
    //最大超时消息次数
    private static MAX_MESSAGE_TIMEOUT_COUNT = 5;

    private static _ins: SocketMgr;
    /**
     * static Instance:ViewMgr
     */
    public static get Ins(): SocketMgr {
        if (this._ins == null) {
            this._ins = new SocketMgr();
        }

        return this._ins;
    }

    //socket对象
    private _socket?: WebSocket;
    //链接地址
    private _address: string = "";
    //消息代理
    private _proxy !: IProxyLauncher;
    //错误解析器
    private _errorParser !: IErrorParser;
    //模块名映射库
    private _moduleDic: Dictionary<number, string> = new Dictionary<number, string>();
    //指令名映射库
    private _cmdDic: Dictionary<number, Dictionary<number, string>> = new Dictionary<number, Dictionary<number, string>>();
    //响应库
    private _responseDic: Dictionary<number, Dictionary<number, ProtoInfo>> = new Dictionary<number, Dictionary<number, ProtoInfo>>();
    //阅读器
    private _reader: BinaryReader = new BinaryReader();
    //消息标识
    private _sid: number = 0;
    //消息缓存
    private _cacheStore: Dictionary<number, ProtoCache> = new Dictionary<number, ProtoCache>();
    //链接超时
    private _connectTimeout: number = 3;
    //消息超时
    private _messageTimeout: number = 5;
    //是否开始接收下推/回调(默认接收)
    private _isHookMsg: boolean = false;
    //等待处理的响应
    private _responseHookStore: List<[ProtoInfo, IS2C, any[]]> = new List<[ProtoInfo, IS2C, any[]]>();
    // ignore cmd
    private _ignoreHook: Dictionary<number, List<number>> = new Dictionary<number, List<number>>();

    private _timeoutId: number = 0;

    private _socketOpenHandle: (this: WebSocket, ev: Event) => void;
    private _socketCloseHandle: (this: WebSocket, ev: Event) => void;
    private _socketErrorHandle: (this: WebSocket, ev: Event) => void;
    private _socketMessageHandle: (this: WebSocket, ev: Event) => void;

    private _blockConnect = false
    set blockConnect(v: boolean) {
        this._blockConnect = v
    }
    get blockConnect() {
        return this._blockConnect
    }
    /**
     * @description: 初始化
     * @param url 链接地址
     * @param proxy 消息代理，首次初始化时必须传入消息代理
     */
    public init(url: string, proxy?: { new(): IProxyLauncher }, errorParser?: { new(): IErrorParser }) {
        this._address = url;

        if (this._proxy == undefined) {
            if (proxy == undefined) {
                this.logError("首次初始化时必须传入消息代理");
                return;
            }

            this._proxy = new proxy();
            this._proxy.init();
        }

        if (this._errorParser == undefined && errorParser != undefined)
            this._errorParser = new errorParser();

        this.clearMessageCache();
        this._socketOpenHandle = this.onConnectHandler.bind(this);
        this._socketCloseHandle = this.onCloseHandler.bind(this);
        this._socketErrorHandle = this.onErrorHandler.bind(this);
        this._socketMessageHandle = this.onMessageHandler.bind(this);

    }

    /**
     * @description: 移除消息缓存
     */
    private clearMessageCache() {
        this.stopMessageTimeout();

        while (this._cacheStore.length > 0) {
            let cache = this._cacheStore.removeAt(0);
            PoolMgr.Ins.recover(cache);
        }

        this._responseHookStore.clear();
    }

    /**
     * @description: 启动消息超时检查
     */
    private startMessageTimeout() {
        if (this._timeoutId <= 0) {
            this._timeoutId = TimeMgr.Ins.callInterval(1, this.checkMsgTimeout.bind(this));
        }
    }

    /**
     * @description: 停止消息超时检查
     */
    private stopMessageTimeout() {
        if (this._timeoutId > 0) {
            TimeMgr.Ins.remove(this._timeoutId);
            this._timeoutId = 0;
        }
    }


    /**
     * 定时检测超时
     */
    private checkMsgTimeout() {
        let timestamp = TimeMgr.Ins.timestamp;
        for (let i = this._cacheStore.length - 1; i >= 0; i--) {
            let cache = this._cacheStore.getValueByIndex(i);
            if (cache.timestamp + this._messageTimeout < timestamp) {
                this.logWarning(` 消息超时，舍弃回调 【module:${this.getModuleName(cache.module)}】 【cmd:${this.getCmdName(cache.module, cache.cmd)}】`)
                if (cache.c2s != null) {
                    this.logError("舍弃对象:", cache.c2s);
                }

                this.dispatchEvent(SocketEventType.MsgTimeout, cache.args);

                this._cacheStore.removeAt(i);
                PoolMgr.Ins.recover(cache);
            }
        }
    }

    /**
     * 重新连接Socket
     */
    private reconnect() {

        if (this.isConnecting()) {
            this.log("重连中。。。");
            return;
        }

        this.log("开始重连服务器。");
        this.connect();
    }

    /**
     * @description: 链接Socket服务器
     * @param connectTimeout 链接超时上限（秒）
     * @param messageTimeout 消息超时上限（秒）
     */
    public connect(connectTimeout: number = 5, messageTimeout: number = 5) {
        console.log("connect  ===")
        if (this._blockConnect) {
            console.log("connect  === this._blockConnect = " + this._blockConnect)
            return
        }
        this._connectTimeout = connectTimeout;
        this._messageTimeout = messageTimeout;
        if (this._address == "") {
            this.logError("没有定义链接目标，无法连接Socket");
            return;
        }

        if (this._socket != undefined) {
            if (this._socket.readyState == WebSocket.OPEN || this._socket.readyState == WebSocket.CONNECTING) {
                if (this._socket.url == this._address)
                    return;
            }

            this.log(`断开链接 ${this._socket.url} ${this._address}`);
            this.close();
            this._socket = undefined;
        }

        this._socket = new WebSocket(this._address);
        this._socket.binaryType = "arraybuffer";

        this.log("开始链接服务器：", this._address);

        this._socket.onopen = this._socketOpenHandle;
        this._socket.onclose = this._socketCloseHandle;
        this._socket.onerror = this._socketErrorHandle;
        this._socket.onmessage = this._socketMessageHandle;

        this._responseHookStore.clear();
    }

    /**
     * @description: 关闭当前的Socket链接
     */
    public close() {
        if (this._socket != null) {
            this._socket.onopen = null;
            this._socket.onclose = null;
            this._socket.onerror = null;
            this._socket.onmessage = null;
            if (this._socket.readyState == WebSocket.OPEN || this._socket.readyState == WebSocket.CONNECTING) {
                this._socket.close();
            }
            this._socket = null;
        }

        this.clearMessageCache();
    }

    /**
     * @description: Socket是否处于链接状态
     * @param {type}
     * @return {type}
     */
    public isConnecting(): boolean {
        return this._socket != null && this._socket.readyState == WebSocket.OPEN;
    }

    /**
     * @description: 发送消息
     */
    public send(module: number, cmd: number, c2s: IC2S, args: any[]) {
        if (this._socket == undefined || this._socket.readyState != WebSocket.OPEN) {
            this.logError("没有建立连接，无法发送消息!");
            return;
        }

        let sid = this.getssid();

        let info = this.getProtoInfo(module, cmd);
        if (info == null)
            return;

        if (info.once) {
            //需要检查重复请求的间隔
            let lastRequest = this.getSameRequest(module, cmd);
            if (lastRequest != null) {
                this.logWarning(`发送消息【module: ${this.getModuleName(module)}, cmd:${this.getCmdName(module, cmd)}】，该消息不允许并发，因此被忽略。`);
                return;
            }
        }
        let u8a: Uint8Array | undefined = undefined;
        let len: number = 0;
        if (c2s != undefined) {
            // u8a = info.classInfo.encode(c2s).finish();
            u8a = BufferUtils.encode(c2s, info.classInfo).finish();

            if (u8a) {
                len = u8a.length;
            }
        }

        let str = `WLE4B9ULHUM9AW${module}${cmd}${sid}`
        let md5Str = new flamd5().hex_md5(str);

        let signLen = 33;

        let writer = new BinaryWriter(false);
        writer.writeShort(len + 4 + signLen);
        writer.writeByte(module);
        writer.writeShort(cmd);
        writer.writeByte(sid);
        writer.writeString(md5Str);
        if (u8a != undefined) {
            writer.writeBytes(u8a);
        }

        let cache = PoolMgr.Ins.impl(ProtoCache);
        cache.module = module;
        cache.cmd = cmd;
        cache.c2s = c2s;
        cache.args = args;
        cache.timestamp = TimeMgr.Ins.timestamp;
        this._cacheStore.add(sid, cache);
        this.startMessageTimeout();

        // args && args.unshift && args.unshift(c2s)
        // if (this._cacheStore.contains(sid))
        //     this._cacheStore.setValue(sid, cache)
        // else
        //     this._cacheStore.add(sid, args)

        // if (!this._timeOutRecord.contains(this._sid)) {
        //     this._timeOutRecord.add(sid, 1);
        // }

        //放一起输出好搜索
        this.log(`发送消息【module: ${this.getModuleName(module)}, cmd:${this.getCmdName(module, cmd)}】【ssid: ${sid}】【len:${len}】`, c2s);
        // if (c2s != null) {
        //     console.log(c2s)
        // }

        this._socket.send(writer.buffer);
    }

    /**
     * @description: 获取ssid
     */
    private getssid(): number {
        if (this._cacheStore.length >= 0xff) {
            this.logError("发生严重错误，没有可用的ssid，检查消息缓存机制或消息并发数量！");
            return 0;
        }

        while (true) {
            this._sid = Mathf.clamp((this._sid + 1) % 0xff, 1, 0xff);
            if (!this._cacheStore.contains(this._sid)) {
                break;
            }
        }
        return this._sid;
    }

    /**
     * @description: 获取已发送缓存中相同的指令
     * @param {number} module
     * @param {number} cmd
     * @return {*}
     */
    private getSameRequest(module: number, cmd: number): ProtoCache {
        for (let i = 0; i < this._cacheStore.length; i++) {
            let cache = this._cacheStore.getValueByIndex(i);
            if (cache.module == module && cache.cmd == cmd) {
                return cache;
            }
        }
        return null;
    }

    /**
     * @description: 注册模块映射的名字，方便查看日志
     * @param {number} module
     * @param {string} name
     */
    public registerModuleName(module: number, name: string) {
        this._moduleDic.add(module, name);
    }

    /**
     * @description: 获取模块名
     * @param {number} module
     */
    public getModuleName(module: number): string {
        if (this._moduleDic.contains(module)) {
            return this._moduleDic[module] + "(" + module + ")";
        }

        return module.toString();
    }

    /**
     * @description: 注册指令映射的名字，方便查看日志
     * @param {number} module
     * @param {number} cmd
     * @param {string} name
     */
    private registerCmdName(module: number, cmd: number, name: string) {
        let dic = this._cmdDic[module];
        if (dic == null) {
            dic = new Dictionary<number, string>();
            this._cmdDic.add(module, dic)
        }

        if (!dic.contains(cmd)) {
            dic.add(cmd, name);
        }
    }

    /**
     * @description: 获取指令名
     * @param {number} module
     * @param {number} cmd
     */
    private getCmdName(module: number, cmd: number): string {
        let dic = this._cmdDic[module];
        if (dic == null || dic[cmd] == null) {
            return cmd.toString();
        }
        return dic[cmd] + "(" + cmd + ")";;
    }

    /**
     * @description: 注册消息处理器
     * @param {type}
     */
    public register<T extends IS2C>(
        module: number,
        cmd: number,
        cmdName: string,
        clsInfo: { new(): T },
        getDefineFun: () => Dictionary<number, IProtoDefine>,
        response?: (s2c: T, args: any[], cmd?: number) => void,
        once: boolean = false,
        receiveErr: boolean = false) {

        this.registerCmdName(module, cmd, cmdName);

        if (!this._responseDic.contains(module))
            this._responseDic.add(module, new Dictionary<number, ProtoInfo>());

        let cmdStore = this._responseDic.getValue(module);
        if (cmdStore && !cmdStore.contains(cmd)) {
            let info = new ProtoInfo();
            info.classInfo = clsInfo;
            info.classInfo.getDefines = function (): Dictionary<number, IProtoDefine> {
                if (info.classInfo.defines != null) {
                    return info.classInfo.defines;
                }
                info.classInfo.defines = getDefineFun != null ? getDefineFun() : null;
                return info.classInfo.defines;
            }
            info.response = response as (any: IS2C, args: any[]) => void;
            info.once = once;
            info.receiveErr = receiveErr;
            cmdStore.add(cmd, info);
        }
    }

    /**
     * @description: 链接成功
     * @param event
     */
    private onConnectHandler(event: Event) {
        this.log(this._address, " Is Connect Success!");
        this.dispatchEvent(SocketEventType.Connected);
    }

    /**
     * @description: 链接关闭
     * @param event
     */
    private onCloseHandler(event: CloseEvent) {
        this.log(this._address, " Is Close!");
        this.clearMessageCache();
        this.dispatchEvent(SocketEventType.Close);
        this.dispatchEvent(SocketEventType.ErrorMsg, "socket close", `code: ${event?.code} reson: ${event?.reason} link:${this._address}`)
    }

    /**
     * @description: 链接发生错误
     * @param event
     */
    private onErrorHandler(event ?: Event) {
        this.close();
        this.log(this._address, " Is Error And Close!");
        this.dispatchEvent(SocketEventType.ConnectFail);
        this.dispatchEvent(SocketEventType.ErrorMsg, "socket error", `link:${this._address} event:${event?.type}`);
    }

    public testClose(){
        this.onErrorHandler()
    }

    /**
     * @description: 接收到消息
     * @param event
     */
    private onMessageHandler(event: MessageEvent) {
        // let u8a: Uint8Array | undefined = undefined;
        // let u8a:Uint8Array = event.data.arrayBuffer;
        if (event.data.constructor != undefined && event.data.constructor.name == "Blob") {
            //浏览器会得到一个blob对象，必须转化，否则不能解析
            //将Blob 对象转换成 ArrayBuffer
            let reader: FileReader = new FileReader();
            reader.onload = this.fileReadHandler.bind(this);
            reader.readAsArrayBuffer(event.data);
        }
        else {
            //原生平台和微信小游戏上接收到的直接是: ArrayBuffer
            this.onMessageParser(event.data);
        }
    }

    private fileReadHandler(event: ProgressEvent) {
        let reader = event.target as FileReader;
        this.onMessageParser(reader.result as ArrayBuffer);
    }

    /**
     * @description: 处理消息
     * @param u8a
     */
    private onMessageParser(ab: ArrayBuffer) {
        let u8a: Uint8Array = new Uint8Array(ab);
        this._reader.clear();
        this._reader.init(u8a, false);
        let size = this._reader.readShort();//包内容尺寸
        let ssid = this._reader.readByte();//sid
        let id = this._reader.readByte();//当前包序号
        let max = this._reader.readByte();//总包数
        let module = this._reader.readByte();//模块id
        let cmd = this._reader.readShort();//指令id

        let isCompress = this._reader.readByte() > 0;
        let context = this._reader.isReadEnd() ? null : this._reader.readBytes();

        if (max > 1) {
            let cache = this._cacheStore[ssid];
            if (cache == null) {
                //消息被舍弃，组包失败
                this.log(`重组分包协议时发现部分内容被超时舍弃，组包失败 【module: ${this.getModuleName(module)}, cmd: ${this.getCmdName(module, cmd)}, ssid: ${ssid}】`);
                return;
            }

            this.log(`接受到分包协议 【module: ${this.getModuleName(module)}, cmd: ${this.getCmdName(module, cmd)}, ssid: ${ssid}】`);

            let subCache = new ProtoReceiveCache();
            subCache.size = size;
            subCache.ssid = ssid;
            subCache.id = id;
            subCache.module = module;
            subCache.cmd = cmd;
            subCache.isCompress = isCompress;
            subCache.context = context;
            cache.subPacks.add(subCache);

            if (cache.subPacks.length >= max) {
                //已接受完所有分包,根据id排序, 合并
                cache.subPacks.SortBy(SortType.Upper, "id");
                let bw = new BinaryWriter();
                cache.subPacks.forEach((value: ProtoReceiveCache, index: number) => {
                    bw.writeBytes(value.context);
                })
                cache.subPacks.clear();

                this.parserS2C(size, ssid, module, cmd, isCompress, bw.buffer);
            }
        } else {
            this.parserS2C(size, ssid, module, cmd, isCompress, context);
        }
    }



    /**
     * @description: 解析S2C数据
     * @param {number} size
     * @param {number} ssid
     * @param {number} module
     * @param {number} cmd
     * @param {boolean} isCompress
     * @param {Uint8Array} context
     */
    private parserS2C(size: number, ssid: number, module: number, cmd: number, isCompress: boolean, context: Uint8Array) {
        let info = this.getProtoInfo(module, cmd);
        if (info == null) {
            this.logError(`接收到消息返回，但没有找到对应的解析器 【size:, ${size}】 【module:${this.getModuleName(module)}】 【cmd:${this.getCmdName(module, cmd)}】`);
            return;
        }

        if (isCompress && context != null)//压缩标记
            context = QuickLZ.decompress(context);

        let s2c = null;
        let cache = this._cacheStore.remove(ssid);
        let args: any[];
        if (cache != null) {
            args = cache.args;
            PoolMgr.Ins.recover(cache);
        }

        try {
            // s2c = info.classInfo.decode(context);
            s2c = BufferUtils.decode(info.classInfo, context);
        } catch (error) {
            this.logError(`协议解析发生错误 【size:, ${size}】 【module:${this.getModuleName(module)}】 【cmd:${this.getCmdName(module, cmd)}】`);
            return;
        }
        //放一起输出好搜索
        this.log(`协议解析 【module: ${this.getModuleName(module)}, cmd: ${this.getCmdName(module, cmd)}, size: ${size}】, ssid: ${ssid}`, s2c);

        if (s2c.err != null && s2c.err > 0 && !info.receiveErr) {
            this.showError(module, cmd, s2c.err);
            return;
        }

        if (this._isHookMsg) {
            if (info.response != null) {
                if (this._ignoreHook.contains(module) && this._ignoreHook.getValue(module).indexOf(cmd) != -1) {
                    info.response(s2c, args || []);
                } else {
                    this._responseHookStore.add([info, s2c, args || []]);
                }
            }
        } else {
            if (info.response != null) {
                info.response(s2c, args || []);
            }
        }
    }

    /**
     * @description: 获取已注册的协议信息
     * @param module
     * @param cmd
     */
    public getProtoInfo(module: number, cmd: number): ProtoInfo | undefined {
        let cmdStore = this._responseDic.getValue(module);
        if (cmdStore == null) {
            this.logError("协议处理错误，找不到对应的模块：", this.getModuleName(module));
            return null;
        }

        let info = cmdStore.getValue(cmd);
        if (info == null) {
            this.logError("协议处理错误，找不到对应的指令：", cmd);
            return null;
        }

        return info;
    }

    /**
     * @description: 提示错误
     * @param code
     */
    public showError(module: number, cmd: number, code: number) {
        if (this._errorParser != null) {
            this._errorParser.error(module, cmd, code);
        }
    }

    /**
     * 设置忽略拦截的协议
     * @param module
     * @param cmd
     */
    public setIgnoreHook(module: number, cmd: number) {
        if (this._ignoreHook.contains(module)) {
            this._ignoreHook.getValue(module).add(cmd);
        } else {
            this._ignoreHook.add(module, new List<number>().add(cmd));
        }
    }

    public get isHookMsg(): boolean {
        return this._isHookMsg;
    }

    public set isHookMsg(hook: boolean) {
        console.log("isHookMsg 22222 ", hook)
        if (hook == this._isHookMsg) {
            return;
        }

        if (!hook) {
            while (this._responseHookStore.length > 0) {
                let recordInfo = this._responseHookStore.pop();
                let info = recordInfo[0];
                let s2c = recordInfo[1];
                let args = recordInfo[2];

                if (info && info.response != null) {
                    info.response(s2c, args);
                }
            }
        }

        this._isHookMsg = hook;
    }
}