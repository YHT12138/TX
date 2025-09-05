const klawSync = require('klaw-sync')
const path = require("path")
const fs = require("fs")
let paths = klawSync('../../ext-res', { nodir: true })
let versionObj = {}
for (const v of paths) {
    if (v.path.includes('version.json')) continue;
    let url = path.relative(path.resolve('../../ext-res'), v.path).replace(/\\/g, "/");
    versionObj[url] = url;
}

fs.writeFileSync('../../ext-res/version.json', JSON.stringify(versionObj), { encoding: "utf-8" });

console.log("完成")