import { Dictionary } from "../basecore/Dictionary";
import { StreamRootVoParser } from "./parsers/StreamRootVoParser";
import { StreamFieldType } from "./types/StreamFieldType";
import { IStreamParser } from "./parsers/IStreamParser";
import { BinaryWriter } from "./buffer/BinaryWriter";
import { StreamObjectParser } from "./parsers/StreamObjectParser";
import { StreamNumberParser } from "./parsers/StreamNumberParser";
import { StreamIntParser } from "./parsers/StreamIntParser";
import { StreamBooleanParser } from "./parsers/StreamBooleanParser";
import { StreamStringParser } from "./parsers/StreamStringParser";
import { StreamListParser } from "./parsers/StreamListParser";
import { StreamDictionaryParser } from "./parsers/StreamDictionaryParser";
import { BinaryReader } from "./buffer/BinaryReader";
import { StreamFloatParser } from "./parsers/StreamFloatParser";
import { StreamCShapeFieldType } from "./types/StreamCShapeFieldType";
import { StreamEnumParser } from "./parsers/StreamEnumParser";
import { StreamVector2Parser } from "./parsers/StreamVector2Parser";
import { StreamVector3Parser } from "./parsers/StreamVector3Parser";
import { ClassUtils } from "../utils/ClassUtils";
import { StreamColor } from "./parsers/StreamColor";
import { StreamArrayParser } from "./parsers/StreamArrayParser";

/**
 * @description: 
 * @author: Zeros
 */
export class StreamMgr {
    private static m_Ins: StreamMgr;
    public static get Ins(): StreamMgr {
        if (this.m_Ins == null) {
            this.m_Ins = new StreamMgr();
        }

        return this.m_Ins;
    }

    private _parsers: Dictionary<StreamFieldType, IStreamParser> = new Dictionary<StreamFieldType, IStreamParser>();
    private _cShapeParsers: Dictionary<string, IStreamParser> = new Dictionary<string, IStreamParser>();

    private constructor() {
        this._parsers.add(StreamFieldType.Int, new StreamIntParser);
        this._parsers.add(StreamFieldType.Float, new StreamFloatParser);
        this._parsers.add(StreamFieldType.Number, new StreamNumberParser);
        this._parsers.add(StreamFieldType.Boolean, new StreamBooleanParser);
        this._parsers.add(StreamFieldType.Enum, new StreamEnumParser);
        this._parsers.add(StreamFieldType.String, new StreamStringParser);
        this._parsers.add(StreamFieldType.List, new StreamListParser);
        this._parsers.add(StreamFieldType.Dictionary, new StreamDictionaryParser);
        this._parsers.add(StreamFieldType.Object, new StreamObjectParser);
        this._parsers.add(StreamFieldType.Vector2, new StreamVector2Parser);
        this._parsers.add(StreamFieldType.Vector3, new StreamVector3Parser);
        this._parsers.add(StreamFieldType.Array, new StreamArrayParser);
        this._parsers.add(StreamFieldType.Color, new StreamColor);

        this._cShapeParsers.add(StreamCShapeFieldType.Int, this._parsers.getValue(StreamFieldType.Int));
        this._cShapeParsers.add(StreamCShapeFieldType.Float, this._parsers.getValue(StreamFieldType.Float));
        this._cShapeParsers.add(StreamCShapeFieldType.String, this._parsers.getValue(StreamFieldType.String));
        this._cShapeParsers.add(StreamCShapeFieldType.Boolean, this._parsers.getValue(StreamFieldType.Boolean));
    }

    private _rootParser: StreamRootVoParser = new StreamRootVoParser();

    public getBytes(obj: any): Uint8Array {
        let writer = new BinaryWriter();
        this._rootParser.write(writer, obj);

        return writer.buffer;
    }

    public getByteStr(obj: any): string {
        let writer = new BinaryWriter();
        this._rootParser.write(writer, obj);

        return writer.toString();
    }

    public getVo(data: Uint8Array | string): any {
        if (!data) return undefined
        let reader = new BinaryReader();
        reader.init(data);

        return this._rootParser.read(reader);
    }

    public getParserFromClassName(className: string): IStreamParser {
        //优先检查C#类型
        let parser = this._cShapeParsers[className];

        if (parser == null) {
            //从基础类型中找
            let valid = StreamFieldType[className];
            if (valid != null) {
                parser = this._parsers[valid];
            }
        }

        if (parser == null) {
            //找自定义对象类
            if (ClassUtils.hasClass(className)) {
                parser = this._parsers[StreamFieldType.Object];
            }
        }

        return parser;
    }

    public getParser(type: StreamFieldType): IStreamParser {
        let parser = this._parsers.getValue(type);
        if (parser == null) {
            return this._parsers.getValue(StreamFieldType.Object);
        }

        return parser;
    }
}