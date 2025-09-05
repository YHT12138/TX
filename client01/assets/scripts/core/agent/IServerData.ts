// 登陆php服时返回的数据格式
interface IServerData {
    area: string;
    list_name: string;
    port: string;
    sPort: string;
    s_healthStatus: number;
    s_id: number;
    s_ip: number;
    s_name: string;
    s_Allnum: string;
    pt_id: string,
    playerList: { head: string, lev: string, name: string };
    is_newUser: number; // 是否为新号。1表示新号，2表示老号；
    sChineseName_Alias: string;
}