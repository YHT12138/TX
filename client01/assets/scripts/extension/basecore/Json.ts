export class Json {
    public static parse(str:string):any {
        if (str == null || str.length <= 0)
            return null;

            
        return JSON.parse(str);
    }

    public static stringify(obj:any):string {
        if (obj == null)
            return null;

        return JSON.stringify(obj);
    }
}