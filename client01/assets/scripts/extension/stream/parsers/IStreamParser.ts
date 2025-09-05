/**
 * @description: 
 * @author: Zeros
 */
import { BinaryWriter } from "../buffer/BinaryWriter";
import { BinaryReader } from "../buffer/BinaryReader";

/**
 * @description: 
 * @author: Zeros
 */
export interface IStreamParser
{
    write(writer:BinaryWriter, vo:any) : void;

    read(reader:BinaryReader):any

    writeToMap(writer:BinaryWriter, vo:any) : void;
}