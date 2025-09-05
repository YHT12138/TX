/**
 * @description: 
 * @author: Zeros
 */

import { Dictionary } from "../../basecore/Dictionary";
import { List } from "../../basecore/List";
import { LogMgr } from "../../log/LogMgr";
import { IC2S } from "../../proxys/protocol/IC2S";
import { IProtoDefine } from "../../proxys/protocol/IProtoDefine";
import { IS2C } from "../../proxys/protocol/IS2C";
import { PBType } from "../../proxys/protocol/PBType";
import { PFType } from "../../proxys/protocol/PFType";
import { PWType } from "../../proxys/protocol/PWType";
import { PBLongBits } from "../pb/PBLongBits";
import { PBReader } from "../pb/PBReader";
import { PBWriter } from "../pb/PBWriter";

export class BufferUtils
{
    public static readonly Bit:number = 8;
    public static readonly StrLenOffset:number = 7;//字符串的长度位
    public static readonly TialPos:number = 0x7f;//01111111
    public static readonly HighPos:number = 0x80;//10000000
    public static readonly Max:number = 0xff;//11111111
    public static readonly Zero:number = 0x00;//00000000

    public static readonly FloatExponentF4:number = 0x0f << 27;//1111 << 27
    public static readonly FloatExponentB4:number = 0x0f << 23;//1111 << 23
    public static readonly FloatExponent8:number = 0xff << 23;//11111111 << 23
    public static readonly FloatHigh:number = 0x80000000;//32位尾数，100000.....
    public static readonly FloatTail:number = 0x7fffff;//23位尾数，11111....
    public static readonly FloatTailHigh:number = 0x800000;//24位尾数，100000.....
    public static readonly FloatTailLen:number = 23;//Float尾数长度
    public static readonly IEEEPointOffset:number = 0x7f;//IEEE754浮点数指数常量 127

    public static readonly FloatFix:number = Math.pow(10, 3);//单精度保留的小数位

    /*
    public static GetFloatExponent(array:Uint8Array, start:number)
    {
        let value = array[start] | array[start + 1] << 8 | array[start + 2] << 16 | array[start + 3] << 24;
        let fe4 = (value & BuffUtils.FloatExponentF4) >> 27;
        let be4 = (value & BuffUtils.FloatExponentB4) >> 23;
        let e8 = (value & BuffUtils.FloatExponent8) >> 23;
        // LogMgr.log("取前4位指数:", this.ToBinary(fe4, 4));
        // LogMgr.log("取后4位指数:", this.ToBinary(be4, 4));
        // LogMgr.log("8位取指数:", this.ToBinary(e8, 8));
        // LogMgr.log("完整值:", this.ToBinary(value, 32));
        return 0;
    }

    public static ToBinary(value: number, len:number = -1) {
        //  把十进制数转化为二进制数
        let sign = value < 0 ? -1 : "";
        let binary_string = "";
        if (value < 0) {
            value = 0 - value;
        }
        else if (value === 0) {
            binary_string = "0";
        }
        
        let stk = new Stack()
        while (value > 0) {
            stk.push(Math.floor(value % 2))
            value = Math.floor(value / 2)
        }
    
        let size = stk.size()
        for (let i = 0; i < size; i++) {
            binary_string = binary_string + stk.pop();
        }
        
        while (binary_string.length < len)
        {
            binary_string = "0" + binary_string;
        }
        

        return sign + binary_string;
    }
    */

    
    public static stringDecode(u8a:Uint8Array, start:number, len:number):string {
        let char:number;
     
        let array:Array<number> = new Array<number>();
        let index:number = start;
        let end:number = start + len;
        if (end > u8a.length) {
            //读取数据出现错误
            LogMgr.logError("读取数据出现错误，结束长度大于数据长度");
            return "";
        }
        while(index < end) {
            char = u8a[index++];
            switch(char >> 4)
            { 
                case 0: case 1: case 2: case 3: case 4: case 5: case 6: case 7:
                    // 0xxxxxxx
                    array.push(char);
                    break;
                case 12: case 13:
                    // 110x xxxx   10xx xxxx
                    array.push(((char & 0x1F) << 6) | (u8a[index++] & 0x3F));
                    break;
                case 14:
                    // 1110 xxxx  10xx xxxx  10xx xxxx
                    array.push(((char & 0x0F) << 12) |
                            ((u8a[index++] & 0x3F) << 6) |
                            ((u8a[index++] & 0x3F) << 0));
                    
                    break;
                // default :
                //     LogMgr.log("case default:", index);
                //     break;
            }
        }
     
        return String.fromCharCode(...array);
    }

    public static stringEncode(value:string):Uint8Array {
        let pos = 0;
        let len = value.length;

        let at = 0;  // output position
        let tlen = Math.max(32, len + (len >> 1) + 7);  // 1.5x size
        let target = new Uint8Array((tlen >> 3) << 3);  // ... but at 8 byte offset

        while (pos < len) 
        {
            let code = value.charCodeAt(pos++);
            if (code >= 0xd800 && code <= 0xdbff) 
            {
                // high surrogate
                if (pos < len)
                {
                    let extra = value.charCodeAt(pos);
                    if ((extra & 0xfc00) === 0xdc00)
                    {
                        ++pos;
                        code = ((code & 0x3ff) << 10) + (extra & 0x3ff) + 0x10000;
                    }
                }
                if (code >= 0xd800 && code <= 0xdbff) 
                {
                    continue;  // drop lone surrogate
                }
            }

            // expand the buffer if we couldn't write 4 bytes
            if (at + 4 > target.length) 
            {
                tlen += 8;  // minimum extra
                tlen *= (1.0 + (pos / value.length) * 2);  // take 2x the remaining
                tlen = (tlen >> 3) << 3;  // 8 byte offset

                let update = new Uint8Array(tlen);
                update.set(target);
                target = update;
            }

            if ((code & 0xffffff80) === 0) 
            {  // 1-byte
                target[at++] = code;  // ASCII
                continue;
            } 
            else if ((code & 0xfffff800) === 0) 
            {  // 2-byte
                target[at++] = ((code >>  6) & 0x1f) | 0xc0;
            }
            else if ((code & 0xffff0000) === 0) 
            {  // 3-byte
                target[at++] = ((code >> 12) & 0x0f) | 0xe0;
                target[at++] = ((code >>  6) & 0x3f) | 0x80;
            }
             else if ((code & 0xffe00000) === 0)
            {  // 4-byte
                target[at++] = ((code >> 18) & 0x07) | 0xf0;
                target[at++] = ((code >> 12) & 0x3f) | 0x80;
                target[at++] = ((code >>  6) & 0x3f) | 0x80;
            } else {
                // FIXME: do we care
                continue;
            }
            target[at++] = (code & 0x3f) | 0x80;
        }

        return target.slice(0, at);
    }

    public static encode(c2s:IC2S, refCls:any, writer?:PBWriter):PBWriter {
        if (writer == null)
            writer = PBWriter.create();

        if (c2s == null || refCls == null) {
            return writer;
        }

        // let defines:IProtoDefine[] = refCls.getDefines();
        let defines:Dictionary<number, IProtoDefine> = refCls.getDefines();
        if (defines == null) {
            return writer;
        }

        for (let i = 0; i < defines.length; i++) {
            let tag = defines.getKeyByIndex(i);
            let def = defines[tag];

            let value = c2s[def.n];
            if (value == null)
                continue;

            switch (def.ft) {
                case PFType.Required:
                    //值不可为空
                case PFType.Optional:
                    //值可为空
                    let offset = (tag << 3) | def.wt;
                    if (def.bt == PBType.object) {
                        this.write(value, def, writer.uint32(offset).fork());    
                    } else {
                        this.write(value, def, writer.uint32(offset));
                    }

                    break;
                case PFType.Repeated:
                    //数组
                    this.writeList(value, tag, def, writer);

                    break;
                case PFType.Map:
                    //字典
                    this.writeDic(value, tag, def, writer);

                    break;
            }
            
        }
        return writer;
    }

    public static decode(cls: any, reader?:PBReader|Uint8Array|Buffer, length?:number):IS2C {
        let s2c = new cls();
        // let defines:IProtoDefine[] = cls.getDefines();
        let defines:Dictionary<number, IProtoDefine> = cls.getDefines();
        if (defines == null) {
            return s2c;
        }

        if (reader != null) {
			if (!(reader instanceof PBReader))
				reader = PBReader.create(reader);

            let end = length === undefined ? reader.len : reader.pos + length;
            while (reader.pos < end) {
				let tag = reader.uint32();
                let def = defines.getValue(tag >>> 3);
                if (def == null) {
                    reader.skipType(tag & 7);
                    break;
                }

                switch (def.ft) {
                    case PFType.Required:
                        //值不可为空
                    case PFType.Optional:
                        //值可为空
                        s2c[def.n] = this.read(def, reader);
    
                        break;
                    case PFType.Repeated:
                        //数组
                        s2c[def.n] = this.readList(s2c[def.n], tag, def, reader);
    
                        break;
                    case PFType.Map:
                        //字典
                        s2c[def.n] = this.readDic(s2c[def.n], def, reader);
    
                        break;
                }
			}

        }
        return s2c;
    }

    private static writeList(list:List<any>, tag:number, def:IProtoDefine, writer:PBWriter):PBWriter {
        if (list != null && list.length > 0) {
            let offset = (tag << 3) | def.wt;

            if (def.wt == PWType.Enum) {
                //枚举
                writer.uint32(offset).fork();
                for (let j = 0; j < list.length; j++) {
                    writer.int32(list[j]).ldelim();
                }
            } else if (def.bt == PBType.object) {
                //对象
                for (let j = 0; j < list.length; j++) {
                    this.encode(list[j], def.refCls, writer.uint32(offset).fork()).ldelim();
                }
            } else if (def.bt == PBType.string) {
                //字符串
                for (let j = 0; j < list.length; j++) {
                    this.writeBaseValue(list[j], def.bt, writer.uint32(offset));
                }
            } else {
                //基础类型
                writer.uint32(offset).fork();
                for (let j = 0; j < list.length; j++) {
                    writer.int32(list[j]);
                }
                writer.ldelim();
            }
        }

        return writer;
    }

    public static writeDic(dic:Dictionary<any, any>, tag:number, def:IProtoDefine, writer:PBWriter):PBWriter {
        if (dic != null && dic.length > 0) {
            let offset = (tag << 3) | def.wt;

            let keyOffset = (1 << 3) | def.bt;
            let valOffset = (2 << 3) | def.vwt;

            if (def.wt == PWType.Enum) {
                //枚举
                writer.uint32(offset).fork();
                for (let j = 0; j < dic.length; j++) {
                    writer.int32(dic.getValueByIndex(j)).ldelim();
                }
            } else {
                for (let j = 0; j < dic.length; j++) {
                    //写id
                    writer.uint32(offset).fork();
                    //写key类型
                    writer.uint32(keyOffset);
                    //写key的值
                    this.writeBaseValue(dic.getKeyByIndex(j), def.bt, writer);
                    //写value类型
                    writer.uint32(valOffset);

                    //写value的值
                    if (def.vbt == PBType.object) {
                        this.encode(dic.getValueByIndex(j), def.refCls, writer).ldelim();
                    } else {
                        this.writeBaseValue(dic.getValueByIndex(j), def.vbt, writer).ldelim();
                    }
                    //this.writeBaseValue(dic.getValueByIndex(j), def.bt, writer.uint32(offset).fork()).ldelim();
                }
            }
        }


        return writer;
    }

    private static write(value:any, def:IProtoDefine, writer:PBWriter):PBWriter {
        switch (def.wt) {
            case PWType.Enum :
                writer.int32(value);

                break;
            case PWType.Auto :
                if (def.bt == PBType.object) {
                    this.encode(value, def.refCls, writer).ldelim();
                } else {
                    this.writeBaseValue(value, def.bt, writer);
                }
                
                break;
            default :
                this.writeBaseValue(value, def.bt, writer);

                break;
        }

        return writer;
    }

    private static read(def:IProtoDefine, reader:PBReader):any {
        switch (def.wt) {
            case PWType.Enum :
                return reader.int32();

            case PWType.Auto :
                if (def.bt == PBType.object) {
                    return this.decode(def.refCls, reader, reader.uint32());
                } else {
                    return this.readBaseValue(reader, def.bt);
                }

            default :
                return this.readBaseValue(reader, def.bt);

        }

        return null;
    }

    private static writeBaseValue(value:any, type:PBType, writer:PBWriter):PBWriter {
        switch (type) {
            case PBType.uint32 :
                writer.uint32(value);

                break;
            case PBType.int32 :
                    writer.int32(value);

                break;
            case PBType.sint32 :
                writer.sint32(value);

                break;
            case PBType.uint64 :
                writer.uint64(value);

                break;
            case PBType.int64 :
                writer.int64(value);

                break;
            case PBType.sint64 :
                    writer.sint64(value);

                break;
            case PBType.fixed32 :
                    writer.fixed32(value);

                break;
            case PBType.sfixed32 :
                writer.sfixed32(value);

                break;
            case PBType.fixed64 :
                    writer.fixed64(value);

                break;
            case PBType.sfixed64 :
                    writer.sfixed64(value);

                break;
            case PBType.float :
                writer.float(value);

                break;
            case PBType.double :
                    writer.double(value);

                break;
            case PBType.string :
                    writer.string(value);

                break;
            case PBType.bool :
                    writer.bool(value);

                break;
        }

        return writer;
    }

    private static readBaseValue(reader:PBReader, type:PBType,):any {
        switch (type) {
            case PBType.uint64 :
                return PBLongBits.from(reader.uint64()).toNumber(false);

            case PBType.int64 :
                return PBLongBits.from(reader.int64()).toNumber(false);

            case PBType.sint64 :
                return PBLongBits.from(reader.sint64()).toNumber(false);

            case PBType.fixed64 :
                return PBLongBits.from(reader.fixed64()).toNumber(false);

            case PBType.sfixed64 :
                return PBLongBits.from(reader.sfixed64()).toNumber(false);

            case PBType.uint32 :
                return reader.uint32();

            case PBType.int32 :
                return reader.int32();

            case PBType.sint32 :
                return reader.sint32();

            case PBType.fixed32 :
                return reader.fixed32();

            case PBType.sfixed32 :
                return reader.sfixed32();

            case PBType.float :
                return reader.float();

            case PBType.double :
                return reader.double();

            case PBType.string :
                return reader.string();

            case PBType.bool :
                return reader.bool();

        }

        return null;
    }

    

    public static readList(list:List<any>, tag:number, def: IProtoDefine, reader?:PBReader):List<any> {
        if (list == null) {
            list = new List<any>();
        }
        
        if (def.bt == PBType.object) {
            //对象
            list.add(this.decode(def.refCls, reader, reader.uint32()));
        } else if (def.bt == PBType.string) {
            list.add(this.readBaseValue(reader, def.bt));
        } else {
            //基础类型
            //tag & 7
            let end = reader.uint32() + reader.pos;
            while (reader.pos < end) {
                list.add(this.readBaseValue(reader, def.bt));
            }
        }

        return list;
    }

    public static readDic(dic:Dictionary<any, any>, def: IProtoDefine, reader?:PBReader):Dictionary<any, any> {
        if (dic == null) {
            dic = new Dictionary<any, any>();
        }
        
        let dicKeyType = def.bt;
        let dicValueType = def.vbt;

        let end = reader.uint32() + reader.pos;
        let key = null;
        let value = null;

        while (reader.pos < end) {
            let tag = reader.uint32();
            switch (tag >>> 3) {
                case 1:
                    key = this.readBaseValue(reader, dicKeyType);
                    break;
                case 2:
                    if (def.vwt == PWType.Enum) {
                        //枚举
                        value = reader.int32();
                    } else if (def.vbt == PBType.object) {
                        //对象
                        value = this.decode(def.refCls, reader, reader.uint32());
                    } else {
                        value = this.readBaseValue(reader, dicValueType);
                    }
                    break;
                default:
                    reader.skipType(tag & 7);
                    break;
            }
        }
        dic.overlay(key, value);


        return dic;
    }
}